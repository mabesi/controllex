# ControlleX API Contract

This document defines the **public API contract** for ControlleX. All APIs listed here are considered stable and will follow semantic versioning.

> **Note:** This is version `0.0.1-alpha`. The API is subject to minor adjustments until `1.0.0`.

---

## Core API

### `createStore(config)`

Creates a new state store.

```typescript
import { createStore } from 'controllex';

interface StoreConfig<T> {
  initialState: T;
  name?: string;
}

const store = createStore<{ count: number }>({
  initialState: { count: 0 }
});
```

**Returns:** `Store<T>`

---

### `Store<T>` Interface

The store object returned by `createStore`.

#### `store.getState(): T`

Returns the current state.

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

---

### `createSlice(config)`

Creates a slice with auto-generated actions.

```typescript
import { createSlice } from 'controllex';

interface SliceConfig<S, CR> {
  name: string;
  initialState: S;
  reducers: CR;
}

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

// With selector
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
  whitelist: ['count'], // Optional
  debounce: 100,        // Optional, default: 100ms
});
```

**Parameters:**
- `store: Store<T>` - The store to persist
- `config: PersistConfig` - Persistence configuration

**Returns:** `Store<T>` - The enhanced store

---

### `PersistConfig` Interface

```typescript
interface PersistConfig {
  key: string;            // Storage key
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
  Store,
  StoreConfig,
  Listener,
  Unsubscribe,
  Selector,
  StateUpdater,
  SetStateAction,
  Action,
  CaseReducer,
  CaseReducers,
  ActionCreator,
  SliceActions,
  SliceReducer,
  Slice,
  SliceConfig,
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
