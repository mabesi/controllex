# Beginner Guide

This step-by-step guide will help you build your first app with ControlleX.

---

## Prerequisites

- Basic JavaScript/TypeScript knowledge
- Node.js installed
- A code editor

---

## Step 1: Installation

```bash
npm install controllex
```

---

## Step 2: Create Your First Store

Let's build a simple counter:

```typescript
// store.ts
import { createStore } from 'controllex';

// Define the state shape
interface CounterState {
  count: number;
}

// Create the store
export const counterStore = createStore<CounterState>({
  initialState: {
    count: 0
  }
});
```

That's it! You now have a fully functional store.

---

## Step 3: Read State

```typescript
// Get current state
const state = counterStore.getState();
console.log(state.count); // 0
```

---

## Step 4: Update State

```typescript
// Direct update
counterStore.setState({ count: 1 });
console.log(counterStore.getState().count); // 1

// Update based on current state
counterStore.setState(state => ({ count: state.count + 1 }));
console.log(counterStore.getState().count); // 2
```

---

## Step 5: Subscribe to Changes

```typescript
const unsubscribe = counterStore.subscribe(() => {
  const count = counterStore.getState().count;
  console.log('Count changed to:', count);
});

counterStore.setState({ count: 5 }); // Logs: "Count changed to: 5"
counterStore.setState({ count: 10 }); // Logs: "Count changed to: 10"

// Stop listening when done
unsubscribe();

counterStore.setState({ count: 15 }); // No log (unsubscribed)
```

---

## Step 6: Create Helper Functions

Organize your state updates into reusable functions:

```typescript
// actions.ts
import { counterStore } from './store';

export const increment = () => {
  counterStore.setState(state => ({ count: state.count + 1 }));
};

export const decrement = () => {
  counterStore.setState(state => ({ count: state.count - 1 }));
};

export const reset = () => {
  counterStore.setState({ count: 0 });
};

export const incrementBy = (amount: number) => {
  counterStore.setState(state => ({ count: state.count + amount }));
};
```

Now use them:

```typescript
import { increment, decrement, reset, incrementBy } from './actions';

increment(); // count: 1
increment(); // count: 2
decrement(); // count: 1
incrementBy(10); // count: 11
reset(); // count: 0
```

---

## Step 7: Use with React

First, install or ensure you have React:

```bash
npm install react
```

Then use the React adapter:

```tsx
// Counter.tsx
import { useStore } from 'controllex/react';
import { counterStore } from './store';
import { increment, decrement, reset } from './actions';

export function Counter() {
  // Subscribe to the count value
  const count = useStore(counterStore, state => state.count);

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={decrement}>-</button>
      <button onClick={increment}>+</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
```

The component re-renders only when `count` changes!

---

## Step 8: Add Persistence

Keep state across page reloads:

```typescript
// store.ts
import { createStore } from 'controllex';
import { persist } from 'controllex/plugins';

interface CounterState {
  count: number;
}

const store = createStore<CounterState>({
  initialState: { count: 0 }
});

// Enable persistence
export const counterStore = persist(store, {
  key: 'counter-app' // unique key for localStorage
});

// Now state survives page refreshes!
```

---

## Complete Example

Here's everything together:

### `store.ts`

```typescript
import { createStore } from 'controllex';
import { persist } from 'controllex/plugins';

export interface AppState {
  count: number;
  lastUpdated: string | null;
}

const store = createStore<AppState>({
  initialState: {
    count: 0,
    lastUpdated: null
  }
});

export const appStore = persist(store, {
  key: 'my-counter-app'
});
```

### `actions.ts`

```typescript
import { appStore } from './store';

export const increment = () => {
  appStore.setState(state => ({
    count: state.count + 1,
    lastUpdated: new Date().toISOString()
  }));
};

export const decrement = () => {
  appStore.setState(state => ({
    count: Math.max(0, state.count - 1),
    lastUpdated: new Date().toISOString()
  }));
};

export const reset = () => {
  appStore.setState({
    count: 0,
    lastUpdated: new Date().toISOString()
  });
};
```

### `Counter.tsx`

```tsx
import { useStore } from 'controllex/react';
import { appStore } from './store';
import { increment, decrement, reset } from './actions';

export function Counter() {
  const count = useStore(appStore, s => s.count);
  const lastUpdated = useStore(appStore, s => s.lastUpdated);

  return (
    <div style={{ textAlign: 'center', padding: '2rem' }}>
      <h1>🔢 Counter</h1>
      
      <div style={{ fontSize: '3rem', margin: '1rem 0' }}>
        {count}
      </div>
      
      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
        <button onClick={decrement}>➖ Decrease</button>
        <button onClick={reset}>🔄 Reset</button>
        <button onClick={increment}>➕ Increase</button>
      </div>
      
      {lastUpdated && (
        <p style={{ marginTop: '1rem', opacity: 0.6 }}>
          Last updated: {new Date(lastUpdated).toLocaleTimeString()}
        </p>
      )}
    </div>
  );
}
```

### `App.tsx`

```tsx
import { Counter } from './Counter';

export function App() {
  return (
    <div>
      <Counter />
    </div>
  );
}
```

---

## Key Takeaways

1. **Create a store** with `createStore({ initialState })`
2. **Read state** with `store.getState()`
3. **Update state** with `store.setState(partial)` or `store.setState(updater)`
4. **Subscribe** with `store.subscribe(listener)`
5. **Use with React** via `useStore(store, selector)`
6. **Persist** with `persist(store, { key })`

---

## Next Steps

Now that you understand the basics:

- **[Core Concepts](./core-concepts.md)** — Deeper understanding
- **[Advanced Usage](./advanced-usage.md)** — Slices and patterns
- **[Adapters](./adapters.md)** — Framework integration details

---

[← Core Concepts](./core-concepts.md) | [Next: Advanced Usage →](./advanced-usage.md)
