---
title: The Node.js event loop, in one page
date: 2026-12-01
tags: [nodejs, runtime]
summary: TODO(onkar) one-line summary.
draft: false
---

## Phases

TODO(onkar): write the note.

```ts
setTimeout(() => console.log("timers"), 0);
setImmediate(() => console.log("check"));
process.nextTick(() => console.log("nextTick"));
```
