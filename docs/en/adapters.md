# Framework Adapters

ControlleX was designed to work with any JavaScript framework. This page explains how to integrate with React, Vue, Angular, and vanilla JavaScript.

---

## 🎯 What You'll Learn

| Topic | Description |
|-------|-------------|
| **React** | Complete hooks ready to use |
| **Vue** | Manual integration (official coming soon) |
| **Angular** | Manual integration (official coming soon) |
| **Vanilla JS** | Usage without framework |
| **Custom Adapters** | How to create your own adapter |

---

## ⚛️ React

React is the framework with the most complete support. All hooks are included in the main package.

### Installation

The React adapter is already included:

```bash
npm install controllex
```

### Important Concepts

Before using the hooks, understand how ControlleX integrates with React:

```
┌─────────────────────────────────────────────────────────────┐
│                     REACT COMPONENT                          │
│                                                              │
│   ┌─────────────────────────────────────────────────────┐   │
│   │  const value = useStore(store, state => state.x)     │   │
│   │                    │                    │            │   │
│   │                    ▼                    │            │   │
│   │              Connects to              Selector       │   │
│   │              subscribe()              (filter)       │   │
│   │                    │                    │            │   │
│   │                    ▼                    ▼            │   │
│   │              When x changes ──────► Re-render        │   │
│   └─────────────────────────────────────────────────────┘   │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

**The `useStore` hook:**
1. Subscribes to the store automatically
2. Unsubscribes when the component unmounts
3. Only causes re-render if the selected value changes

---

### `useStore` Hook

The main hook to connect components to the store.

#### Basic Usage

```tsx
import { useStore } from 'controllex/react';
import { counterStore } from './store';

function Counter() {
  // Get entire state (not recommended for performance)
  const state = useStore(counterStore);
  
  return <div>Counter: {state.count}</div>;
}
```

#### With Selector (Recommended!)

```tsx
function Counter() {
  // Only re-renders when 'count' changes
  const count = useStore(counterStore, state => state.count);
  
  return <div>Counter: {count}</div>;
}
```

#### Why Use Selectors?

Selectors are functions that "filter" which part of state you want to observe:

```tsx
// ❌ PROBLEM: Re-renders when ANYTHING changes
function BadComponent() {
  const state = useStore(bigStore); // Observes EVERYTHING
  return <span>{state.count}</span>;
}

// ✅ SOLUTION: Only re-renders when count changes
function GoodComponent() {
  const count = useStore(bigStore, s => s.count); // Observes ONLY count
  return <span>{count}</span>;
}
```

**Visualization:**

```
Complete state:
{
  count: 5,           ◄── you want to observe this
  users: [...],       ◄── this changes frequently
  notifications: []   ◄── this too
}

Without selector: any change = re-render
With selector (s => s.count): only count change = re-render
```

#### Derived Selectors

You can calculate values in the selector:

```tsx
function CartTotal() {
  // Calculate total inside selector
  const total = useStore(cartStore, state => 
    state.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  );
  
  return <span>Total: ${total.toFixed(2)}</span>;
}

function UnreadBadge() {
  // Count unread notifications
  const unreadCount = useStore(notificationsStore, state => 
    state.notifications.filter(n => !n.read).length
  );
  
  return unreadCount > 0 ? <span className="badge">{unreadCount}</span> : null;
}
```

---

### `createStoreHook`

Creates a custom hook already bound to a specific store. Useful to avoid passing the store every time.

#### Creating the Hook

```tsx
// hooks/useCounterStore.ts
import { createStoreHook } from 'controllex/react';
import { counterStore } from '../store';

// Create a specific hook for counterStore
export const useCounterStore = createStoreHook(counterStore);
```

#### Using the Hook

```tsx
// NO need to pass the store anymore!
function Counter() {
  const count = useCounterStore(state => state.count);
  
  return <div>Counter: {count}</div>;
}

function CounterButtons() {
  const count = useCounterStore(s => s.count);
  
  return (
    <div>
      <span>{count}</span>
      <button onClick={() => counterStore.setState(s => ({ count: s.count + 1 }))}>
        +
      </button>
    </div>
  );
}
```

#### Benefits

| Benefit | Description |
|---------|-------------|
| **Less code** | No need to import the store in each component |
| **Automatic typing** | TypeScript already knows the state shape |
| **Organization** | Each store has its own hook |

---

### `useStoreDispatch`

Returns a function to update state. Useful when you want to separate reading from writing.

```tsx
import { useStoreDispatch } from 'controllex/react';

