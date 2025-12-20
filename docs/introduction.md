# Introduction to ControlleX

Welcome to ControlleX! This guide will introduce you to the library and help you understand when and why to use it.

---

## What is ControlleX?

**ControlleX** is a state management library for JavaScript applications. It provides a simple, predictable way to manage application state without the complexity of larger solutions like Redux.

### Key Features

- ✨ **Simple API** — Just a few functions to learn
- 🎯 **Predictable** — Explicit state changes, easy to debug
- 📦 **Zero dependencies** — Pure JavaScript, no bloat
- 🔌 **Framework agnostic** — Works with React, Vue, Angular, or vanilla JS
- 💾 **Built-in persistence** — Save state to localStorage
- 📘 **TypeScript first** — Full type safety

---

## Why ControlleX?

### The Problem

Managing state in JavaScript applications can be challenging:

- **Local state** (useState, component state) doesn't scale for shared data
- **Props drilling** becomes tedious in deep component trees
- **Context API** can cause unnecessary re-renders
- **Redux** requires significant boilerplate and learning curve

### The Solution

ControlleX provides a middle ground:

- Simpler than Redux (no actions, reducers, middleware setup)
- More powerful than Context (optimized re-renders with selectors)
- More organized than just passing props everywhere

---

## Comparison with Alternatives

### vs. Redux

| Aspect | Redux | ControlleX |
|--------|-------|------------|
| Boilerplate | High (actions, reducers, store setup) | Low (just createStore) |
| Learning curve | Steep | Gentle |
| Time-travel debugging | Built-in | Planned |
| Middleware | Yes | Planned |
| Bundle size | ~7kb | ~2kb |

### vs. Zustand

| Aspect | Zustand | ControlleX |
|--------|---------|------------|
| API style | Single object | Store methods |
| Slices | Manual | Built-in createSlice |
| TypeScript | Good | Excellent |
| Persistence | Plugin | Built-in |

### vs. Context API

| Aspect | Context | ControlleX |
|--------|---------|------------|
| Re-renders | All consumers | Only if selected state changes |
| DevTools | None | Planned |
| Persistence | Manual | Built-in |
| Organization | Can get messy | Structured |

---

## Two Levels of Usage

ControlleX is designed for both beginners and experienced developers:

### Level 1: Simple Store

Perfect for beginners or small applications:

```typescript
import { createStore } from 'controllex';

const store = createStore({
  initialState: { count: 0 }
});

// Read
console.log(store.getState().count);

// Write
store.setState({ count: 1 });

// Subscribe
store.subscribe(() => console.log('Changed!'));
```

### Level 2: Slices and Plugins

For larger applications that need more organization:

```typescript
import { createSlice, createStore } from 'controllex';
import { persist } from 'controllex/plugins';

const userSlice = createSlice({
  name: 'user',
  initialState: { name: '', loggedIn: false },
  reducers: {
    login: (state, name: string) => ({ ...state, name, loggedIn: true }),
    logout: (state) => ({ ...state, name: '', loggedIn: false }),
  }
});

const store = createStore({
  initialState: userSlice.getInitialState()
});

persist(store, { key: 'user-state' });
```

---

## When to Use ControlleX

**Good fit:**
- Small to medium applications
- Teams wanting simple state management
- Projects migrating from Redux (less boilerplate)
- Beginners learning state management

**Consider alternatives if:**
- You need complex middleware chains (use Redux)
- You're already happy with your current solution
- Your app has minimal shared state

---

## Next Steps

Ready to get started?

1. **[Beginner Guide](./beginner-guide.md)** — Step-by-step tutorial
2. **[Core Concepts](./core-concepts.md)** — Understanding the fundamentals
3. **[Adapters](./adapters.md)** — Using with React

---

[← Back to Index](./index.md) | [Next: Core Concepts →](./core-concepts.md)
