# Framework Adapters

ControlleX provides adapters for popular frameworks. This guide covers how to use them.

---

## React Adapter

The React adapter provides hooks for seamless integration with React components.

### Installation

The React adapter is included in the main package:

```bash
npm install controllex
```

### `useStore` Hook

Subscribe to store state in components:

```tsx
import { useStore } from 'controllex/react';
import { counterStore } from './store';

function Counter() {
  // Subscribe to entire state
  const state = useStore(counterStore);
  
  return <div>Count: {state.count}</div>;
}
```

#### With Selector

Use selectors to subscribe to specific parts of state:

```tsx
function Counter() {
  // Only re-renders when count changes
  const count = useStore(counterStore, state => state.count);
  
  return <div>Count: {count}</div>;
}
```

#### Derived Values

Compute values from state:

```tsx
function CartTotal() {
  const total = useStore(cartStore, state => 
    state.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  );
  
  return <div>Total: ${total.toFixed(2)}</div>;
}
```

### `createStoreHook`

Create a typed hook bound to a specific store:

```tsx
import { createStoreHook } from 'controllex/react';
import { userStore } from './stores/user';

// Create typed hook
export const useUserStore = createStoreHook(userStore);

// Use in components without passing store
function UserProfile() {
  const name = useUserStore(state => state.name);
  const email = useUserStore(state => state.email);
  
  return (
    <div>
      <h2>{name}</h2>
      <p>{email}</p>
    </div>
  );
}
```

### `useStoreDispatch`

Get the setState function for dispatching updates:

```tsx
import { useStoreDispatch } from 'controllex/react';

function CounterButtons() {
  const dispatch = useStoreDispatch(counterStore);
  
  return (
    <div>
      <button onClick={() => dispatch(s => ({ count: s.count - 1 }))}>
        -
      </button>
      <button onClick={() => dispatch(s => ({ count: s.count + 1 }))}>
        +
      </button>
    </div>
  );
}
```

### Performance Optimization

#### Use Specific Selectors

```tsx
// ✅ GOOD: Only re-renders when count changes
function Count() {
  const count = useStore(store, s => s.count);
  return <span>{count}</span>;
}

// ❌ BAD: Re-renders on ANY state change
function Count() {
  const state = useStore(store);
  return <span>{state.count}</span>;
}
```

#### Memoize Selectors for Objects/Arrays

```tsx
import { useMemo } from 'react';

function UserList() {
  // Create stable selector reference
  const selectActiveUsers = useMemo(
    () => (state: AppState) => state.users.filter(u => u.active),
    []
  );
  
  const activeUsers = useStore(userStore, selectActiveUsers);
  
  return (
    <ul>
      {activeUsers.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

### Complete React Example

```tsx
// store.ts
import { createStore } from 'controllex';
import { persist } from 'controllex/plugins';

interface TodoState {
  todos: Todo[];
  filter: 'all' | 'active' | 'completed';
}

const store = createStore<TodoState>({
  initialState: {
    todos: [],
    filter: 'all'
  }
});

export const todoStore = persist(store, { key: 'todos' });

// actions.ts
import { todoStore } from './store';

export const addTodo = (text: string) => {
  todoStore.setState(state => ({
    todos: [...state.todos, { id: Date.now(), text, completed: false }]
  }));
};

export const toggleTodo = (id: number) => {
  todoStore.setState(state => ({
    todos: state.todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    )
  }));
};

export const setFilter = (filter: 'all' | 'active' | 'completed') => {
  todoStore.setState({ filter });
};

// selectors.ts
export const selectFilteredTodos = (state: TodoState) => {
  switch (state.filter) {
    case 'active':
      return state.todos.filter(t => !t.completed);
    case 'completed':
      return state.todos.filter(t => t.completed);
    default:
      return state.todos;
  }
};

// TodoApp.tsx
import { useStore, createStoreHook } from 'controllex/react';
import { todoStore } from './store';
import { addTodo, toggleTodo, setFilter } from './actions';
import { selectFilteredTodos } from './selectors';

const useTodoStore = createStoreHook(todoStore);

