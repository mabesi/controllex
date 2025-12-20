# Advanced Usage

This guide covers advanced features for larger applications.

---

## Slices

**Slices** are a way to organize related state and logic together.

### Creating a Slice

```typescript
import { createSlice } from 'controllex';

interface UserState {
  name: string;
  email: string;
  isLoggedIn: boolean;
}

const userSlice = createSlice({
  name: 'user',
  initialState: {
    name: '',
    email: '',
    isLoggedIn: false
  } as UserState,
  reducers: {
    login: (state, payload: { name: string; email: string }) => ({
      ...state,
      name: payload.name,
      email: payload.email,
      isLoggedIn: true
    }),
    logout: (state) => ({
      ...state,
      name: '',
      email: '',
      isLoggedIn: false
    }),
    updateEmail: (state, email: string) => ({
      ...state,
      email
    })
  }
});
```

### Using Actions

Slices automatically generate action creators:

```typescript
// Create actions
const loginAction = userSlice.actions.login({ 
  name: 'John', 
  email: 'john@example.com' 
});
// { type: 'user/login', payload: { name: 'John', email: '...' } }

const logoutAction = userSlice.actions.logout();
// { type: 'user/logout' }
```

### Using the Reducer

Apply actions to compute new state:

```typescript
let state = userSlice.getInitialState();

state = userSlice.reducer(state, userSlice.actions.login({
  name: 'John',
  email: 'john@example.com'
}));

console.log(state.isLoggedIn); // true

state = userSlice.reducer(state, userSlice.actions.logout());

console.log(state.isLoggedIn); // false
```

### Integrating with Store

```typescript
import { createStore, createSlice } from 'controllex';

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => ({ ...state, value: state.value + 1 }),
    decrement: (state) => ({ ...state, value: state.value - 1 }),
  }
});

const store = createStore({
  initialState: counterSlice.getInitialState()
});

// Create dispatch helper
const dispatch = (action: { type: string; payload?: unknown }) => {
  const newState = counterSlice.reducer(store.getState(), action);
  store.setState(newState);
};

// Use it
dispatch(counterSlice.actions.increment());
console.log(store.getState().value); // 1
```

---

## Multiple Stores Pattern

For larger apps, you might want multiple domain stores:

```typescript
// stores/user.ts
export const userStore = createStore({
  initialState: { name: '', loggedIn: false }
});

// stores/cart.ts
export const cartStore = createStore({
  initialState: { items: [], total: 0 }
});

// stores/ui.ts
export const uiStore = createStore({
  initialState: { theme: 'light', sidebarOpen: true }
});
```

### Combining Stores

Create a unified interface:

```typescript
// stores/index.ts
import { userStore } from './user';
import { cartStore } from './cart';
import { uiStore } from './ui';

export const stores = {
  user: userStore,
  cart: cartStore,
  ui: uiStore
};

// Get all state
export function getRootState() {
  return {
    user: userStore.getState(),
    cart: cartStore.getState(),
    ui: uiStore.getState()
  };
}
```

---

## Persist Plugin

### Basic Usage

```typescript
import { createStore } from 'controllex';
import { persist } from 'controllex/plugins';

const store = createStore({
  initialState: { count: 0 }
});

const persistedStore = persist(store, {
  key: 'my-app-state'
});
```

### Selective Persistence

Only persist certain keys:

```typescript
const store = createStore({
  initialState: {
    user: null,
    theme: 'light',
    temporaryData: [],
    formDraft: ''
  }
});

// Only persist user and theme, not temporary data
persist(store, {
  key: 'app-state',
  whitelist: ['user', 'theme']
});
```

Or exclude certain keys:

```typescript
persist(store, {
  key: 'app-state',
  blacklist: ['temporaryData', 'formDraft']
});
```

### Custom Storage

Use sessionStorage or custom storage:

```typescript
persist(store, {
  key: 'session-state',
  storage: sessionStorage
});
```