function CounterButtons() {
  const dispatch = useStoreDispatch(counterStore);
  
  const increment = () => dispatch(state => ({ count: state.count + 1 }));
  const decrement = () => dispatch(state => ({ count: state.count - 1 }));
  const reset = () => dispatch({ count: 0 });
  
  return (
    <div>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>
      <button onClick={increment}>+</button>
    </div>
  );
}
```

---

### Performance Optimization

#### 1. Use Specific Selectors

```tsx
// ❌ Bad: observes entire state
function Profile() {
  const state = useStore(userStore);
  return <span>{state.name}</span>;
}

// ✅ Good: observes only what it needs
function Profile() {
  const name = useStore(userStore, s => s.name);
  return <span>{name}</span>;
}
```

#### 2. Split Components

```tsx
// ❌ Bad: one component that uses lots of data
function BigComponent() {
  const name = useStore(userStore, s => s.name);
  const email = useStore(userStore, s => s.email);
  const cartItems = useStore(cartStore, s => s.items);
  const theme = useStore(uiStore, s => s.theme);
  
  // Any change re-renders everything
  return <div>...</div>;
}

// ✅ Good: small, focused components
function UserName() {
  const name = useStore(userStore, s => s.name);
  return <span>{name}</span>;
}

function CartCount() {
  const count = useStore(cartStore, s => s.items.length);
  return <span>{count} items</span>;
}

function Header() {
  return (
    <header>
      <UserName />
      <CartCount />
    </header>
  );
}
```

#### 3. Memoize Selectors for Arrays/Objects

When your selector returns an array or object, use `useMemo`:

```tsx
import { useMemo } from 'react';

function ActiveUsers() {
  // ❌ Bad: creates new function every render
  const activeUsers = useStore(userStore, s => s.users.filter(u => u.active));
  
  // ✅ Good: stable selector
  const selector = useMemo(
    () => (s: UserState) => s.users.filter(u => u.active),
    []
  );
  const activeUsers = useStore(userStore, selector);
  
  return (
    <ul>
      {activeUsers.map(user => <li key={user.id}>{user.name}</li>)}
    </ul>
  );
}
```

---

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

// hooks.ts
import { createStoreHook } from 'controllex/react';
import { todoStore } from './store';

export const useTodoStore = createStoreHook(todoStore);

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

export const selectStats = (state: TodoState) => ({
  total: state.todos.length,
  active: state.todos.filter(t => !t.completed).length,
  completed: state.todos.filter(t => t.completed).length
});

// actions.ts
import { todoStore } from './store';

export const addTodo = (text: string) => {
  todoStore.setState(state => ({
    ...state,
    todos: [...state.todos, { 
      id: Date.now(), 
      text, 
      completed: false 
    }]
  }));
};

export const toggleTodo = (id: number) => {
  todoStore.setState(state => ({
    ...state,
    todos: state.todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    )
  }));
};

export const deleteTodo = (id: number) => {
  todoStore.setState(state => ({
    ...state,
    todos: state.todos.filter(todo => todo.id !== id)
  }));
};

export const setFilter = (filter: 'all' | 'active' | 'completed') => {
  todoStore.setState({ filter });
};

// TodoApp.tsx
import { useTodoStore } from './hooks';
import { selectFilteredTodos, selectStats } from './selectors';
import { addTodo, toggleTodo, deleteTodo, setFilter } from './actions';

function TodoApp() {
  const todos = useTodoStore(selectFilteredTodos);
  const filter = useTodoStore(s => s.filter);
  const stats = useTodoStore(selectStats);
  
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const input = e.currentTarget.elements.namedItem('todo') as HTMLInputElement;
    if (input.value.trim()) {
      addTodo(input.value.trim());
      input.value = '';
    }
  };
  
  return (
    <div className="todo-app">
      <h1>📝 To-Do List</h1>
      
      <form onSubmit={handleSubmit}>
        <input name="todo" placeholder="What needs to be done?" />
        <button type="submit">Add</button>
      </form>
      
      <div className="filters">
        {(['all', 'active', 'completed'] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={filter === f ? 'active' : ''}
          >
            {f === 'all' ? 'All' : f === 'active' ? 'Active' : 'Completed'}
          </button>
        ))}
      </div>
      
      <ul className="todo-list">
        {todos.map(todo => (
          <li key={todo.id} className={todo.completed ? 'completed' : ''}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            <span>{todo.text}</span>
            <button onClick={() => deleteTodo(todo.id)}>🗑️</button>
          </li>
        ))}
      </ul>
      
      <footer>
        {stats.active} items remaining | {stats.completed} completed
      </footer>
    </div>
  );
}
```

---

## 💚 Vue (Coming Soon)

The official Vue adapter is planned for version 0.1.0.

### Planned API

```vue
<script setup>
import { useStore } from 'controllex/vue';
import { counterStore } from './store';

// Automatically reactive!
const count = useStore(counterStore, state => state.count);

const increment = () => {
  counterStore.setState(s => ({ count: s.count + 1 }));
};
</script>

<template>
  <div>
    <p>Counter: {{ count }}</p>
    <button @click="increment">+</button>
  </div>
</template>
```

