# Advanced Usage

This guide covers advanced features for larger and more complex applications.

---

## 🎯 What You'll Learn

| Topic | Description |
|-------|-------------|
| **Slices** | Organize state into modules |
| **Multiple Stores** | Separate data domains |
| **Advanced Persistence** | Options and configurations |
| **Selectors** | Create and use efficient selectors |
| **Patterns** | Async actions, loading states |
| **TypeScript** | Advanced typing |

---

## 🧩 Slices: Organizing Your State

### What are Slices?

**Slices** are a way to organize **related state** and **its logic** in one place. It's especially useful when your application grows.

### The Problem

Imagine an e-commerce application. Without organization:

```typescript
// ❌ Everything mixed together
const store = createStore({
  initialState: {
    // User data
    userName: '',
    userEmail: '',
    userLoggedIn: false,
    
    // Cart data
    cartItems: [],
    cartTotal: 0,
    
    // Notification data
    notifications: [],
    unreadCount: 0,
    
    // UI data
    theme: 'light',
    sidebarOpen: false,
    
    // ... more stuff
  }
});
```

The file becomes huge and hard to maintain!

### The Solution: Slices

```typescript
import { createSlice } from 'controllex';

// 📦 User Slice
const userSlice = createSlice({
  name: 'user',
  initialState: {
    name: '',
    email: '',
    loggedIn: false
  },
  reducers: {
    login: (state, payload: { name: string; email: string }) => ({
      ...state,
      name: payload.name,
      email: payload.email,
      loggedIn: true
    }),
    logout: (state) => ({
      ...state,
      name: '',
      email: '',
      loggedIn: false
    })
  }
});

// 🛒 Cart Slice
const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [] as CartItem[],
    total: 0
  },
  reducers: {
    addItem: (state, item: CartItem) => ({
      ...state,
      items: [...state.items, item],
      total: state.total + item.price
    }),
    removeItem: (state, itemId: string) => {
      const item = state.items.find(i => i.id === itemId);
      return {
        ...state,
        items: state.items.filter(i => i.id !== itemId),
        total: state.total - (item?.price ?? 0)
      };
    },
    clear: () => ({
      items: [],
      total: 0
    })
  }
});
```

### Anatomy of a Slice

```typescript
const mySlice = createSlice({
  //
  // 1. NAME: Unique identifier for the slice
  //    Used to generate action types: "user/login", "cart/addItem"
  //
  name: 'mySlice',
  
  //
  // 2. INITIAL STATE: Default values
  //
  initialState: {
    value: 0,
    list: []
  },
  
  //
  // 3. REDUCERS: Functions that transform state
  //    Each reducer receives current state and an optional payload
  //    Must return a NEW object (immutability)
  //
  reducers: {
    // Reducer without payload
    increment: (state) => ({
      ...state,
      value: state.value + 1
    }),
    
    // Reducer with payload
    addItem: (state, item: string) => ({
      ...state,
      list: [...state.list, item]
    }),
    
    // Reducer with complex payload
    update: (state, payload: { value: number; item: string }) => ({
      ...state,
      value: payload.value,
      list: [...state.list, payload.item]
    })
  }
});
```

### Using Slices

#### 1. Accessing Generated Actions

Each reducer automatically generates an **action creator**:

```typescript
// Actions are generated automatically!
const loginAction = userSlice.actions.login({ 
  name: 'Maria', 
  email: 'maria@email.com' 
});

console.log(loginAction);
// {
//   type: 'user/login',
//   payload: { name: 'Maria', email: 'maria@email.com' }
// }

const logoutAction = userSlice.actions.logout();
// { type: 'user/logout' }
```

#### 2. Using the Reducer

The reducer transforms state + action into new state:

```typescript
// Initial state
let state = userSlice.getInitialState();
console.log(state);
// { name: '', email: '', loggedIn: false }

// Apply login action
state = userSlice.reducer(state, userSlice.actions.login({
  name: 'Maria',
  email: 'maria@email.com'
}));

console.log(state);
// { name: 'Maria', email: 'maria@email.com', loggedIn: true }

// Apply logout action
state = userSlice.reducer(state, userSlice.actions.logout());

console.log(state);
// { name: '', email: '', loggedIn: false }
```

#### 3. Integrating with Store

