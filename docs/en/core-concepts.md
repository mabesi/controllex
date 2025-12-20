# Core Concepts

This guide explains the essential concepts of ControlleX. Understanding these fundamentals is crucial for using the library efficiently.

---

## 🧠 What You'll Learn

Before writing any code, let's understand the three pillars of ControlleX:

| Concept | What it is | Analogy |
|---------|------------|---------|
| **Store** | The container for your data | A filing cabinet |
| **State** | The data itself | The documents inside the cabinet |
| **Subscriptions** | Change notifications | An alarm when someone opens the cabinet |

---

## 📦 The Store

### What is a Store?

The **Store** is the heart of ControlleX. It's an **object that contains all the state** of your application (or part of it).

Think of the Store as a **smart vault**:
- You can **store** things in it
- You can **see** what's stored
- It **notifies** you when something changes

### Creating a Store

```typescript
import { createStore } from 'controllex';

// Create a store for user data
const userStore = createStore({
  initialState: {
    name: '',
    email: '',
    age: 0,
    isLoggedIn: false
  }
});
```

**What's happening here?**

1. We import the `createStore` function from ControlleX
2. We call `createStore()` passing a configuration object
3. The `initialState` defines the initial values of our state
4. The function returns a **store** ready to use

### Why "Store" and not just variables?

You could use simple variables:

```typescript
// ❌ Naive approach
let user = {
  name: '',
  isLoggedIn: false
};

// Problem: how does your UI know when 'user' changes?
user.name = 'Maria'; // The screen doesn't update automatically!
```

The Store solves this problem:

```typescript
// ✅ With ControlleX
const userStore = createStore({
  initialState: { name: '', isLoggedIn: false }
});

// Now you can "listen" to changes
userStore.subscribe(() => {
  console.log('Something changed! Updating screen...');
});

userStore.setState({ name: 'Maria' }); // ✅ Notifies all listeners!
```

---

## 📋 The State

### What is State?

**State** is simply a **plain JavaScript object** that contains your data:

```typescript
// This is a "state" - just data
{
  name: 'John',
  email: 'john@email.com',
  age: 28,
  isLoggedIn: true,
  settings: {
    theme: 'dark',
    language: 'en-US'
  }
}
```

### Reading State

Use `getState()` to **see** the current state:

```typescript
const store = createStore({
  initialState: { counter: 0, name: 'App' }
});

// Read the complete state
const state = store.getState();
console.log(state); // { counter: 0, name: 'App' }

// Read specific values
console.log(store.getState().counter); // 0
console.log(store.getState().name);    // 'App'
```

**Important:**
- `getState()` is **synchronous** — returns immediately
- It always returns the **most recent state**
- The returned state is **read-only** — don't modify it directly!

### Updating State

Use `setState()` to **modify** the state:

```typescript
// Method 1: Pass a partial object
store.setState({ counter: 5 });
// Result: { counter: 5, name: 'App' }

// Method 2: Pass a function (when you need the current value)
store.setState(currentState => ({
  counter: currentState.counter + 1
}));
// Result: { counter: 6, name: 'App' }
```

**Understanding the difference:**

| When to use | Method |
|-------------|--------|
| I know exactly the new value | `setState({ key: value })` |
| I need the current value to calculate | `setState(state => ({ key: state.key + 1 }))` |

### ⚠️ Golden Rule: Immutability

Never modify the state directly. Always create **new objects**:

```typescript
// ❌ WRONG: Direct mutation
store.setState(state => {
  state.list.push('new item');  // DON'T DO THIS!
  return state;
});

// ✅ CORRECT: Create new array
store.setState(state => ({
  list: [...state.list, 'new item']
}));
```

**Why is this important?**

1. **Predictability**: You always know what changed
2. **Performance**: React (and other frameworks) can detect changes easily
3. **Debug**: You can track state history
4. **Undo/Redo**: Possibility to revert to previous states

### Examples of Immutable Updates

#### Arrays