### Clear Persisted Data

```typescript
import { clearPersistedState } from 'controllex/plugins';

// On logout
function logout() {
  userStore.setState({ user: null, loggedIn: false });
  clearPersistedState('user-state');
}
```

---

## Selectors

### Basic Selectors

```typescript
// selectors.ts
import { cartStore } from './stores/cart';

export const selectCartItems = (state: CartState) => state.items;

export const selectCartTotal = (state: CartState) => state.total;

export const selectCartItemCount = (state: CartState) => 
  state.items.reduce((sum, item) => sum + item.quantity, 0);

export const selectIsCartEmpty = (state: CartState) => 
  state.items.length === 0;
```

### Derived/Computed Selectors

```typescript
export const selectCartSummary = (state: CartState) => ({
  itemCount: state.items.length,
  total: state.total,
  isEmpty: state.items.length === 0,
  formattedTotal: `$${state.total.toFixed(2)}`
});
```

### Using with React

```tsx
import { useStore } from 'controllex/react';
import { cartStore } from './stores/cart';
import { selectCartItemCount, selectCartTotal } from './selectors';

function CartBadge() {
  const itemCount = useStore(cartStore, selectCartItemCount);
  return <span className="badge">{itemCount}</span>;
}

function CartTotal() {
  const total = useStore(cartStore, selectCartTotal);
  return <span>${total.toFixed(2)}</span>;
}
```

---

## Patterns

### Action Creators

Encapsulate state updates:

```typescript
// actions/cart.ts
import { cartStore } from '../stores/cart';

export const addToCart = (product: Product, quantity = 1) => {
  cartStore.setState(state => {
    const existing = state.items.find(item => item.id === product.id);
    
    if (existing) {
      return {
        items: state.items.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        ),
        total: state.total + (product.price * quantity)
      };
    }
    
    return {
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

Handle async operations:

```typescript
// actions/user.ts
import { userStore } from '../stores/user';

export const loginUser = async (email: string, password: string) => {
  userStore.setState({ isLoading: true, error: null });
  
  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    
    if (!response.ok) {
      throw new Error('Login failed');
    }
    
    const user = await response.json();
    
    userStore.setState({
      user,
      isLoading: false,
      isLoggedIn: true
    });
    
    return user;
  } catch (error) {
    userStore.setState({
      isLoading: false,
      error: error.message
    });
    throw error;
  }
};
```

### Loading/Error State Pattern

```typescript
interface AsyncState<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
}

const productsStore = createStore<AsyncState<Product[]>>({
  initialState: {
    data: null,
    isLoading: false,
    error: null
  }
});

export const fetchProducts = async () => {
  productsStore.setState({ isLoading: true, error: null });
  
  try {
    const products = await api.getProducts();
    productsStore.setState({ data: products, isLoading: false });
  } catch (error) {
    productsStore.setState({ 
      isLoading: false, 
      error: 'Failed to load products' 
    });
  }
};
```

---

## TypeScript Tips

### Type-Safe Stores

```typescript
interface AppState {
  user: User | null;
  settings: Settings;
  notifications: Notification[];
}

const appStore = createStore<AppState>({
  initialState: {
    user: null,
    settings: defaultSettings,
    notifications: []
  }
});

// TypeScript will enforce the state shape
appStore.setState({ user: { id: '1', name: 'John' } }); // ✓
appStore.setState({ invalid: true }); // ✗ Type error
```

### Type-Safe Selectors

```typescript
import type { Selector } from 'controllex';

const selectUser: Selector<AppState, User | null> = 
  (state) => state.user;

const selectNotificationCount: Selector<AppState, number> = 
  (state) => state.notifications.length;
```

---

## Next Steps

- **[Adapters](./adapters.md)** — Framework integration
- **[API Reference](../API_CONTRACT.md)** — Complete API documentation

---

[← Beginner Guide](./beginner-guide.md) | [Next: Adapters →](./adapters.md)
