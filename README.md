<p align="center">
  <img src="logo.png" alt="ControlleX Logo" width="140">
</p>

<h1 align="center">ControlleX</h1>

<p align="center">
  <strong>Simple, predictable state management for JavaScript applications</strong>
</p>

<p align="center">
  <a href="#installation">Installation</a> •
  <a href="#quick-start">Quick Start</a> •
  <a href="#documentation">Documentation</a> •
  <a href="#examples">Examples</a>
</p>

<p align="center">
  🇧🇷 <a href="./README-PT.md">Leia em Português</a>
</p>

---
<p align="center">
  <img src="banner.png" alt="ControlleX Banner" width="100%">
</p>

---
## Why ControlleX?

ControlleX is a **framework-agnostic** state management library designed for developers who want:

- ✨ **Simplicity** — Get started in minutes, not hours
- 🎯 **Predictability** — Explicit state changes with named actions
- 🛡️ **Guardrails** — Dev mode warnings prevent common mistakes
- 📦 **Zero dependencies** — Just pure JavaScript
- 🔌 **Framework adapters** — React support built-in, Vue/Angular coming soon
- 💾 **Persistence** — Built-in localStorage plugin

Unlike complex solutions like Redux, ControlleX requires **no boilerplate**, **no action constants**, and **no middleware setup**.

---

## Installation

```bash
npm install controllex
```

---

## Quick Start

### Level 1: With Actions (Recommended for Beginners)

```typescript
import { createStore } from 'controllex';

// Create a store with named actions
const store = createStore({
  initialState: { count: 0 },
  actions: {
    increment({ state, setState }) {
      setState({ count: state.count + 1 });
    },
    decrement({ state, setState }) {
      setState({ count: state.count - 1 });
    },
    incrementBy({ state, setState }, amount: number) {
      setState({ count: state.count + amount });
    }
  }
});

// Use actions (predictable and explicit)
store.actions.increment();
store.actions.incrementBy(5);

// Read state
console.log(store.getState().count); // 6

// Subscribe to changes
const unsubscribe = store.subscribe(() => {
  console.log('State changed:', store.getState());
});
```

### With React

```tsx
import { createStore } from 'controllex';
import { useStore } from 'controllex/react';

// Create your store
const counterStore = createStore({
  initialState: { count: 0 },
  actions: {
    increment({ state, setState }) {
      setState({ count: state.count + 1 });
    }
  }
});

// Use in components
function Counter() {
  const count = useStore(counterStore, state => state.count);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => counterStore.actions.increment()}>
        Increment
      </button>
    </div>
  );
}
```

---

## How ControlleX Differs from Redux Toolkit

| Aspect | Redux Toolkit | ControlleX |
|--------|---------------|------------|
| **Setup** | Provider, store, slices, reducers | Just `createStore()` |
| **Boilerplate** | Moderate (improved from Redux) | Minimal |
| **Learning Curve** | Steep (actions, reducers, selectors, thunks) | Gentle (state, actions, done) |
| **Bundle Size** | ~33KB min+gzip | ~3KB min+gzip |
| **Server State** | RTK Query (separate learning) | Use React Query instead |
| **Target Audience** | Large enterprise apps | All sizes, esp. beginners |

### When to Choose ControlleX

✅ You're new to state management  
✅ You want minimal boilerplate  
✅ Your app is small to medium sized  
✅ You prefer explicit, simple patterns  

### When to Choose Redux Toolkit

✅ You're already using Redux  
✅ You need advanced middleware (sagas, thunks)  
✅ You're building a large enterprise app  
✅ You need Redux DevTools integration  

---

## API Levels

ControlleX is designed for progressive learning:

### 🟢 Level 1 — Beginner
- `createStore({ initialState, actions })`
- `store.actions.*`
- `store.getState()`
- `persist(store, config)`

### 🟡 Level 2 — Advanced
- `store.setState()` (direct updates)
- `createSlice()` (Redux-style)
- `useStore()` with selectors
- Plugins

### 🔴 Level 3 — Expert
- SSR patterns
- Store factories
- Custom adapters

---

## Level 2: Advanced Usage (For Larger Apps)

### Using Slices

Organize your state into logical slices:

```typescript
import { createSlice, createStore } from 'controllex';

// Define a counter slice
const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => ({ ...state, value: state.value + 1 }),
    decrement: (state) => ({ ...state, value: state.value - 1 }),
    incrementBy: (state, amount: number) => ({ 
      ...state, 
      value: state.value + amount 
    }),
  }
});

// Create store with the slice's initial state
const store = createStore({
  initialState: counterSlice.getInitialState()
});

// Use auto-generated actions
const action = counterSlice.actions.increment();
const newState = counterSlice.reducer(store.getState(), action);
store.setState(newState);
```