```typescript
const state = { items: ['a', 'b', 'c'] };

// Add item
{ items: [...state.items, 'd'] }

// Remove item
{ items: state.items.filter(i => i !== 'b') }

// Modify item
{ items: state.items.map(i => i === 'b' ? 'B' : i) }
```

#### Objects

```typescript
const state = { 
  user: { name: 'John', age: 25 },
  config: { theme: 'light' }
};

// Update nested property
{ 
  user: { ...state.user, age: 26 }
}

// Update multiple properties
{
  user: { ...state.user, name: 'Maria', age: 30 }
}
```

---

## 🔔 Subscriptions

### What are Subscriptions?

**Subscriptions** are the way to **"listen"** to state changes. When state changes, all listeners are notified.

### Real-World Analogy

Think of a **YouTube channel**:

| YouTube | ControlleX |
|---------|------------|
| You **subscribe** to the channel | You call `subscribe()` |
| When there's a new video, you're **notified** | When state changes, your function is called |
| You can **unsubscribe** | The `subscribe()` function returns a function to cancel |

### Using Subscribe

```typescript
const store = createStore({
  initialState: { counter: 0 }
});

// Subscribe to changes
const unsubscribe = store.subscribe(() => {
  const state = store.getState();
  console.log('Counter is now:', state.counter);
});

// Cause changes (will call the listener)
store.setState({ counter: 1 }); // Log: "Counter is now: 1"
store.setState({ counter: 2 }); // Log: "Counter is now: 2"

// When no longer needed, cancel
unsubscribe();

// This won't log anymore (already cancelled)
store.setState({ counter: 3 });
```

### Why do we need to cancel?

Canceling subscriptions is crucial to avoid **memory leaks**:

```typescript
// In a React component, for example:
function MyComponent() {
  useEffect(() => {
    // When mounting the component, subscribe
    const unsubscribe = store.subscribe(() => {
      // Update something...
    });

    // When unmounting, cancel the subscription!
    return () => {
      unsubscribe(); // Important to avoid leaks
    };
  }, []);
}
```

### Multiple Subscriptions

You can have as many subscriptions as you want:

```typescript
// Header will react to changes
const unsub1 = store.subscribe(() => {
  updateHeader(store.getState());
});

// Sidebar too
const unsub2 = store.subscribe(() => {
  updateSidebar(store.getState());
});

// Logger for debug
const unsub3 = store.subscribe(() => {
  console.log('[DEBUG]', store.getState());
});

// When state changes, ALL are notified
store.setState({ ... }); // Calls all 3 listeners
```

---

## 🎯 Selectors

### What are Selectors?

**Selectors** are functions that **extract** specific parts of state:

```typescript
// Full state
const state = {
  user: { name: 'Maria', age: 30 },
  cart: { items: [...], total: 150.00 },
  ui: { theme: 'dark', menuOpen: true }
};

// Selectors: functions that grab specific parts
const selectUser = (state) => state.user;
const selectName = (state) => state.user.name;
const selectTheme = (state) => state.ui.theme;
const selectCartTotal = (state) => state.cart.total;

// Usage
const name = selectName(store.getState()); // 'Maria'
```

### Why use Selectors?

#### 1. Encapsulation

If the state structure changes, you only need to update the selector:

```typescript
// Before
const selectName = (state) => state.user.name;

// After (structure changed)
const selectName = (state) => state.auth.user.profile.name;

// Components using selectName() DON'T need to change!
```

#### 2. Derived Data

Calculate values based on state:

```typescript
// Count unread notifications
const selectUnread = (state) => 
  state.notifications.filter(n => !n.read).length;

// Check if cart is empty
const selectIsCartEmpty = (state) => 
  state.cart.items.length === 0;

// Format currency value
const selectFormattedTotal = (state) => 
  `$${state.cart.total.toFixed(2)}`;
```

#### 3. Performance (with React)

The React adapter uses selectors to **avoid unnecessary re-renders**:

