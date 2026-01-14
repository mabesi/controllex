# Beginner Guide

Welcome to the practical ControlleX tutorial! 🎉

This guide will take you from zero to having a working application with state management.

---

## 🎯 What You'll Build

By the end of this guide, you'll have created:
- A functional store
- Functions to read and update data
- Subscriptions that react to changes
- A complete counter with React

**Estimated time:** 20 minutes

---

## 📋 Prerequisites

Before starting, make sure you have:

- ✅ Basic JavaScript/TypeScript knowledge
- ✅ Node.js installed (version 16 or higher)
- ✅ A code editor (VS Code recommended)
- ✅ Read the [Introduction](./introduction.md) and [Core Concepts](./core-concepts.md)

---

## Step 1: Installation

First, let's install ControlleX in your project:

```bash
npm install controllex
```

**What happens here?**

- npm downloads the `controllex` package from the npm registry
- Adds it as a dependency in your `package.json`
- You can start using it right away!

If you're creating a new project from scratch:

```bash
# Create new project
mkdir my-first-app
cd my-first-app
npm init -y

# Install ControlleX
npm install controllex
```

---

## Step 2: Create Your First Store

Now let's create a simple store. Create a file called `store.ts`:

```typescript
// store.ts
import { createStore } from 'controllex';

// First, we define the "shape" of our state
// This is optional in JavaScript, but highly recommended in TypeScript
interface CounterState {
  value: number;
  lastUpdated: string | null;
}

// Now we create the store with an initial state
export const counterStore = createStore<CounterState>({
  initialState: {
    value: 0,
    lastUpdated: null
  }
});
```

### 🔍 Understanding Each Part:

| Line | What it does |
|------|--------------|
| `import { createStore }` | Imports the store creation function |
| `interface CounterState` | Defines the data structure (TypeScript) |
| `createStore<CounterState>()` | Creates a typed store |
| `initialState: { ... }` | Defines initial values |
| `export const counterStore` | Exports for use in other files |

### ✨ What Did You Get?

With that single line of code, you now have:

- A centralized container for your data
- Methods to read (`getState`)
- Methods to update (`setState`)
- Notification system (`subscribe`)
- Full typing for autocomplete

---

## Step 3: Reading State

Now let's read data from the store:

```typescript
// main.ts
import { counterStore } from './store';

// Read the complete state
const state = counterStore.getState();
console.log(state);
// Output: { value: 0, lastUpdated: null }

// Read specific values
const currentValue = counterStore.getState().value;
console.log('Counter:', currentValue);
// Output: Counter: 0

// You can read as many times as you want
console.log(counterStore.getState().lastUpdated);
// Output: null
```

### 🔍 Understanding `getState()`:

| Characteristic | Description |
|---------------|-------------|
| **Synchronous** | Returns immediately, no callbacks or Promises |
| **Always updated** | Returns the most recent state |
| **Read-only** | The returned object should not be modified directly |
| **No side effects** | Calling `getState()` doesn't change anything |

---

## Step 4: Updating State

There are **two ways** to update state:

### Method 1: Partial Object (when you know the new value)

```typescript
// Update only 'value'
counterStore.setState({ value: 5 });

console.log(counterStore.getState().value);
// Output: 5

// Update multiple properties
counterStore.setState({ 
  value: 10,
  lastUpdated: new Date().toISOString()
});
```

### Method 2: Updater Function (when you need the current value)

```typescript
// Increment based on current value
counterStore.setState(currentState => ({
  value: currentState.value + 1
}));

// Decrement
counterStore.setState(currentState => ({
  value: currentState.value - 1
}));

// Conditional update
counterStore.setState(currentState => ({
  value: currentState.value >= 0 ? currentState.value - 1 : 0
}));
```

### 📊 When to Use Each Method?

| Situation | Method | Example |
|-----------|--------|---------|
| Know exactly the new value | Object | `setState({ value: 100 })` |
| Need to increment/decrement | Function | `setState(s => ({ value: s.value + 1 }))` |
| Conditional logic | Function | `setState(s => ({ value: s.value > 0 ? s.value - 1 : 0 }))` |
| Reset to fixed value | Object | `setState({ value: 0 })` |

---

## Step 5: Subscribing to Changes

The real power of ControlleX is in **subscriptions**. They allow you to **react** when state changes:

```typescript
// Create a subscription
const unsubscribe = counterStore.subscribe(() => {
  const state = counterStore.getState();
  console.log('🔔 State changed!');
  console.log('   Current value:', state.value);
});

// Now, any setState will trigger the callback
counterStore.setState({ value: 1 });
// Log: 🔔 State changed!
// Log:    Current value: 1

counterStore.setState({ value: 2 });
// Log: 🔔 State changed!
// Log:    Current value: 2

// When no longer needed, cancel the subscription
unsubscribe();

// This won't trigger the callback anymore
counterStore.setState({ value: 3 });
// (No log)
```

