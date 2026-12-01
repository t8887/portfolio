---
title: The Node.js event loop, in one page
date: 2026-12-01
tags: [nodejs, runtime]
summary: The six phases, where nextTick and promises fit in, and the one ordering that is actually guaranteed.
draft: false
---

Node runs your JavaScript on a single thread. The event loop is what lets that one thread wait on thousands of sockets and files without blocking: slow work is handed to the operating system (or a small thread pool), and a callback is queued for when it finishes.

## The phases

Each turn of the loop walks through these phases in order. Every phase has its own queue of callbacks.

1. **Timers**: callbacks from `setTimeout` and `setInterval` whose time has come.
2. **Pending callbacks**: a few deferred system callbacks, such as some TCP errors.
3. **Idle, prepare**: internal use only.
4. **Poll**: waits for and runs I/O callbacks. If nothing is queued, it blocks here until something arrives or a timer is due.
5. **Check**: `setImmediate` callbacks.
6. **Close callbacks**: things like `socket.on("close")`.

## Between the phases

`process.nextTick` callbacks and promise reactions (microtasks) are not a phase. They run after the current operation finishes, before the loop moves on, and `nextTick` runs before promises.

```ts
setTimeout(() => console.log("timeout"), 0);
setImmediate(() => console.log("immediate"));
Promise.resolve().then(() => console.log("promise"));
process.nextTick(() => console.log("nextTick"));
```

`nextTick` and `promise` always print first, in that order. The order of `timeout` and `immediate` is not guaranteed when you schedule them from the main module, because it depends on how fast the process started.

## The ordering you can rely on

Inside an I/O callback, `setImmediate` always fires before a zero-delay timer, because the loop is already past the timers phase and heads to the check phase next.

```ts
import { readFile } from "node:fs";

readFile(import.meta.filename, () => {
  setTimeout(() => console.log("timeout"), 0);
  setImmediate(() => console.log("immediate")); // always first here
});
```

## What this means in practice

- A long synchronous loop blocks everything, including timers and incoming requests. Split heavy CPU work up or move it to a worker thread.
- A `nextTick` or promise chain that keeps scheduling itself can starve I/O, because the loop never gets to the next phase.
- Prefer `setImmediate` over `nextTick` when you only want to "run this soon" without cutting in front of I/O.