function TodoApp() {
  const todos = useTodoStore(selectFilteredTodos);
  const filter = useTodoStore(s => s.filter);
  
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const input = e.currentTarget.elements.namedItem('todo') as HTMLInputElement;
    if (input.value.trim()) {
      addTodo(input.value.trim());
      input.value = '';
    }
  };
  
  return (
    <div>
      <h1>Todo App</h1>
      
      <form onSubmit={handleSubmit}>
        <input name="todo" placeholder="Add todo..." />
        <button type="submit">Add</button>
      </form>
      
      <div>
        <button 
          onClick={() => setFilter('all')}
          style={{ fontWeight: filter === 'all' ? 'bold' : 'normal' }}
        >
          All
        </button>
        <button 
          onClick={() => setFilter('active')}
          style={{ fontWeight: filter === 'active' ? 'bold' : 'normal' }}
        >
          Active
        </button>
        <button 
          onClick={() => setFilter('completed')}
          style={{ fontWeight: filter === 'completed' ? 'bold' : 'normal' }}
        >
          Completed
        </button>
      </div>
      
      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            <span style={{ 
              textDecoration: todo.completed ? 'line-through' : 'none' 
            }}>
              {todo.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;
```

---

## Vue Adapter (Coming Soon)

The Vue adapter is planned for version 0.1.0.

### Planned API

```vue
<script setup>
import { useStore } from 'controllex/vue';
import { counterStore } from './store';

const count = useStore(counterStore, state => state.count);
</script>

<template>
  <div>Count: {{ count }}</div>
</template>
```

### Manual Integration (Current)

You can use ControlleX with Vue today using manual subscription:

```vue
<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { counterStore } from './store';

const count = ref(counterStore.getState().count);

let unsubscribe;

onMounted(() => {
  unsubscribe = counterStore.subscribe(() => {
    count.value = counterStore.getState().count;
  });
});

onUnmounted(() => {
  unsubscribe?.();
});
</script>

<template>
  <div>Count: {{ count }}</div>
</template>
```

---

## Angular Adapter (Coming Soon)

The Angular adapter is planned for version 0.2.0.

### Manual Integration (Current)

```typescript
import { Component, OnInit, OnDestroy } from '@angular/core';
import { counterStore } from './store';

@Component({
  selector: 'app-counter',
  template: `<div>Count: {{ count }}</div>`
})
export class CounterComponent implements OnInit, OnDestroy {
  count = 0;
  private unsubscribe?: () => void;

  ngOnInit() {
    this.count = counterStore.getState().count;
    this.unsubscribe = counterStore.subscribe(() => {
      this.count = counterStore.getState().count;
    });
  }

  ngOnDestroy() {
    this.unsubscribe?.();
  }
}
```

---

## Vanilla JavaScript

ControlleX works great without any framework:

```html
<!DOCTYPE html>
<html>
<head>
  <title>Counter</title>
</head>
<body>
  <div id="count">0</div>
  <button id="decrement">-</button>
  <button id="increment">+</button>

  <script type="module">
    import { createStore } from 'controllex';

    const store = createStore({
      initialState: { count: 0 }
    });

    const countEl = document.getElementById('count');
    
    // Subscribe to updates
    store.subscribe(() => {
      countEl.textContent = store.getState().count;
    });

    // Event handlers
    document.getElementById('increment').onclick = () => {
      store.setState(s => ({ count: s.count + 1 }));
    };

    document.getElementById('decrement').onclick = () => {
      store.setState(s => ({ count: s.count - 1 }));
    };
  </script>
</body>
</html>
```

---

## Creating Custom Adapters

For other frameworks, create your own adapter:

```typescript
import type { Store, Selector } from 'controllex';

/**
 * Create a framework-specific hook/composable/service
 * by wrapping the store subscription.
 */
export function createAdapter<T extends object>(store: Store<T>) {
  return {
    /**
     * Returns current state
     */
    getState: store.getState,

    /**
     * Updates state
     */
    setState: store.setState,

    /**
     * Subscribe with automatic cleanup
     * @param callback - Called with new state
     * @param selector - Optional state selector
     * @returns Cleanup function
     */
    watch<R>(
      callback: (value: R) => void,
      selector?: Selector<T, R>
    ): () => void {
      // Initial call
      const getValue = () => selector 
        ? selector(store.getState()) 
        : store.getState() as unknown as R;
      
      callback(getValue());

      // Subscribe
      return store.subscribe(() => {
        callback(getValue());
      });
    }
  };
}
```

---

[← Advanced Usage](./advanced-usage.md) | [Back to Index →](./index.md)