### 🔍 Understanding Subscriptions:

```mermaid
flowchart TD
    A[setState called] --> B[Store]
    B --> C["Notifies all subscribers"]
    C --> D[subscriber1]
    C --> E[subscriber2]
    C --> F[...]
```

### ⚠️ Important: Always Cancel Your Subscriptions!

```typescript
// ❌ PROBLEM: Subscription never cancelled (memory leak)
function start() {
  store.subscribe(() => {
    // code...
  });
}
// Each call to start() creates a new subscription!

// ✅ SOLUTION: Store and cancel when needed
let unsubscribe: (() => void) | null = null;

function start() {
  // Cancel previous subscription if exists
  unsubscribe?.();
  
  // Create new subscription
  unsubscribe = store.subscribe(() => {
    // code...
  });
}

function stop() {
  unsubscribe?.();
  unsubscribe = null;
}
```

---

## Step 6: Organizing with Actions

As your application grows, it's good practice to organize state updates into **separate functions**. We call these functions "actions":

```typescript
// actions.ts
import { counterStore } from './store';

/**
 * Increments the counter by 1
 */
export const increment = () => {
  counterStore.setState(state => ({
    value: state.value + 1,
    lastUpdated: new Date().toISOString()
  }));
};

/**
 * Decrements the counter by 1 (minimum: 0)
 */
export const decrement = () => {
  counterStore.setState(state => ({
    value: Math.max(0, state.value - 1),
    lastUpdated: new Date().toISOString()
  }));
};

/**
 * Resets the counter to zero
 */
export const reset = () => {
  counterStore.setState({
    value: 0,
    lastUpdated: new Date().toISOString()
  });
};

/**
 * Increments by a specific amount
 */
export const incrementBy = (amount: number) => {
  counterStore.setState(state => ({
    value: state.value + amount,
    lastUpdated: new Date().toISOString()
  }));
};
```

### ✨ Benefits of Using Actions:

| Benefit | Description |
|---------|-------------|
| **Reusability** | Use the same logic in multiple places |
| **Testability** | Easy to test in isolation |
| **Organization** | All state logic in one place |
| **Documentation** | Descriptive names explain what each action does |

### Using the Actions:

```typescript
// main.ts
import { increment, decrement, reset, incrementBy } from './actions';

increment();        // value: 1
increment();        // value: 2
decrement();        // value: 1
incrementBy(10);    // value: 11
reset();            // value: 0
```

---

## Step 7: Using with React

Now let's see how to use ControlleX in a real React application!

### First, make sure you have React installed:

```bash
npm install react react-dom
```

### Creating components:

```tsx
// Counter.tsx
import { useStore } from 'controllex/react';
import { counterStore } from './store';
import { increment, decrement, reset } from './actions';

export function Counter() {
  // useStore connects your component to the store
  // The second parameter (selector) tells which part of state you want
  const value = useStore(counterStore, state => state.value);
  const lastUpdated = useStore(counterStore, state => state.lastUpdated);

  return (
    <div style={{ textAlign: 'center', padding: '2rem' }}>
      <h1>🔢 Counter</h1>
      
      {/* Show current value */}
      <div style={{ fontSize: '4rem', margin: '1rem 0' }}>
        {value}
      </div>
      
      {/* Control buttons */}
      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
        <button onClick={decrement}>➖ Decrease</button>
        <button onClick={reset}>🔄 Reset</button>
        <button onClick={increment}>➕ Increase</button>
      </div>
      
      {/* Show when it was updated */}
      {lastUpdated && (
        <p style={{ marginTop: '1rem', opacity: 0.6, fontSize: '0.875rem' }}>
          Last updated: {new Date(lastUpdated).toLocaleTimeString()}
        </p>
      )}
    </div>
  );
}
```

### 🔍 Understanding `useStore`:

```tsx
const value = useStore(counterStore, state => state.value);
//    ▲            ▲                      ▲
//    │            │                      │
//    │            │                      └── Selector: which part to get
//    │            └── Store: where to get from
//    └── Value returned by the selector
```

**Why use a selector?**

The selector (function `state => state.value`) ensures the component only re-renders when that specific part of state changes.

```tsx
// ❌ Re-renders when ANY property changes
const state = useStore(counterStore);

// ✅ Only re-renders when 'value' changes
const value = useStore(counterStore, s => s.value);
```

### App Component:

```tsx
// App.tsx
import { Counter } from './Counter';

export function App() {
  return (
    <main>
      <Counter />
    </main>
  );
}
```

---

## Step 8: Adding Persistence