```tsx
// ❌ Re-renders when ANYTHING changes
function Component() {
  const state = useStore(store);
  return <div>{state.counter}</div>;
}

// ✅ Only re-renders when 'counter' changes
function Component() {
  const counter = useStore(store, state => state.counter);
  return <div>{counter}</div>;
}
```

---

## 🔄 Data Flow

ControlleX follows a **unidirectional** and predictable data flow:

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│  ┌─────────┐    setState()    ┌─────────┐              │
│  │ ACTION  │ ───────────────► │  STORE  │              │
│  │ (event) │                  │  (data) │              │
│  └─────────┘                  └────┬────┘              │
│       ▲                            │                   │
│       │                            │ subscribe()       │
│       │                            │ notifies          │
│       │                            ▼                   │
│       │                      ┌─────────┐              │
│       │                      │  VIEW   │              │
│       │                      │ (React) │              │
│       └──────────────────────┴─────────┘              │
│            User clicks                                 │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Step by Step

1. **User** clicks a button (or other action)
2. **View** calls `setState()` to update data
3. **Store** updates the state internally
4. **Store** notifies all subscribers
5. **View** receives notification and re-renders
6. **User** sees the updated interface

### Complete Example

```typescript
// 1. Create the store
const store = createStore({
  initialState: { likes: 0 }
});

// 2. Function to render
function render() {
  document.getElementById('likes').textContent = 
    `❤️ ${store.getState().likes} likes`;
}

// 3. Subscribe for updates
store.subscribe(render);

// 4. Render initial state
render();

// 5. Connect user event
document.getElementById('btn-like').onclick = () => {
  // User clicked → update state
  store.setState(s => ({ likes: s.likes + 1 }));
  // subscribe() will call render() automatically!
};
```

---

## 📐 Best Practices

### 1. Keep State Flat

```typescript
// ✅ GOOD: Flat structure
{
  users: { '1': { name: 'Ana' }, '2': { name: 'Bob' } },
  posts: { '1': { title: 'Hello', authorId: '1' } },
  currentUserId: '1'
}

// ❌ AVOID: Deep nesting
{
  currentUser: {
    profile: {
      settings: {
        appearance: {
          theme: { color: 'blue' }
        }
      }
    }
  }
}
```

### 2. One Store per Domain

```typescript
// ✅ GOOD: Separate by domain
const userStore = createStore({ ... });   // User data
const cartStore = createStore({ ... });   // Cart data
const uiStore = createStore({ ... });     // UI state

// ❌ AVOID: Too many micro-stores
const nameStore = createStore({ ... });
const emailStore = createStore({ ... });
const ageStore = createStore({ ... });
// Confusing and hard to maintain
```

### 3. Normalize Related Data

```typescript
// ✅ GOOD: Normalized (like a database)
{
  users: {
    '1': { id: '1', name: 'Alice' },
    '2': { id: '2', name: 'Bob' }
  },
  posts: {
    '1': { id: '1', title: 'Post', authorId: '1' }
  }
}

// ❌ AVOID: Duplicated data
{
  posts: [
    { title: 'Post 1', author: { id: '1', name: 'Alice' } },
    { title: 'Post 2', author: { id: '1', name: 'Alice' } } // duplicated!
  ]
}
```

---

## 📖 Summary

| Concept | What it is | Method |
|---------|------------|--------|
| **Store** | Central data container | `createStore()` |
| **State** | The data itself (JS object) | `getState()` |
| **Update** | Modify the state | `setState()` |
| **Subscription** | Listen to changes | `subscribe()` |
| **Selector** | Extract part of state | Pure function |

---

## 🚀 Next Steps

Now that you understand the concepts, let's put them into practice!

- **[Beginner Guide](./beginner-guide.md)** — Practical step-by-step tutorial
- **[Advanced Usage](./advanced-usage.md)** — Slices, plugins, and patterns

---

<p align="center">
  <a href="./introduction.md">← Introduction</a> | <a href="./beginner-guide.md">Next: Beginner Guide →</a>
</p>