### Persistence

Keep your state across page reloads:

```typescript
import { createStore } from 'controllex';
import { persist } from 'controllex/plugins';

const store = createStore({
  initialState: { 
    theme: 'dark',
    user: null,
    temporaryData: []
  }
});

// Persist only specific keys with version for migrations
const persistedStore = persist(store, {
  key: 'my-app-state',
  version: 1,
  whitelist: ['theme', 'user'], // Don't persist temporaryData
});
```

---

## Documentation

Full documentation is available in the [`/docs/en`](./docs/en) folder:

- [Index](./docs/en/index.md) — Welcome to ControlleX!
- [Introduction](./docs/en/introduction.md) — What is ControlleX?
- [Core Concepts](./docs/en/core-concepts.md) — Understanding stores and state
- [Beginner Guide](./docs/en/beginner-guide.md) — Step-by-step tutorial
- [Advanced Usage](./docs/en/advanced-usage.md) — Slices, plugins, and patterns
- [Adapters](./docs/en/adapters.md) — React, Vue, Angular integration

📖 **[Documentação em Português](./docs/pt/index.md)**

---

## Examples

### 📝 Todo App (Store Setup)

A classic example showing how to create a store with typed state and named actions. This demonstrates the core ControlleX pattern: define your state shape, create actions that transform it, and use those actions anywhere in your app.

```typescript
import { createStore } from 'controllex';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

const todoStore = createStore({
  initialState: {
    todos: [] as Todo[],
    filter: 'all' as 'all' | 'active' | 'completed'
  },
  actions: {
    addTodo({ state, setState }, text: string) {
      setState({
        todos: [...state.todos, { id: Date.now(), text, completed: false }]
      });
    },
    toggleTodo({ state, setState }, id: number) {
      setState({
        todos: state.todos.map(todo =>
          todo.id === id ? { ...todo, completed: !todo.completed } : todo
        )
      });
    },
    removeTodo({ state, setState }, id: number) {
      setState({
        todos: state.todos.filter(todo => todo.id !== id)
      });
    }
  }
});

// Use actions
todoStore.actions.addTodo('Learn ControlleX');
todoStore.actions.toggleTodo(1);
```

### ⚛️ React Todo Component (React Integration)

This example shows how to connect React components to your store using the `useStore` hook. The selector function `state => state.todos` ensures your component only re-renders when the todos array changes, not on every state update.

```tsx
import { useStore } from 'controllex/react';

function TodoList() {
  const todos = useStore(todoStore, state => state.todos);
  
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => todoStore.actions.toggleTodo(todo.id)}
          />
          <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
            {todo.text}
          </span>
          <button onClick={() => todoStore.actions.removeTodo(todo.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
```

### 🔗 ControlleX Social Demo

A complete mini social network demonstrating ControlleX in a real-world scenario:

- 📱 **Live Demo**: See posts, comments, likes, and connections
- 🌐 **Bilingual**: English and Portuguese content with language filter
- 🌙 **Theme Toggle**: Light and dark mode with persistence
- 📚 **Educational**: Learn state management through real-world examples

**[See the Example App →](./example)**

---

## API Reference

See [API_CONTRACT.md](./API_CONTRACT.md) for the complete API reference.

### Core

| Function | Description |
|----------|-------------|
| `createStore(config)` | Creates a new state store |
| `createSlice(config)` | Creates a slice with auto-generated actions |

### Store Methods

| Method | Description |
|--------|-------------|
| `store.getState()` | Returns current state |
| `store.setState(partial \| updater)` | Updates state |
| `store.subscribe(listener)` | Subscribes to changes |
| `store.actions.*` | Named action functions |

### React Hooks

| Hook | Description |
|------|-------------|
| `useStore(store, selector?)` | Subscribe to store with optional selector |
| `createStoreHook(store)` | Create a typed hook for a store |
| `useStoreDispatch(store)` | Get the setState function |

### Plugins

| Function | Description |
|----------|-------------|
| `persist(store, config)` | Add persistence to a store |
| `clearPersistedState(key)` | Clear persisted state |

---

## Contributing

We welcome contributions! See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

---

## License

MIT © [Plinio Mabesi](https://github.com/mabesi)

---

<p align="center">
  <sub>Built with ❤️ for the JavaScript community</sub>
</p>