Want the counter to remember its value even after closing the browser? Use the persistence plugin:

```typescript
// store.ts
import { createStore } from 'controllex';
import { persist } from 'controllex/plugins';

interface CounterState {
  value: number;
  lastUpdated: string | null;
}

// First, create the "normal" store
const store = createStore<CounterState>({
  initialState: {
    value: 0,
    lastUpdated: null
  }
});

// Then, apply persistence
export const counterStore = persist(store, {
  key: 'my-counter'  // Unique key in localStorage
});

// Now state is saved automatically!
```

### 🔍 What Happens Under the Hood:

```mermaid
flowchart TD
    A["setState({ value: 5 })"] --> B[Store]
    B -->|"Changed? Save!"| C[localStorage]
    C -->|"key: my-counter"| D["{ value: 5, ... }"]
    
    E[Page Reload] --> F["State restored automatically ✨"]
```

**How it works:**
- When you call `setState()`, the store saves to localStorage automatically
- When the page reloads, the state is restored from localStorage

### Persistence Options:

```typescript
// Persist only some properties
persist(store, {
  key: 'app-state',
  whitelist: ['value']  // Only saves 'value', ignores 'lastUpdated'
});

// Ignore some properties
persist(store, {
  key: 'app-state',
  blacklist: ['lastUpdated']  // Saves everything EXCEPT 'lastUpdated'
});

// Use sessionStorage (clears when tab closes)
persist(store, {
  key: 'session-state',
  storage: sessionStorage
});
```

---

## 🏆 Complete Example

Here's everything together in a working example:

### 📁 File Structure:

```
my-app/
├── src/
│   ├── store.ts         # Store definition
│   ├── actions.ts       # Action functions
│   ├── Counter.tsx      # React component
│   └── App.tsx          # Main component
├── package.json
└── tsconfig.json
```

### 📄 store.ts

```typescript
import { createStore } from 'controllex';
import { persist } from 'controllex/plugins';

export interface CounterState {
  value: number;
  history: number[];
  lastUpdated: string | null;
}

const store = createStore<CounterState>({
  initialState: {
    value: 0,
    history: [],
    lastUpdated: null
  }
});

export const counterStore = persist(store, {
  key: 'counter-app',
  whitelist: ['value', 'history']
});
```

### 📄 actions.ts

```typescript
import { counterStore } from './store';

export const increment = () => {
  counterStore.setState(state => ({
    value: state.value + 1,
    history: [...state.history, state.value + 1].slice(-10),
    lastUpdated: new Date().toISOString()
  }));
};

export const decrement = () => {
  counterStore.setState(state => ({
    value: Math.max(0, state.value - 1),
    history: [...state.history, Math.max(0, state.value - 1)].slice(-10),
    lastUpdated: new Date().toISOString()
  }));
};

export const reset = () => {
  counterStore.setState({
    value: 0,
    history: [],
    lastUpdated: new Date().toISOString()
  });
};
```

### 📄 Counter.tsx

```tsx
import { useStore } from 'controllex/react';
import { counterStore } from './store';
import { increment, decrement, reset } from './actions';

export function Counter() {
  const value = useStore(counterStore, s => s.value);
  const history = useStore(counterStore, s => s.history);
  const lastUpdated = useStore(counterStore, s => s.lastUpdated);

  return (
    <div style={{ 
      textAlign: 'center', 
      padding: '2rem',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <h1 style={{ marginBottom: '0.5rem' }}>🔢 Counter</h1>
      <p style={{ color: '#666', marginTop: 0 }}>
        With persistence and history
      </p>
      
      <div style={{ 
        fontSize: '5rem', 
        fontWeight: 'bold',
        margin: '1.5rem 0',
        color: '#333'
      }}>
        {value}
      </div>
      
      <div style={{ 
        display: 'flex', 
        gap: '0.75rem', 
        justifyContent: 'center',
        marginBottom: '1.5rem'
      }}>
        <button 
          onClick={decrement}
          style={{ padding: '0.75rem 1.5rem', fontSize: '1.1rem' }}
        >
          ➖ Decrease
        </button>
        <button 
          onClick={reset}
          style={{ padding: '0.75rem 1.5rem', fontSize: '1.1rem' }}
        >
          🔄 Reset
        </button>
        <button 
          onClick={increment}
          style={{ padding: '0.75rem 1.5rem', fontSize: '1.1rem' }}
        >
          ➕ Increase
        </button>
      </div>
      
      {history.length > 0 && (
        <div style={{ 
          background: '#f5f5f5', 
          padding: '1rem', 
          borderRadius: '8px',
          marginBottom: '1rem'
        }}>
          <strong>History:</strong>{' '}
          {history.join(' → ')}
        </div>
      )}
      
      {lastUpdated && (
        <p style={{ color: '#999', fontSize: '0.875rem' }}>
          Last updated: {new Date(lastUpdated).toLocaleString()}
        </p>
      )}
      
      <p style={{ color: '#666', fontSize: '0.75rem', marginTop: '2rem' }}>
        💡 Tip: Close and reopen the page. The value will be remembered!
      </p>
    </div>
  );
}
```