```typescript
import { createStore, createSlice } from 'controllex';

// Create slice
const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => ({ ...state, value: state.value + 1 }),
    decrement: (state) => ({ ...state, value: state.value - 1 }),
    incrementBy: (state, amount: number) => ({ 
      ...state, 
      value: state.value + amount 
    })
  }
});

// Create store with slice's initial state
const store = createStore({
  initialState: counterSlice.getInitialState()
});

// Helper function for "dispatch"
const dispatch = (action: { type: string; payload?: unknown }) => {
  const newState = counterSlice.reducer(store.getState(), action);
  store.setState(newState);
};

// Use it!
dispatch(counterSlice.actions.increment());
console.log(store.getState().value); // 1

dispatch(counterSlice.actions.incrementBy(10));
console.log(store.getState().value); // 11
```

### Benefits of Slices

| Benefit | Description |
|---------|-------------|
| **Organization** | Related code stays together |
| **Encapsulation** | Reducers don't know about the store |
| **Reusability** | Can use the same slice in different stores |
| **Testability** | Reducers are pure functions, easy to test |
| **Type Safety** | TypeScript infers types automatically |

---

## 🗄️ Multiple Stores

### When to Use Multiple Stores?

For larger applications, separating stores by **domain** improves organization:

```typescript
// stores/user.ts
export const userStore = createStore({
  initialState: { 
    name: '', 
    email: '', 
    loggedIn: false 
  }
});

// stores/cart.ts
export const cartStore = createStore({
  initialState: { 
    items: [] as CartItem[], 
    total: 0 
  }
});

// stores/ui.ts
export const uiStore = createStore({
  initialState: { 
    theme: 'light' as 'light' | 'dark',
    sidebarOpen: true,
    modals: [] as string[]
  }
});

// stores/notifications.ts
export const notificationsStore = createStore({
  initialState: {
    items: [] as Notification[],
    unreadCount: 0
  }
});
```

### Creating a Unified Index

```typescript
// stores/index.ts
import { userStore } from './user';
import { cartStore } from './cart';
import { uiStore } from './ui';
import { notificationsStore } from './notifications';

// Export all stores
export const stores = {
  user: userStore,
  cart: cartStore,
  ui: uiStore,
  notifications: notificationsStore
};

// Function to get all state (useful for debugging)
export function getRootState() {
  return {
    user: userStore.getState(),
    cart: cartStore.getState(),
    ui: uiStore.getState(),
    notifications: notificationsStore.getState()
  };
}

// Export individual stores for direct use
export { userStore, cartStore, uiStore, notificationsStore };
```

### Using in React

```tsx
import { useStore } from 'controllex/react';
import { userStore, cartStore, uiStore } from './stores';

function Header() {
  // Each component subscribes only to the stores it needs
  const userName = useStore(userStore, s => s.name);
  const cartItemCount = useStore(cartStore, s => s.items.length);
  const theme = useStore(uiStore, s => s.theme);

  return (
    <header className={`header--${theme}`}>
      <span>Hello, {userName || 'Guest'}</span>
      <span>🛒 {cartItemCount} items</span>
    </header>
  );
}
```

---

## 💾 Advanced Persistence

### Persist Plugin Options

```typescript
import { persist } from 'controllex/plugins';

const persistedStore = persist(store, {
  // Unique key in storage (required)
  key: 'my-app',
  
  // Which properties to save (optional)
  whitelist: ['user', 'settings'],
  
  // Which properties to IGNORE (optional)
  blacklist: ['temporaryData'],
  
  // Which storage to use (optional, default: localStorage)
  storage: localStorage // or sessionStorage
});
```

### Whitelist vs Blacklist

```typescript
const state = {
  user: { ... },        // Important, should persist
  settings: { ... },    // Preferences, should persist
  cart: { ... },        // Can persist
  formData: { ... },    // Temporary, DON'T persist
  searchResults: []     // Cache, DON'T persist
};

// Whitelist approach: Specify WHAT to save
persist(store, {
  key: 'app',
  whitelist: ['user', 'settings', 'cart']
});

// Blacklist approach: Specify WHAT to IGNORE
persist(store, {
  key: 'app',
  blacklist: ['formData', 'searchResults']
});
```

### When to Use Each Storage

| Storage | Behavior | When to use |
|---------|----------|-------------|
| `localStorage` | Persists indefinitely | User preferences, themes, important data |
| `sessionStorage` | Clears when tab closes | Form data, temporary session state |

```typescript
// Data that should always persist
persist(userStore, {
  key: 'user-data',
  storage: localStorage
});

// Data only for this session
persist(formStore, {
  key: 'form-draft',
  storage: sessionStorage
});
```

### Clearing Persisted Data

