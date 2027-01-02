# Day 166 - Node.js Runtime Architecture and Event Loop

## Overview

Explored how Node.js executes JavaScript outside the browser and studied the internal components responsible for runtime execution and asynchronous operations.

## Topics Covered

- JavaScript vs Node.js
- V8 JavaScript Engine
- Node.js runtime architecture
- libuv and asynchronous I/O
- Event loop and its phases
- Call stack and callback execution
- Synchronous vs asynchronous execution
- Promise microtasks
- `process.nextTick()`
- `setTimeout()` and `setImmediate()`
- Event loop blocking and its consequences

## Practical Exercises

1. Inspected Node.js runtime information using the `process` object.
2. Experimented with asynchronous execution order.
3. Compared synchronous and asynchronous execution.
4. Investigated how CPU-heavy synchronous operations block the event loop.
5. Built an event-loop execution challenge.

## Key Takeaways

- JavaScript is a language; Node.js is a runtime environment.
- V8 executes JavaScript.
- Node.js provides APIs and native infrastructure beyond V8.
- libuv provides event-loop and asynchronous I/O infrastructure.
- JavaScript callbacks execute one at a time on an isolate's call stack.
- Blocking JavaScript can delay other callbacks and reduce server responsiveness.

## Outcome

Developed a foundational understanding of Node.js runtime architecture, asynchronous execution, and event-loop behaviour.