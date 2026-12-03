---
title: The Node.js event loop, drawn step by step
date: 2026-12-02
series: Node.js internals
tags: [nodejs, runtime, event-loop]
summary: Sync versus async, the six phases and who runs each one, where nextTick and promises fit in, the setTimeout versus setImmediate puzzle, and how to find and fix a blocked loop.
draft: false
---

**TL;DR.** Node runs your JavaScript on one thread. Slow work (sockets, files, DNS, some crypto) is handed to the operating system or to libuv's small thread pool, and the result comes back later as a callback in a queue. The event loop walks six phases in a fixed order and runs those callbacks one at a time. After every callback, Node drains two microtask queues: `process.nextTick` first, then promises. Everything good about Node's concurrency, and everything bad about a blocked server, follows from that picture.

I write backends in Node for a living, and the event loop is the one piece of the runtime I think every Node developer should be able to draw from memory. This note draws it in three pictures and checks each claim against the [official Node.js guide](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick) and the [libuv documentation](https://docs.libuv.org/en/v1.x/design.html).

<!-- REVIEW(onkar): add your story about the first time the event loop mattered in your own work, if there is one you want to share. -->

## Sync versus async: call stack, Node APIs, queues

Synchronous code runs on the call stack until it returns. While it runs, nothing else in the process moves: no timer fires, no request is accepted.

Asynchronous code takes a detour. Your code asks Node to start something slow, such as reading a file or waiting for a socket, and passes a callback. The call stack is free again straight away. When the work finishes, the callback is put in a queue. The event loop takes the next callback from a queue whenever the call stack is empty, and runs it.

![Two lanes. Top: synchronous code runs on the call stack to the end. Bottom: the call stack starts slow work in Node APIs (libuv and the OS), the finished callback waits in the callback queue, and the event loop moves it onto the empty call stack.](/notes/node-event-loop/sync-vs-async.svg "Figure 1. Synchronous code never leaves the call stack. Asynchronous work goes out to Node APIs and comes back as a queued callback.")

That is why one Node process can hold thousands of open connections. Waiting costs almost nothing; only running JavaScript occupies the thread.

## The six phases, in order

"The queue" is really several queues, one per phase. Each turn of the loop visits the phases in this order. The names and descriptions are from the [Node.js guide](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick).

![Six boxes in a ring, clockwise: 1 timers, 2 pending callbacks, 3 idle and prepare, 4 poll, 5 check, 6 close callbacks, then back to timers.](/notes/node-event-loop/phase-ring.svg "Figure 2. The six phases of one turn. Poll is highlighted because it is where the loop waits for I/O.")

| #   | Phase             | What runs there                                                       | Who does the work                                                                        |
| --- | ----------------- | --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 1   | timers            | Callbacks from `setTimeout` and `setInterval` whose time has come     | libuv checks which timers are due; V8 runs the callbacks                                 |
| 2   | pending callbacks | I/O callbacks deferred to the next iteration, such as some TCP errors | libuv; V8 runs the callbacks                                                             |
| 3   | idle, prepare     | Internal use only                                                     | libuv                                                                                    |
| 4   | poll              | Retrieves new I/O events and runs their callbacks; may block and wait | libuv waits on the OS kernel (epoll, kqueue, event ports or IOCP); V8 runs the callbacks |
| 5   | check             | `setImmediate` callbacks                                              | libuv; V8 runs the callbacks                                                             |
| 6   | close callbacks   | Close events, such as `socket.on("close", …)`                         | libuv; V8 runs the callbacks                                                             |

The four actors in that last column:

- **V8** runs your JavaScript, including every callback above and the microtasks described in the next section.
- **libuv** is the C library that runs the loop itself.
- **The OS kernel** watches network sockets. The [libuv design overview](https://docs.libuv.org/en/v1.x/design.html) names "epoll on Linux, kqueue on OSX and other BSDs, event ports on SunOS and IOCP on Windows", and says network I/O is always performed on the loop's own thread.
- **libuv's thread pool** runs work the OS cannot do without blocking. Its default size is 4 threads; you can change it with the `UV_THREADPOOL_SIZE` environment variable, up to 1024 ([libuv thread pool](https://docs.libuv.org/en/v1.x/threadpool.html)). Node's [Don't Block the Event Loop](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop) guide lists what uses it: the file system APIs (except `fs.FSWatcher()` and the explicitly synchronous ones), `dns.lookup()` and `dns.lookupService()`, the asynchronous `crypto` functions such as `pbkdf2`, `scrypt`, `randomBytes`, `randomFill` and `generateKeyPair`, and every asynchronous `zlib` API.

The pool size matters more than people expect. If a request handler hashes a password with `crypto.pbkdf2` and also reads a file, both compete for the same four threads.

A version detail from the same guide: starting with libuv 1.45.0 (Node.js 20), timers run after the poll phase in each iteration. The ring above follows the guide's diagram. For application code the exact position rarely matters; keeping each callback short does.

### What poll does while it waits

Poll is where a quiet server spends most of its life. According to the guide, when the poll queue has callbacks, the loop runs them one after another until the queue is empty or a system-dependent limit is reached. When the queue is empty:

- if `setImmediate` callbacks are waiting, the loop ends the poll phase and moves on to check;
- if not, it waits for new callbacks and runs them as they arrive, and wraps back to the timers phase once a timer is due.

## Microtasks: nextTick, then promises, after every callback

`process.nextTick` callbacks and promise callbacks are not a phase. The [`process.nextTick` docs](https://nodejs.org/api/process.html#processnexttickcallback-args) say the `nextTick` queue is drained after the current operation on the JavaScript stack finishes, and the promise microtask queue is drained straight after it. In practice: after each callback, before the loop runs the next one.

![A timeline of four boxes: callback A, then the nextTick queue drained first, then promise jobs drained second, then callback B. A bar under the middle two reads: microtasks all run before the loop moves on.](/notes/node-event-loop/microtasks.svg "Figure 3. Microtasks run between callbacks. The nextTick queue drains before the promise queue.")

This demo is plain JavaScript on purpose, because the result depends on the module system:

```js
// order.cjs
setTimeout(() => console.log("timeout"), 0);
setImmediate(() => console.log("immediate"));
Promise.resolve().then(() => console.log("promise"));
process.nextTick(() => console.log("nextTick"));
```

As a CommonJS file this prints `nextTick`, then `promise`, then the two others. Saved as `order.mjs`, it prints `promise` before `nextTick`: an ES module is already being evaluated inside microtask processing, so at the top level the promise queue gets there first. Run both files to see it for yourself; on Node 22 they behave exactly this way. Inside a callback, `nextTick` comes first in both systems.

Microtasks are also how you starve a server without a single `while` loop. A microtask that schedules another microtask runs in the same drain. The guide warns that recursive `process.nextTick()` calls stop the loop from reaching the poll phase, so no I/O callback ever runs.

## The setTimeout versus setImmediate puzzle

Which fires first, `setTimeout(fn, 0)` or `setImmediate(fn)`? It depends on where you call them.

- **From the main module**, the order is non-deterministic, "bound by the performance of the process" ([Node.js guide](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick)). A delay of 0 is treated as 1 ms ([timers docs](https://nodejs.org/api/timers.html#settimeoutcallback-delay-args)). Whether that millisecond has passed when the loop first checks its timers decides the winner.
- **From inside an I/O callback**, `setImmediate` always fires first, however many timers are waiting. The loop is in the poll phase, and check comes next.

```ts
import { readFile } from "node:fs";

readFile("package.json", () => {
  setTimeout(() => console.log("timeout"), 0);
  setImmediate(() => console.log("immediate")); // always first here
});
```

Timers are never exact. The [timers docs](https://nodejs.org/api/timers.html#settimeoutcallback-delay-args) say Node makes no guarantee about exactly when a timer callback fires; the delay is a threshold after which it may run.

## Finding and fixing a blocked loop

If one callback takes 200 ms, every other callback, timer and incoming request waits 200 ms. A blocked loop shows up as latency spikes on every endpoint at once, including the cheap ones, and as timers firing late.

### Measure it

`perf_hooks` has two tools for this ([perf_hooks docs](https://nodejs.org/api/perf_hooks.html#perf_hooksmonitoreventloopdelayoptions)). `monitorEventLoopDelay()` samples how late the loop is running, as a histogram in nanoseconds. `eventLoopUtilization()` reports how much of the time the loop was busy versus idle.

```ts
import { monitorEventLoopDelay } from "node:perf_hooks";

const delay = monitorEventLoopDelay({ resolution: 20 });
delay.enable();

setInterval(() => {
  const p99Ms = delay.percentile(99) / 1e6; // nanoseconds → milliseconds
  console.log(`event loop delay p99: ${p99Ms.toFixed(1)} ms`);
  delay.reset();
}, 10_000).unref();
```

Send that number to your metrics system and alert on it. A rising p99 with flat traffic points to a callback that has become expensive.

### Find the cause

The [Don't Block the Event Loop](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop) guide names the usual suspects:

- synchronous APIs on a server path: `crypto.pbkdf2Sync`, `zlib.inflateSync`, the `fs.*Sync` functions, `child_process.execSync`;
- regular expressions with nested quantifiers such as `(a+)*`;
- `JSON.parse` and `JSON.stringify` on very large inputs;
- loops whose cost grows with user input you have not bounded.

### Fix it

**Split the work.** Process a large job in chunks and yield between them with `setImmediate`, so I/O callbacks get a turn:

```ts
async function sumInChunks(values: number[], chunkSize = 10_000): Promise<number> {
  let total = 0;
  for (let start = 0; start < values.length; start += chunkSize) {
    for (const value of values.slice(start, start + chunkSize)) total += value;
    await new Promise<void>((resolve) => setImmediate(resolve)); // let the loop breathe
  }
  return total;
}
```

**Move CPU work off the loop.** The [worker_threads docs](https://nodejs.org/api/worker_threads.html) say workers "are useful for performing CPU-intensive JavaScript operations" and "do not help much with I/O-intensive work". Use them for hashing, image work or heavy parsing, not for database calls.

**Keep callbacks short everywhere**, including the code after an `await`. An `async` function is still synchronous between its `await`s.

<!-- REVIEW(onkar): add your story about a slow endpoint you traced to blocking work, if you have one. -->

## Key takeaways

- One thread runs your JavaScript; the OS and a four-thread pool do the waiting.
- The loop visits timers, pending callbacks, idle/prepare, poll, check and close callbacks, in that order.
- After every callback Node drains `process.nextTick`, then promises; an endless microtask chain starves I/O.
- `setImmediate` beats a zero timer inside an I/O callback; from the main module the order is not guaranteed.
- Measure event loop delay in production, and split or offload any callback that takes long.

## Further reading

- [The Node.js Event Loop](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick), Node.js docs
- [Don't Block the Event Loop (or the Worker Pool)](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop), Node.js docs
- [`process.nextTick()`](https://nodejs.org/api/process.html#processnexttickcallback-args) and [Timers](https://nodejs.org/api/timers.html), Node.js API
- [`perf_hooks`](https://nodejs.org/api/perf_hooks.html) and [`worker_threads`](https://nodejs.org/api/worker_threads.html), Node.js API
- [Design overview](https://docs.libuv.org/en/v1.x/design.html) and [Thread pool](https://docs.libuv.org/en/v1.x/threadpool.html), libuv docs