```typescript
import { clearPersistedState } from 'controllex/plugins';

// On logout, clear user data
function logout() {
  // Reset state
  userStore.setState({ name: '', email: '', loggedIn: false });
  
  // Clear from localStorage
  clearPersistedState('user-data');
}

// Clear all application data
function clearAllData() {
  clearPersistedState('user-data');
  clearPersistedState('cart-data');
  clearPersistedState('settings');
}
```

---

## 🎯 Advanced Selectors

### What are Selectors?

**Selectors** are functions that:
1. Receive the state
2. Return a part or derivation of it

### Basic Selectors

```typescript
// selectors/cart.ts
import type { CartState } from './types';

// Simple selectors
export const selectItems = (state: CartState) => state.items;
export const selectTotal = (state: CartState) => state.total;

// Derived selectors
export const selectItemCount = (state: CartState) => 
  state.items.reduce((sum, item) => sum + item.quantity, 0);

export const selectIsEmpty = (state: CartState) => 
  state.items.length === 0;

export const selectFormattedTotal = (state: CartState) => 
  `$${state.total.toFixed(2)}`;
```

### Composite Selectors

```typescript
// Selector that returns an object with multiple values
export const selectCartSummary = (state: CartState) => ({
  itemCount: state.items.length,
  totalQuantity: state.items.reduce((sum, i) => sum + i.quantity, 0),
  total: state.total,
  formattedTotal: `$${state.total.toFixed(2)}`,
  isEmpty: state.items.length === 0
});

// Usage
const summary = selectCartSummary(cartStore.getState());
console.log(summary.formattedTotal); // "$150.00"
```

### Selectors with Parameters

```typescript
// Selector that receives external parameters
export const selectItemById = (id: string) => (state: CartState) =>
  state.items.find(item => item.id === id);

export const selectItemsByCategory = (category: string) => (state: CartState) =>
  state.items.filter(item => item.category === category);

// Usage
const item = selectItemById('abc123')(cartStore.getState());
const electronics = selectItemsByCategory('electronics')(cartStore.getState());
```

### Using Selectors with React

```tsx
import { useStore } from 'controllex/react';
import { cartStore } from './stores/cart';
import { 
  selectItemCount, 
  selectFormattedTotal,
  selectItemsByCategory 
} from './selectors/cart';

function CartBadge() {
  // Simple selector
  const itemCount = useStore(cartStore, selectItemCount);
  return <span className="badge">{itemCount}</span>;
}

function CartTotal() {
  // Formatting selector
  const total = useStore(cartStore, selectFormattedTotal);
  return <span>{total}</span>;
}

function ElectronicsSection() {
  // Selector with parameter - watch out for performance!
  const selector = useMemo(
    () => selectItemsByCategory('electronics'),
    []
  );
  const items = useStore(cartStore, selector);
  
  return (
    <ul>
      {items.map(item => <li key={item.id}>{item.name}</li>)}
    </ul>
  );
}
```

---

## 🔄 Common Patterns

### Action Creators

Encapsulate state updates in functions:

```typescript
// actions/cart.ts
import { cartStore } from '../stores/cart';

export const addToCart = (product: Product, quantity = 1) => {
  cartStore.setState(state => {
    const existingIndex = state.items.findIndex(i => i.id === product.id);
    
    if (existingIndex >= 0) {
      // Product already exists, update quantity
      const updatedItems = [...state.items];
      updatedItems[existingIndex] = {
        ...updatedItems[existingIndex],
        quantity: updatedItems[existingIndex].quantity + quantity
      };
      
      return {
        ...state,
        items: updatedItems,
        total: state.total + (product.price * quantity)
      };
    }
    
    // New product
    return {
      ...state,
      items: [...state.items, { ...product, quantity }],
      total: state.total + (product.price * quantity)
    };
  });
};

export const removeFromCart = (productId: string) => {
  cartStore.setState(state => {
    const item = state.items.find(i => i.id === productId);
    if (!item) return state;
    
    return {
      ...state,
      items: state.items.filter(i => i.id !== productId),
      total: state.total - (item.price * item.quantity)
    };
  });
};

export const clearCart = () => {
  cartStore.setState({ items: [], total: 0 });
};
```

### Async Actions

For operations involving APIs:

