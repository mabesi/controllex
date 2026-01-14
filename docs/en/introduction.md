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

```mermaid
flowchart TD
    subgraph STORE["STORE"]
        STATE["YOUR STATE<br/>• Logged-in user<br/>• Product list<br/>• Cart items<br/>• Preferences"]
    end
    
    STORE ---|"getState()"| COMPA["Comp A"]
    STORE ---|"getState()"| COMPB["Comp B"]
    STORE ---|"getState()"| COMPC["Comp C"]
    
    COMPA ---|"setState()"| STORE
    COMPB ---|"setState()"| STORE
    COMPC ---|"setState()"| STORE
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
Store → actions → getState

Simple as that! ✨
```

---

## 🔴 Why ControlleX is NOT Redux

Many beginners ask: _"Should I learn Redux or ControlleX?"_

| Redux | ControlleX |
|-------|------------|
| Designed for large enterprise apps | Designed for all sizes |
| Steep learning curve | Gentle learning curve |
| Lots of concepts (actions, reducers, thunks, sagas) | Just state and actions |
| Powerful middleware system | Simple, focused API |
| Great DevTools | DevTools coming soon |

**The Key Difference:** Redux follows a strict unidirectional data flow with separate action creators, reducers, and selectors. ControlleX provides the same predictability with much less ceremony.

```typescript
// Redux Toolkit: Still requires slices, reducers, and dispatch
const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: state => { state.value += 1 },
  },
});
dispatch(counterSlice.actions.increment());

// ControlleX: Direct and simple
const store = createStore({
  initialState: { value: 0 },
  actions: {
    increment({ state, setState }) {
      setState({ value: state.value + 1 });
    }
  }
});
store.actions.increment();
```

---

## 🔵 Why ControlleX is NOT Zustand

Zustand is excellent! So why might you choose ControlleX instead?

| Zustand | ControlleX |
|---------|------------|
| Define state and setters in one function | Explicit separate actions |
| Minimal API | Minimal API with guardrails |
| No built-in persistence | Built-in persist plugin |
| No built-in slices | Built-in createSlice |

**The Key Difference:** Zustand exposes setters directly, which can lead to state mutations from anywhere. ControlleX encourages using named actions, making it easier to track what changed and why.

```typescript
// Zustand: set() can be called anywhere
const useStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
}));
// In component: you could also call set() directly

// ControlleX: Actions are explicit and named
const store = createStore({
  initialState: { count: 0 },
  actions: {
    increment({ state, setState }) {
      setState({ count: state.count + 1 });
    }
  }
});
// Only store.actions.increment() is the "official" way
```

---

## 🌐 Client State vs Server State

This is one of the most important concepts in modern web development!

### What is Client State?

**Client state** is data that:
- Lives only in the browser
- Doesn't need to be fetched from a server
- Is owned and created by the client

**Examples:**
- Is a modal open or closed?
- What's the current tab selected?
- User's theme preference (light/dark)
- Form input values
- Items in a shopping cart (before checkout)

### What is Server State?

**Server state** is data that:
- Comes from an external source (API, database)
- Can be "stale" and needs refreshing
- Must be synchronized with the server

**Examples:**
- User profile from database
- Product list from API
- Comments on a post
- Search results

### ControlleX is for Client State Only!

| Use ControlleX for... | Use React Query/SWR for... |
|----------------------|---------------------------|
| ✅ UI state (modals, tabs) | ✅ API responses |
| ✅ Form inputs | ✅ Cached data |
| ✅ Theme/preferences | ✅ Paginated lists |
| ✅ Shopping cart | ✅ Infinite scroll |
| ✅ Auth status | ✅ Real-time updates |

> **Rule of Thumb:** If the data comes from a server and needs caching/revalidation, use a server-state library like React Query. If it's purely client-side UI state, use ControlleX.

---

## 📊 Three Levels of Usage

ControlleX was designed to grow with you:

### 🟢 Level 1: Beginner (With Actions)

Perfect for those starting out or for smaller projects:

```typescript
import { createStore } from 'controllex';

// Create a store with named actions
const store = createStore({
  initialState: { 
    counter: 0,
    theme: 'light'
  },
  actions: {
    increment({ state, setState }) {
      setState({ counter: state.counter + 1 });
    },
    setTheme({ setState }, theme: string) {
      setState({ theme });
    }
  }
});

// Use actions (predictable and explicit)
store.actions.increment();
store.actions.setTheme('dark');

// Read state (returns frozen object in dev mode)
console.log(store.getState().counter); // 1

// Subscribe to changes
store.subscribe(() => {
  console.log('Changed!', store.getState());
});
```

**That's it!** You already know enough to use ControlleX in real projects.

### 🟡 Level 2: Advanced (Slices and Plugins)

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

// Add persistence with version
persist(store, { key: 'my-app', version: 1 });
```

### 🔴 Level 3: Expert (Future)

- SSR patterns
- Store factories
- Custom framework adapters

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