### Manual Integration (Works Today!)

While the official adapter isn't ready, you can use ControlleX with Vue like this:

```vue
<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { counterStore } from './store';

// Local reactive state
const count = ref(counterStore.getState().count);

// Variable to cancel subscription
let unsubscribe;

onMounted(() => {
  // Subscribe to changes
  unsubscribe = counterStore.subscribe(() => {
    count.value = counterStore.getState().count;
  });
});

onUnmounted(() => {
  // Clean up subscription
  unsubscribe?.();
});

// Actions
const increment = () => {
  counterStore.setState(s => ({ count: s.count + 1 }));
};

const decrement = () => {
  counterStore.setState(s => ({ count: s.count - 1 }));
};
</script>

<template>
  <div>
    <h1>Counter: {{ count }}</h1>
    <button @click="decrement">-</button>
    <button @click="increment">+</button>
  </div>
</template>
```

### Creating a Composable

For reusability, create a composable:

```typescript
// composables/useControlleX.ts
import { ref, onMounted, onUnmounted, Ref } from 'vue';
import type { Store, Selector } from 'controllex';

export function useControlleX<T extends object, R>(
  store: Store<T>,
  selector: Selector<T, R>
): Ref<R> {
  const value = ref(selector(store.getState())) as Ref<R>;
  let unsubscribe: (() => void) | undefined;

  onMounted(() => {
    unsubscribe = store.subscribe(() => {
      value.value = selector(store.getState());
    });
  });

  onUnmounted(() => {
    unsubscribe?.();
  });

  return value;
}

// Usage
// const count = useControlleX(counterStore, s => s.count);
```

---

## 🅰️ Angular (Coming Soon)

The official Angular adapter is planned for version 0.2.0.

### Manual Integration (Works Today!)

```typescript
// counter.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { counterStore } from './store';

@Component({
  selector: 'app-counter',
  template: `
    <div>
      <h1>Counter: {{ count }}</h1>
      <button (click)="decrement()">-</button>
      <button (click)="increment()">+</button>
    </div>
  `
})
export class CounterComponent implements OnInit, OnDestroy {
  count = 0;
  private unsubscribe?: () => void;

  ngOnInit() {
    // Get initial value
    this.count = counterStore.getState().count;
    
    // Subscribe to changes
    this.unsubscribe = counterStore.subscribe(() => {
      this.count = counterStore.getState().count;
    });
  }

  ngOnDestroy() {
    // Clean up subscription
    this.unsubscribe?.();
  }

  increment() {
    counterStore.setState(s => ({ count: s.count + 1 }));
  }

  decrement() {
    counterStore.setState(s => ({ count: s.count - 1 }));
  }
}
```

### Creating a Service

For a more "Angular-like" integration:

```typescript
// store.service.ts
import { Injectable, OnDestroy } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map, distinctUntilChanged } from 'rxjs/operators';
import type { Store, Selector } from 'controllex';

@Injectable({ providedIn: 'root' })
export class ControlleXService implements OnDestroy {
  private subscriptions = new Map<Store<any>, () => void>();

  select<T extends object, R>(
    store: Store<T>,
    selector: Selector<T, R>
  ): Observable<R> {
    const subject = new BehaviorSubject(selector(store.getState()));
    
    const unsubscribe = store.subscribe(() => {
      subject.next(selector(store.getState()));
    });
    
    this.subscriptions.set(store, unsubscribe);
    
    return subject.pipe(distinctUntilChanged());
  }

  ngOnDestroy() {
    this.subscriptions.forEach(unsub => unsub());
    this.subscriptions.clear();
  }
}

// Usage in component
@Component({...})
export class CounterComponent {
  count$: Observable<number>;
  
  constructor(private cx: ControlleXService) {
    this.count$ = this.cx.select(counterStore, s => s.count);
  }
}
```

---

## 🌐 Vanilla JavaScript

ControlleX works perfectly without any framework!

### Basic Example

