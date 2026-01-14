# ControlleX API Contract

This document defines the **public API contract** for ControlleX. All APIs listed here are considered stable and will follow semantic versioning.

> **Note:** This is version `0.0.3-alpha`. The API is subject to minor adjustments until `1.0.0`.

---

## API Levels

ControlleX exposes APIs at three levels, designed to support progressive learning:

### 🟢 Level 1 — Beginner (Recommended Start)

| API | Status | Description |
|-----|--------|-------------|
| `createStore(config)` | ✅ Frozen | Creates a state store |
| `config.initialState` | ✅ Frozen | Initial state object |
| `config.actions` | ✅ Frozen | Named action functions |
| `store.getState()` | ✅ Frozen | Read current state |
| `store.actions.*` | ✅ Frozen | Execute named actions |
| `persist(store, config)` | ✅ Stable | Add localStorage persistence |

### 🟡 Level 2 — Advanced

| API | Status | Description |
|-----|--------|-------------|
| `store.setState()` | ✅ Stable | Direct state updates |
| `store.subscribe()` | ✅ Frozen | Listen to state changes |
| `createSlice()` | ✅ Stable | Redux-style slices |
| `useStore(store, selector)` | ✅ Stable | React hook with selectors |
| `createStoreHook()` | ✅ Stable | Create typed store hooks |
| `useStoreDispatch()` | ✅ Stable | Get setState in React |

### 🔴 Level 3 — Expert (Future)

| API | Status | Description |
|-----|--------|-------------|
| SSR Patterns | 🧪 Experimental | Server-side rendering support |
| Store Factories | 🧪 Experimental | Dynamic store creation |
| Custom Adapters | 📋 Planned | Vue, Angular, Svelte adapters |

**Status Legend:**
- ✅ **Frozen** — API will not change in breaking ways
- ✅ **Stable** — API is stable, minor adjustments possible before 1.0
- 🧪 **Experimental** — API may change significantly
- 📋 **Planned** — Not yet implemented

---

## Scope Declaration

### What ControlleX IS

✅ **Client-state management** for JavaScript applications

- UI state (modals, dropdowns, tabs)
- Form state (inputs, validation)
- User preferences (theme, language)
- Application state (auth status, cart items)

### What ControlleX is NOT

❌ **Server-state management** — Use React Query, TanStack Query, or RTK Query

- Fetching data from APIs
- Caching server responses
- Pagination, infinite scroll
- Optimistic updates for server data

❌ **Global data fetching library** — ControlleX does not replace:

- Apollo Client (GraphQL)
- SWR (stale-while-revalidate)
- RTK Query (Redux Toolkit Query)

> **Rule of thumb:** If the data comes from a server and needs caching/revalidation, use a server-state library. If it's purely client-side UI state, use ControlleX.

---

## Core API

### `createStore(config)`

Creates a new state store.

```typescript
import { createStore } from 'controllex';

// Level 1 (Beginner) — With Actions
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

// Use actions (recommended)
store.actions.increment();
store.actions.incrementBy(5);

// Level 2 (Advanced) — Without Actions
const basicStore = createStore<{ count: number }>({
  initialState: { count: 0 }
});

basicStore.setState({ count: 1 });
```

**Returns:** `Store<T>` or `StoreWithActions<T, A>`

---

### `Store<T>` Interface

The store object returned by `createStore`.

#### `store.getState(): T`

Returns the current state. In dev mode, returns a frozen object to prevent accidental mutations.

```typescript
const state = store.getState();
console.log(state.count); // 0
```

#### `store.setState(action): void`

Updates the store state.

```typescript
// Partial state update
store.setState({ count: 1 });

// Updater function
store.setState(state => ({ count: state.count + 1 }));
```

**Parameters:**
- `action: Partial<T> | ((state: T) => Partial<T>)`

> **Note:** When using actions, prefer `store.actions.*` over direct `setState()` for better predictability.

#### `store.subscribe(listener): Unsubscribe`

Subscribes to state changes.

```typescript
const unsubscribe = store.subscribe(() => {
  console.log('State changed:', store.getState());
});

// Later: stop listening
unsubscribe();
```

**Parameters:**
- `listener: () => void`

**Returns:** `() => void` (unsubscribe function)

#### `store.actions`

When actions are defined in config, bound action functions are available:

