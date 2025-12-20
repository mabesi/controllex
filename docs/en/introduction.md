# Introduction to ControlleX

Welcome to ControlleX! This guide will introduce you to the library and help you understand when and why to use it.

---

## 🤔 What is State Management?

Before we talk about ControlleX, let's understand a fundamental concept: **state**.

### What is "State"?

**State** is simply **data that can change over time** in your application.

Think of it this way: when you open a to-do app, the state includes:
- The tasks you've created
- Which ones are marked as completed
- The text you're currently typing
- Whether dark mode is enabled

Every time you add a task, mark something as done, or change any setting, you're **changing the state** of the application.

### Why "Manage" State?

In small applications, managing state is easy — you can store everything in variables. But as your application grows, problems arise:

| Problem | Example |
|---------|---------|
| **Where is the data?** | Which file contains the user's name? |
| **Who can change it?** | Multiple components modify the same data |
| **How to update the screen?** | When data changes, the screen needs to reflect it |
| **Synchronization** | Two places on the screen show different data |

**State management** is an organized way to solve these problems.

---

## 💡 What is ControlleX?

**ControlleX** is a state management library for JavaScript applications. It provides a simple and predictable way to manage your application's data.

### The Core Idea

Imagine a **central box** where you store all important data of your application:

```
┌──────────────────────────────────────────────┐
│                   STORE                       │
│  ┌────────────────────────────────────────┐  │
│  │              YOUR STATE                 │  │
│  │  • Logged-in user                       │  │
│  │  • Product list                         │  │
│  │  • Cart items                           │  │
│  │  • Preferences (theme, language)        │  │
│  └────────────────────────────────────────┘  │
└──────────────────────────────────────────────┘
     ▲                          │
     │ setState()               │ getState()
     │                          ▼
┌─────────┐  ┌─────────┐  ┌─────────┐
│ Comp A  │  │ Comp B  │  │ Comp C  │
└─────────┘  └─────────┘  └─────────┘
```

- **Any part** of the application can **read** data (`getState()`)
- **Any part** of the application can **update** data (`setState()`)
- **Everyone is notified** when something changes (`subscribe()`)

### Key Features

| Feature | What it means |
|---------|---------------|
| ✨ **Simple API** | Only 3 methods to learn |
| 🎯 **Predictable** | Explicit changes, easy to debug |
| 📦 **Zero dependencies** | Pure JavaScript, no bloat |
| 🔌 **Framework agnostic** | Works with React, Vue, Angular, or vanilla JS |
| 💾 **Built-in persistence** | Save state to localStorage |
| 📘 **TypeScript first** | Full typing and autocomplete |

---

## 🆚 Why ControlleX and not another library?

There are several state management solutions. Here's how ControlleX compares:

### The Problem with Alternatives

| Solution | Problem |
|----------|---------|
| **Global variables** | Hard to track, no change notifications |
| **Props drilling** | Passing data through 10 levels of components? 😱 |
| **Context API (React)** | Re-renders ALL consumers on every change |
| **Redux** | Steep learning curve, too much boilerplate |

### What ControlleX Offers

```
Redux:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Actions → Action Creators → Reducers → Store → Selectors → Connect

ControlleX:
━━━━━━━━━━━━━━━━━━━━
Store → setState → getState

Simple as that! ✨
```

### Detailed Comparison

#### vs. Redux

| Aspect | Redux | ControlleX |
|--------|-------|------------|
| Boilerplate | High (actions, reducers, store setup) | Low (just createStore) |
| Learning curve | Steep | Gentle |
| Time to first feature | Hours | Minutes |
| Bundle size | ~7kb | ~2kb |
| TypeScript | Manual configuration | Automatic |

#### vs. Zustand

| Aspect | Zustand | ControlleX |
|--------|---------|------------|
| API style | Single object | Store methods |
| Slices | Manual | Built-in `createSlice` |
| Persistence | External plugin | Built-in |

#### vs. Context API

| Aspect | Context | ControlleX |
|--------|---------|------------|
| Re-renders | All consumers | Only if selected data changes |
| DevTools | None | Planned |
| Persistence | Manual | Built-in |

---

## 📊 Two Levels of Usage

ControlleX was designed to grow with you:

### Level 1: Simple (For Beginners and Small Apps)

Perfect for those starting out or for smaller projects:

```typescript
import { createStore } from 'controllex';

// 1. Create a store
const store = createStore({
  initialState: { 
    counter: 0,
    theme: 'light'
  }
});

// 2. Read
console.log(store.getState().counter); // 0

// 3. Update
store.setState({ counter: 1 });

// 4. Get notified of changes
store.subscribe(() => {
  console.log('Changed!', store.getState());
});
```

**That's it!** You already know enough to use ControlleX in real projects.

### Level 2: Organized (For Larger Apps)

When your application grows, organize with Slices and Plugins:

```typescript
import { createSlice, createStore } from 'controllex';
import { persist } from 'controllex/plugins';

// Organize related state into "slices"
const userSlice = createSlice({
  name: 'user',
  initialState: { name: '', loggedIn: false },
  reducers: {
    login: (state, name: string) => ({ ...state, name, loggedIn: true }),
    logout: (state) => ({ ...state, name: '', loggedIn: false }),
  }
});

// Create the store
const store = createStore({
  initialState: userSlice.getInitialState()
});

// Add persistence
persist(store, { key: 'my-app' });
```

---

## ✅ When to Use ControlleX

### Good choice for:

✅ Small to medium applications  
✅ Teams that want simplicity  
✅ Projects migrating from Redux (less code)  
✅ Beginners learning state management  
✅ MVPs and quick prototypes  
✅ Any project that values clean code

### Consider alternatives if:

⚠️ You need complex middleware (consider Redux)  
⚠️ You're already happy with your current solution  
⚠️ Your application has minimal shared state

---

## 🚀 Let's Get Started!

Now that you understand what ControlleX is and when to use it, let's dive deeper:

### Recommended Next Steps

| Step | Document | Estimated time |
|------|----------|----------------|
| 1 | [Core Concepts](./core-concepts.md) | 10 min |
| 2 | [Beginner Guide](./beginner-guide.md) | 20 min |
| 3 | [Advanced Usage](./advanced-usage.md) | 15 min |
| 4 | [Adapters](./adapters.md) | 10 min |

### Want to jump straight to code?

If you learn better by doing, go directly to the [Beginner Guide](./beginner-guide.md) and build your first app!

---

## 📖 Summary

| Concept | Description |
|---------|-------------|
| **State** | Data that changes over time in your application |
| **Store** | The central "container" that holds your state |
| **ControlleX** | Simple library for managing state |
| **getState()** | Function to read the current state |
| **setState()** | Function to update the state |
| **subscribe()** | Function to be notified of changes |

---

<p align="center">
  <a href="./index.md">← Back to Index</a> | <a href="./core-concepts.md">Next: Core Concepts →</a>
</p>