```html
<!DOCTYPE html>
<html>
<head>
  <title>Counter with ControlleX</title>
  <style>
    body {
      font-family: system-ui, sans-serif;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      margin: 0;
      background: #f0f0f0;
    }
    .counter {
      text-align: center;
      background: white;
      padding: 2rem 4rem;
      border-radius: 16px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }
    .count {
      font-size: 4rem;
      font-weight: bold;
      color: #333;
    }
    .buttons {
      display: flex;
      gap: 1rem;
      justify-content: center;
    }
    button {
      font-size: 1.5rem;
      padding: 0.5rem 1.5rem;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      background: #007bff;
      color: white;
    }
    button:hover {
      background: #0056b3;
    }
  </style>
</head>
<body>
  <div class="counter">
    <h1>Counter</h1>
    <div id="count" class="count">0</div>
    <div class="buttons">
      <button id="decrement">-</button>
      <button id="reset">Reset</button>
      <button id="increment">+</button>
    </div>
  </div>

  <script type="module">
    import { createStore } from 'https://esm.sh/controllex';

    // Create store
    const store = createStore({
      initialState: { count: 0 }
    });

    // Get DOM elements
    const countEl = document.getElementById('count');
    const incrementBtn = document.getElementById('increment');
    const decrementBtn = document.getElementById('decrement');
    const resetBtn = document.getElementById('reset');

    // Render function
    function render() {
      countEl.textContent = store.getState().count;
    }

    // Subscribe to re-render when state changes
    store.subscribe(render);

    // Initial render
    render();

    // Event handlers
    incrementBtn.addEventListener('click', () => {
      store.setState(s => ({ count: s.count + 1 }));
    });

    decrementBtn.addEventListener('click', () => {
      store.setState(s => ({ count: s.count - 1 }));
    });

    resetBtn.addEventListener('click', () => {
      store.setState({ count: 0 });
    });
  </script>
</body>
</html>
```

### Pattern with Classes

```javascript
import { createStore } from 'controllex';

class CounterApp {
  constructor(container) {
    this.container = container;
    
    // Create store
    this.store = createStore({
      initialState: { count: 0 }
    });
    
    // Subscribe to updates
    this.unsubscribe = this.store.subscribe(() => this.render());
    
    // Initial render
    this.render();
    this.bindEvents();
  }
  
  render() {
    const { count } = this.store.getState();
    
    this.container.innerHTML = `
      <div class="counter">
        <h1>Counter: ${count}</h1>
        <button class="decrement">-</button>
        <button class="reset">Reset</button>
        <button class="increment">+</button>
      </div>
    `;
    
    this.bindEvents();
  }
  
  bindEvents() {
    this.container.querySelector('.increment')?.addEventListener('click', () => {
      this.store.setState(s => ({ count: s.count + 1 }));
    });
    
    this.container.querySelector('.decrement')?.addEventListener('click', () => {
      this.store.setState(s => ({ count: s.count - 1 }));
    });
    
    this.container.querySelector('.reset')?.addEventListener('click', () => {
      this.store.setState({ count: 0 });
    });
  }
  
  destroy() {
    this.unsubscribe();
    this.container.innerHTML = '';
  }
}

// Usage
const app = new CounterApp(document.getElementById('app'));
```

---

## 🔧 Creating Custom Adapters

For other frameworks or libraries, you can create your own adapter:

```typescript
import type { Store, Selector } from 'controllex';

/**
 * Generic adapter to create custom integrations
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
     * Watch for changes with callback
     * @param callback - Function called when value changes
     * @param selector - Optional: selects part of state
     * @returns Function to cancel observation
     */
    watch<R>(
      callback: (value: R) => void,
      selector?: Selector<T, R>
    ): () => void {
      // Function to get current value
      const getValue = (): R => selector 
        ? selector(store.getState()) 
        : store.getState() as unknown as R;
      
      // Call callback with initial value
      callback(getValue());

      // Subscribe to future changes
      let lastValue = getValue();
      
      return store.subscribe(() => {
        const newValue = getValue();
        
        // Only call callback if value changed
        if (newValue !== lastValue) {
          lastValue = newValue;
          callback(newValue);
        }
      });
    },

    /**
     * Creates a stream/observable of state
     * Useful for RxJS, Solid, etc. integration
     */
    toStream<R>(selector?: Selector<T, R>) {
      return {
        subscribe: (callback: (value: R) => void) => {
          return this.watch(callback, selector);
        }
      };
    }
  };
}
```

### Example: Solid.js Adapter

```typescript
import { createSignal, onCleanup } from 'solid-js';
import type { Store, Selector } from 'controllex';

export function useControlleX<T extends object, R>(
  store: Store<T>,
  selector: Selector<T, R>
) {
  const [value, setValue] = createSignal(selector(store.getState()));
  
  const unsubscribe = store.subscribe(() => {
    setValue(() => selector(store.getState()));
  });
  
  onCleanup(unsubscribe);
  
  return value;
}
```

---

## 📋 Adapter Summary

| Framework | Status | Import |
|-----------|--------|--------|
| React | ✅ Available | `controllex/react` |
| Vue | 🔜 Coming soon | Manual for now |
| Angular | 🔜 Coming soon | Manual for now |
| Vanilla JS | ✅ Native | `controllex` |
| Solid.js | 🔧 Manual | Create your adapter |
| Svelte | 🔧 Manual | Create your adapter |

---

<p align="center">
  <a href="./advanced-usage.md">← Advanced Usage</a> | <a href="./index.md">Back to Index →</a>
</p>