---

## 🛡️ Beginner Guardrails

ControlleX includes built-in protections to help you avoid common mistakes. These only appear in **development mode** to help you learn best practices.

### Dev Mode Warnings

When running in development (not production), ControlleX will warn you about:

| Warning | What It Means | How to Fix |
|---------|---------------|------------|
| Direct setState with actions | You used `setState()` when actions are defined | Use `store.actions.yourAction()` instead |
| Large state object | Your store has many properties | Consider splitting into multiple stores |
| Missing persist version | Persistence without version | Add `version: 1` to persist config |

### Example: Using Actions Instead of setState

```typescript
// ⚠️ This triggers a warning when actions are defined:
store.setState({ count: 5 });

// ✅ Use the named action instead:
store.actions.setCount(5);
```

### Frozen State in Dev Mode

In development, `getState()` returns a **frozen object**. This helps catch accidental mutations:

```typescript
const state = store.getState();

// ❌ This will fail in dev mode (which is good!)
state.count = 5; // Error: Cannot assign to read only property

// ✅ Use setState or actions instead
store.actions.increment();
```

---

## ⚠️ Common Mistakes

### Mistake 1: Mutating State Directly

```typescript
// ❌ WRONG: Direct mutation
const state = store.getState();
state.count++; // This won't work and is bad practice

// ✅ CORRECT: Use setState or actions
store.setState({ count: store.getState().count + 1 });
// Or better:
store.actions.increment();
```

### Mistake 2: Forgetting to Unsubscribe

```typescript
// ❌ WRONG: Memory leak!
useEffect(() => {
  store.subscribe(() => {
    console.log('Changed');
  });
  // Missing cleanup!
}, []);

// ✅ CORRECT: Clean up subscriptions
useEffect(() => {
  const unsubscribe = store.subscribe(() => {
    console.log('Changed');
  });
  return () => unsubscribe(); // Clean up!
}, []);
```

### Mistake 3: Creating Store Inside Components

```typescript
// ❌ WRONG: New store on every render!
function MyComponent() {
  const store = createStore({ initialState: { count: 0 } });
  // ...
}

// ✅ CORRECT: Create store outside component
const store = createStore({ initialState: { count: 0 } });

function MyComponent() {
  const count = useStore(store, s => s.count);
  // ...
}
```

### Mistake 4: Not Using Selectors

```typescript
// ❌ WRONG: Re-renders on ANY state change
const state = useStore(store);
const count = state.count;

// ✅ CORRECT: Only re-renders when count changes
const count = useStore(store, state => state.count);
```

### Mistake 5: Async Logic Outside Actions

```typescript
// ❌ WRONG: Async directly in setState
store.setState(async (state) => {
  const data = await fetch('/api/data'); // This won't work!
  return { data };
});

// ✅ CORRECT: Handle async in action functions
const store = createStore({
  initialState: { data: null, loading: false },
  actions: {
    async fetchData({ setState }) {
      setState({ loading: true });
      const response = await fetch('/api/data');
      const data = await response.json();
      setState({ data, loading: false });
    }
  }
});

store.actions.fetchData();
```

---

## 📋 Summary of What You Learned

| Concept | Code | Description |
|---------|------|-------------|
| Create Store | `createStore({ initialState, actions })` | Creates a data container |
| Read State | `store.getState()` | Gets current data |
| Update State | `store.actions.*` or `setState({ ... })` | Modifies data |
| Listen to Changes | `store.subscribe(callback)` | Reacts when data changes |
| React Hook | `useStore(store, selector)` | Connects React to store |
| Persistence | `persist(store, { key })` | Saves to localStorage |

---

## 🚀 Next Steps

Congratulations! 🎉 You completed the beginner guide!

Now you can:

1. **Practice**: Build a to-do list app
2. **Go deeper**: Read about [Advanced Usage](./advanced-usage.md)
3. **Explore**: See the [Adapters](./adapters.md) for other frameworks

### Challenge: To-Do List

Try creating a to-do list app with:
- [ ] Add new tasks
- [ ] Mark as completed
- [ ] Remove tasks
- [ ] Filter (all, active, completed)
- [ ] Persistence

---

<p align="center">
  <a href="./core-concepts.md">← Core Concepts</a> | <a href="./advanced-usage.md">Next: Advanced Usage →</a>
</p>
