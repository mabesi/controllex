# Core Concepts

This guide explains the fundamental concepts of ControlleX.

---

## The Store

The **store** is the heart of ControlleX. It holds your application state and provides methods to read, update, and subscribe to changes.

### Creating a Store

```typescript
import { createStore } from 'controllex';

const store = createStore({
  initialState: {
    user: null,
    theme: 'light',
    notifications: []
  }
});
```

### Store Methods

Every store has three methods:

#### `getState()`

Returns the current state:

```typescript
const state = store.getState();
console.log(state.theme); // 'light'
```

This is **synchronous** and always returns the latest state.

#### `setState()`

Updates the state:

```typescript
// Option 1: Partial object
store.setState({ theme: 'dark' });

// Option 2: Updater function (when you need current state)
store.setState(state => ({
  notifications: [...state.notifications, newNotification]
}));
```

**Important:** Updates are **merged** with current state, not replaced.

#### `subscribe()`

Listen for state changes:

```typescript
const unsubscribe = store.subscribe(() => {
  console.log('State changed:', store.getState());
});

// Later: stop listening
unsubscribe();
```

---

## State

**State** is just a plain JavaScript object:

```typescript
interface AppState {
  user: User | null;
  theme: 'light' | 'dark';
  notifications: Notification[];
}
```

### State is Immutable (Conceptually)

While JavaScript doesn't enforce immutability, ControlleX expects immutable updates:

```typescript
// ✅ GOOD: Create new objects
store.setState(state => ({
  notifications: [...state.notifications, newNotification]
}));

// ❌ BAD: Don't mutate directly
store.setState(state => {
  state.notifications.push(newNotification); // Don't do this!
  return state;
});
```

### Why Immutability?

1. **Predictable changes** — Old state is preserved
2. **Easy comparison** — Detect changes by reference
3. **Debug-friendly** — Track state history
4. **Better performance** — Frameworks can optimize re-renders

---

## Subscriptions

Subscriptions let you react to state changes.

### Basic Subscription

```typescript
const unsubscribe = store.subscribe(() => {
  // This runs after every setState call
  const state = store.getState();
  updateUI(state);
});
```

### Subscription Lifecycle

1. Call `subscribe(listener)` to start listening
2. Listener is called on every `setState`
3. Call the returned function to unsubscribe

### Multiple Subscriptions

You can have many subscribers:

```typescript
const unsub1 = store.subscribe(updateHeader);
const unsub2 = store.subscribe(updateSidebar);
const unsub3 = store.subscribe(logChanges);

// Each will be called on state changes
```

---

## Selectors

**Selectors** extract specific parts of state:

```typescript
// Full state
const state = store.getState();

// Selector pattern
const getUser = (state) => state.user;
const getTheme = (state) => state.theme;
const getUnreadCount = (state) => 
  state.notifications.filter(n => !n.read).length;

// Usage
const user = getUser(store.getState());
const unread = getUnreadCount(store.getState());
```

### Why Selectors?

1. **Encapsulation** — State shape can change without breaking consumers
2. **Derived data** — Compute values from state
3. **Performance** — React adapter uses them to optimize re-renders

---

## Data Flow

ControlleX follows a simple, predictable data flow:

```
┌─────────────────────────────────────────────┐
│                   STORE                     │
│  ┌─────────────────────────────────────┐    │
│  │             STATE                    │   │
│  │  { user, theme, notifications }      │   │
│  └─────────────────────────────────────┘    │
└─────────────────────────────────────────────┘
         ▲                    │
         │                    │ getState()
         │                    ▼
    setState()           ┌─────────┐
         │               │  VIEW   │
         │               └─────────┘
         │                    │
         │              User Action
         └────────────────────┘
```

1. **View** reads state via `getState()`
2. **User** interacts with the view
3. **View** calls `setState()` to update
4. **Store** notifies subscribers
5. **View** re-renders with new state

---

## Best Practices

### Keep State Flat

```typescript
// ✅ GOOD: Flat structure
{
  users: { '1': { name: 'Alice' }, '2': { name: 'Bob' } },
  posts: { '1': { title: 'Hello', authorId: '1' } },
  currentUserId: '1'
}

// ❌ AVOID: Deeply nested
{
  currentUser: {
    profile: {
      settings: {
        theme: {
          color: 'blue'
        }
      }
    }
  }
}
```

### Single Source of Truth

Keep one store per domain:

```typescript
// ✅ GOOD: Domain stores
const userStore = createStore({ initialState: userInitialState });
const uiStore = createStore({ initialState: uiInitialState });

// ❌ AVOID: Too many micro-stores
const themeStore = createStore({ ... });
const sidebarStore = createStore({ ... });
const headerStore = createStore({ ... });
// ... gets messy
```

### Normalize Related Data

```typescript
// ✅ GOOD: Normalized
{
  users: {
    '1': { id: '1', name: 'Alice' },
    '2': { id: '2', name: 'Bob' }
  },
  posts: {
    '1': { id: '1', title: 'Hello', authorId: '1' }
  }
}

// ❌ AVOID: Duplicated data
{
  posts: [
    { title: 'Hello', author: { id: '1', name: 'Alice' } },
    { title: 'World', author: { id: '1', name: 'Alice' } } // duplicate!
  ]
}
```

---

## Next Steps

- **[Beginner Guide](./beginner-guide.md)** — Hands-on tutorial
- **[Advanced Usage](./advanced-usage.md)** — Slices, plugins, patterns

---

[← Introduction](./introduction.md) | [Next: Beginner Guide →](./beginner-guide.md)