```typescript
const store = createStore({
  initialState: { count: 0 },
  actions: {
    increment({ state, setState }) {
      setState({ count: state.count + 1 });
    }
  }
});

store.actions.increment(); // No need to pass context
```

---

### `createSlice(config)`

Creates a slice with auto-generated actions (Level 2 — Advanced).

```typescript
import { createSlice } from 'controllex';

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => ({ ...state, value: state.value + 1 }),
    decrement: (state) => ({ ...state, value: state.value - 1 }),
    incrementBy: (state, amount: number) => ({ ...state, value: state.value + amount }),
  }
});
```

**Returns:** `Slice<S, CR>`

---

### `Slice<S, CR>` Interface

The slice object returned by `createSlice`.

#### `slice.actions`

Auto-generated action creators.

```typescript
const action = counterSlice.actions.increment();
// { type: 'counter/increment' }

const actionWithPayload = counterSlice.actions.incrementBy(5);
// { type: 'counter/incrementBy', payload: 5 }
```

#### `slice.reducer(state, action): S`

The reducer function for this slice.

```typescript
const newState = counterSlice.reducer({ value: 0 }, { type: 'counter/increment' });
// { value: 1 }
```

#### `slice.getInitialState(): S`

Returns the initial state.

```typescript
const initialState = counterSlice.getInitialState();
// { value: 0 }
```

---

## React Adapter

### `useStore(store, selector?)`

React hook for subscribing to a store.

```typescript
import { useStore } from 'controllex/react';

// Without selector
const state = useStore(store);

// With selector (recommended for optimization)
const count = useStore(store, state => state.count);
```

**Parameters:**
- `store: Store<T>` - The store to subscribe to
- `selector?: (state: T) => R` - Optional selector function

**Returns:** `T | R` - The selected state

---

### `createStoreHook(store)`

Creates a typed hook bound to a specific store.

```typescript
import { createStoreHook } from 'controllex/react';

const useCounterStore = createStoreHook(counterStore);

// In component
const count = useCounterStore(state => state.count);
```

---

### `useStoreDispatch(store)`

Returns the store's setState function.

```typescript
import { useStoreDispatch } from 'controllex/react';

const dispatch = useStoreDispatch(store);
dispatch({ count: 10 });
```

---

## Persist Plugin

### `persist(store, config)`

Adds persistence capabilities to a store.

```typescript
import { createStore } from 'controllex';
import { persist } from 'controllex/plugins';

const store = createStore({ initialState: { count: 0 } });

const persistedStore = persist(store, {
  key: 'my-app-state',
  version: 1,             // Recommended for migrations
  whitelist: ['count'],   // Optional
  debounce: 100,          // Optional, default: 100ms
});
```

> **Important:** The persist plugin is a convenience feature for storing client-side state. It is NOT encryption and should NOT be used for sensitive data.

**Parameters:**
- `store: Store<T>` - The store to persist
- `config: PersistConfig` - Persistence configuration

**Returns:** `Store<T>` - The enhanced store

---

### `PersistConfig` Interface

```typescript
interface PersistConfig {
  key: string;            // Storage key (required)
  version?: number;       // Version for migrations (recommended)
  storage?: Storage;      // Default: localStorage
  whitelist?: string[];   // Keys to include
  blacklist?: string[];   // Keys to exclude
  debounce?: number;      // Default: 100ms
}
```

---

### `clearPersistedState(key, storage?)`

Clears persisted state from storage.

```typescript
import { clearPersistedState } from 'controllex/plugins';

clearPersistedState('my-app-state');
```

---

## Type Exports

All types are exported for TypeScript usage:

```typescript
import type {
  // Store types
  Store,
  StoreConfig,
  StoreWithActions,
  Listener,
  Unsubscribe,
  Selector,
  StateUpdater,
  SetStateAction,
  // Action types (Level 1)
  ActionContext,
  Actions,
  BoundActions,
  // Slice types (Level 2)
  Action,
  CaseReducer,
  CaseReducers,
  ActionCreator,
  SliceActions,
  SliceReducer,
  Slice,
  SliceConfig,
  // Plugin types
  PersistConfig,
} from 'controllex';
```

---

## Versioning

This library follows [Semantic Versioning](https://semver.org/):

- **MAJOR**: Breaking changes to the public API
- **MINOR**: New features, backward compatible
- **PATCH**: Bug fixes, backward compatible

Pre-1.0 versions may have minor breaking changes between minor versions.
