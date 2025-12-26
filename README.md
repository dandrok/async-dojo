# Async/Await & Promises Kata Dojo

A hands-on learning experience for mastering asynchronous JavaScript with TypeScript and Bun. Progress through beginner to master level exercises to build muscle memory and deep understanding of async patterns.

## Quick Start

```bash
# Install dependencies (already done)
bun install

# Start the development server with watch mode
bun test --watch

# Run tests for a specific level
bun test levels/beginner
bun test levels/intermediate
bun test levels/advanced
bun test levels/master
```

## How It Works

1. **Watch mode is always running** - As you edit code, tests immediately tell you if you're on track
2. **Red-Green-Refactor** - Tests fail first (red), you make them pass (green), then improve your code
3. **Progressive difficulty** - Start with basics, advance to complex patterns

## Project Structure

```
.
├── src/
│   └── lib/
│       └── helpers.ts          # Mock APIs and utilities for katas
├── levels/
│   ├── beginner/               # Promises basics, creating/resolving/rejecting
│   ├── intermediate/           # async/await, error handling, chaining
│   ├── advanced/               # Parallel patterns, race, allSettled, retry
│   └── master/                 # Complex patterns: queues, pools, coordination
└── README.md
```

Each level has numbered kata pairs:
- `kata-name.test.ts` - Tests that describe what to build
- `kata-name.ts` - Your implementation goes here

## Levels Overview

### Beginner (Katas 01-04)
**Learn:** Promises fundamentals

| Kata | Topic | Skills |
|------|-------|--------|
| 01 | Creating & Resolving | `new Promise()`, `Promise.resolve()` |
| 02 | Creating & Rejecting | `Promise.reject()`, error handling |
| 03 | Chaining with .then() | Transforming values, chaining |
| 04 | Error Handling | `.catch()`, handling failures |

### Intermediate (Katas 05-07)
**Learn:** async/await syntax and patterns

| Kata | Topic | Skills |
|------|-------|--------|
| 05 | async/await Basics | `async` functions, `await` keyword |
| 06 | try/catch Errors | `try/catch` for async errors |
| 07 | Combining Operations | `Promise.all`, sequential vs parallel |

### Advanced (Katas 08-10)
**Learn:** Advanced Promise patterns

| Kata | Topic | Skills |
|------|-------|--------|
| 08 | Promise.allSettled | Handle partial failures |
| 09 | Promise.race & any | Timeouts, racing sources |
| 10 | Retry Patterns | Exponential backoff, jitter |

### Master (Katas 11-13)
**Learn:** Complex async coordination

| Kata | Topic | Skills |
|------|-------|--------|
| 11 | Async Queue | Task queues, priority queues |
| 12 | Connection Pool | Resource pooling, reuse |
| 13 | Coordination | Semaphore, Barrier, Lock, Latch |

## Your Workflow

1. **Start watch mode:**
   ```bash
   bun test --watch
   ```

2. **Open a kata file:**
   ```bash
   # Start with beginner
   code levels/beginner/01-create-resolve.ts
   ```

3. **Read the test file first:**
   ```bash
   code levels/beginner/01-create-resolve.test.ts
   ```
   The tests describe exactly what to implement.

4. **Implement in the .ts file:**
   - Replace `throw new Error('Not implemented')` with your code
   - Save and watch tests update in real-time
   - Make all tests pass before moving to the next kata

5. **Progress through levels:**
   - Complete all katas in a level before moving on
   - Each level builds on concepts from previous ones

## Tips for Success

- **Read the test file first** - It tells you exactly what to build
- **One function at a time** - Make each test pass before moving to the next
- **Watch mode is your friend** - Keep it running for instant feedback
- **Don't skip levels** - Each builds on previous concepts
- **Experiment** - Once tests pass, try variations to deepen understanding

## Testing Commands

```bash
# Run all tests
bun test

# Watch mode (recommended for learning)
bun test --watch

# Specific level
bun test levels/beginner
bun test levels/intermediate

# Specific kata
bun test levels/beginner/01-create-resolve.test.ts

# Verbose output
bun test --verbose
```

## Tech Stack

- **TypeScript 5.x** - Type safety and excellent editor support
- **Bun** - Fast runtime and built-in test runner
- **No external test framework** - Bun has built-in Jest-like assertions

## Helper Utilities

The `src/lib/helpers.ts` file provides mock async operations:

- `delay(ms)` - Wait for specified milliseconds
- `fetchFromAPI(data, delay)` - Mock API call
- `fetchUser(id)` - Mock user fetch
- `flakyOperation(value, successRate)` - Randomly succeeds/fails
- `createCounter()` - Track execution order
- `createSequenceTracker()` - Track completion order

## What You'll Master

After completing all katas, you'll be comfortable with:

- Creating, resolving, and rejecting Promises
- Chaining async operations with `.then()`
- Error handling with `.catch()` and `try/catch`
- Writing clean async code with `async/await`
- Running operations in parallel with `Promise.all()`
- Handling partial failures with `Promise.allSettled()`
- Racing operations with `Promise.race()` and `Promise.any()`
- Implementing retry logic with exponential backoff
- Building async queues and pools
- Coordination patterns (semaphores, barriers, locks)

Enjoy your journey to async mastery!