```typescript
// actions/user.ts
import { userStore } from '../stores/user';

interface LoginCredentials {
  email: string;
  password: string;
}

export const loginUser = async (credentials: LoginCredentials) => {
  // 1. Indicate loading
  userStore.setState({ 
    isLoading: true, 
    error: null 
  });
  
  try {
    // 2. Make the request
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    
    if (!response.ok) {
      throw new Error('Invalid credentials');
    }
    
    const user = await response.json();
    
    // 3. Success! Update state
    userStore.setState({
      user,
      isLoading: false,
      isLoggedIn: true,
      error: null
    });
    
    return user;
    
  } catch (error) {
    // 4. Error! Update state with error
    userStore.setState({
      isLoading: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    });
    
    throw error;
  }
};

export const logoutUser = async () => {
  try {
    await fetch('/api/logout', { method: 'POST' });
  } finally {
    userStore.setState({
      user: null,
      isLoggedIn: false
    });
    clearPersistedState('user-data');
  }
};
```

### Loading/Error State Pattern

A common pattern for handling async data:

```typescript
// Generic type for async state
interface AsyncState<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
  lastUpdated: string | null;
}

// Store with async state
const productsStore = createStore<AsyncState<Product[]>>({
  initialState: {
    data: null,
    isLoading: false,
    error: null,
    lastUpdated: null
  }
});

// Action to fetch data
export const fetchProducts = async () => {
  productsStore.setState({ 
    isLoading: true, 
    error: null 
  });
  
  try {
    const response = await fetch('/api/products');
    const products = await response.json();
    
    productsStore.setState({ 
      data: products, 
      isLoading: false,
      lastUpdated: new Date().toISOString()
    });
    
  } catch (error) {
    productsStore.setState({ 
      isLoading: false, 
      error: 'Failed to load products' 
    });
  }
};

// Usage in React
function ProductList() {
  const { data, isLoading, error } = useStore(productsStore);
  
  useEffect(() => {
    fetchProducts();
  }, []);
  
  if (isLoading) return <Spinner />;
  if (error) return <Error message={error} />;
  if (!data) return <Empty />;
  
  return (
    <ul>
      {data.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </ul>
  );
}
```

---

## 📘 Advanced TypeScript

### Store Typing

```typescript
// types.ts
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface AppState {
  user: User | null;
  settings: {
    theme: 'light' | 'dark';
    language: 'pt-BR' | 'en-US';
    notifications: boolean;
  };
  ui: {
    sidebarOpen: boolean;
    modals: string[];
  };
}

// store.ts
import { createStore } from 'controllex';
import type { AppState } from './types';

export const appStore = createStore<AppState>({
  initialState: {
    user: null,
    settings: {
      theme: 'light',
      language: 'en-US',
      notifications: true
    },
    ui: {
      sidebarOpen: true,
      modals: []
    }
  }
});

// TypeScript ensures correct typing!
appStore.setState({ user: { id: '1', name: 'John', email: 'j@e.com' } }); // ✓
appStore.setState({ user: { id: '1' } }); // ✗ Missing properties
appStore.setState({ invalid: true }); // ✗ Property doesn't exist
```

### Selector Typing

```typescript
import type { Selector } from 'controllex';
import type { AppState, User } from './types';

// Typed selector
const selectUser: Selector<AppState, User | null> = 
  (state) => state.user;

const selectTheme: Selector<AppState, 'light' | 'dark'> = 
  (state) => state.settings.theme;

const selectIsLoggedIn: Selector<AppState, boolean> = 
  (state) => state.user !== null;

// Selector with derived value
const selectUserDisplayName: Selector<AppState, string> = 
  (state) => state.user?.name ?? 'Guest';
```

### Typed Hooks

```typescript
import { createStoreHook } from 'controllex/react';
import { appStore } from './store';

// Creates an already-typed hook for the store
export const useAppStore = createStoreHook(appStore);

// Usage - TypeScript knows exactly what to expect
function Profile() {
  // TypeScript knows 'user' is User | null
  const user = useAppStore(s => s.user);
  
  // TypeScript knows 'theme' is 'light' | 'dark'
  const theme = useAppStore(s => s.settings.theme);
  
  return (
    <div className={`profile--${theme}`}>
      {user ? <span>{user.name}</span> : <span>Not logged in</span>}
    </div>
  );
}
```

---

## 📋 Summary

| Concept | When to use |
|---------|-------------|
| **Slices** | Organize state into related modules |
| **Multiple Stores** | Separate data domains |
| **Persistence** | Save data between sessions |
| **Selectors** | Extract and derive data from state |
| **Action Creators** | Encapsulate update logic |
| **Async Actions** | Handle APIs and async operations |

---

## 🚀 Next Steps

- **[Adapters](./adapters.md)** — How to use with React, Vue, and Angular
- **[API Reference](../../API_CONTRACT.md)** — Complete API documentation

---

<p align="center">
  <a href="./beginner-guide.md">← Beginner Guide</a> | <a href="./adapters.md">Next: Adapters →</a>
</p>
