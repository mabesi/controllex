# Adaptadores de Framework

ControlleX foi projetado para funcionar com qualquer framework JavaScript. Esta página explica como integrar com React, Vue, Angular e JavaScript puro.

---

## 🎯 O que você vai aprender

| Tópico | Descrição |
|--------|-----------|
| **React** | Hooks completos prontos para uso |
| **Vue** | Integração manual (oficial em breve) |
| **Angular** | Integração manual (oficial em breve) |
| **Vanilla JS** | Uso sem framework |
| **Custom Adapters** | Como criar seu próprio adapter |

---

## ⚛️ React

O React é o framework com suporte mais completo. Todos os hooks estão incluídos no pacote principal.

### Instalação

O adapter React já vem incluído:

```bash
npm install controllex
```

### Conceitos Importantes

Antes de usar os hooks, entenda como o ControlleX se integra com React:

```
┌─────────────────────────────────────────────────────────────┐
│                     REACT COMPONENT                          │
│                                                              │
│   ┌─────────────────────────────────────────────────────┐   │
│   │  const valor = useStore(store, state => state.x)     │   │
│   │                    │                    │            │   │
│   │                    ▼                    │            │   │
│   │              Conecta ao               Selector       │   │
│   │              subscribe()              (filtro)       │   │
│   │                    │                    │            │   │
│   │                    ▼                    ▼            │   │
│   │              Quando x muda ──────► Re-render         │   │
│   └─────────────────────────────────────────────────────┘   │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

**O hook `useStore`:**
1. Se inscreve na store automaticamente
2. Cancela a inscrição quando o componente desmonta
3. Só causa re-render se o valor selecionado mudar

---

### `useStore` Hook

O hook principal para conectar componentes à store.

#### Uso Básico

```tsx
import { useStore } from 'controllex/react';
import { counterStore } from './store';

function Counter() {
  // Pegar todo o estado (não recomendado para performance)
  const state = useStore(counterStore);
  
  return <div>Contador: {state.count}</div>;
}
```

#### Com Selector (Recomendado!)

```tsx
function Counter() {
  // Só re-renderiza quando 'count' mudar
  const count = useStore(counterStore, state => state.count);
  
  return <div>Contador: {count}</div>;
}
```

#### Por que usar Selectors?

Selectors são funções que "filtram" qual parte do estado você quer observar:

```tsx
// ❌ PROBLEMA: Re-renderiza quando QUALQUER coisa muda
function BadComponent() {
  const state = useStore(bigStore); // Observa TUDO
  return <span>{state.count}</span>;
}

// ✅ SOLUÇÃO: Só re-renderiza quando count muda
function GoodComponent() {
  const count = useStore(bigStore, s => s.count); // Observa SÓ count
  return <span>{count}</span>;
}
```

**Visualização:**

```
Estado completo:
{
  count: 5,           ◄── você quer observar isso
  users: [...],       ◄── isso muda frequentemente
  notifications: []   ◄── isso também
}

Sem selector: qualquer mudança = re-render
Com selector (s => s.count): só mudança em count = re-render
```

#### Selectors Derivados

Você pode calcular valores no selector:

```tsx
function CartTotal() {
  // Calcular total dentro do selector
  const total = useStore(cartStore, state => 
    state.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  );
  
  return <span>Total: R$ {total.toFixed(2)}</span>;
}

function UnreadBadge() {
  // Contar notificações não lidas
  const unreadCount = useStore(notificationsStore, state => 
    state.notifications.filter(n => !n.read).length
  );
  
  return unreadCount > 0 ? <span className="badge">{unreadCount}</span> : null;
}
```

---

### `createStoreHook`

Cria um hook customizado já vinculado a uma store específica. Útil para evitar passar a store toda vez.

#### Criando o Hook

```tsx
// hooks/useCounterStore.ts
import { createStoreHook } from 'controllex/react';
import { counterStore } from '../store';

// Cria um hook específico para a counterStore
export const useCounterStore = createStoreHook(counterStore);
```

#### Usando o Hook

```tsx
// NÃO precisa mais passar a store!
function Counter() {
  const count = useCounterStore(state => state.count);
  
  return <div>Contador: {count}</div>;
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

#### Benefícios

| Benefício | Descrição |
|-----------|-----------|
| **Menos código** | Não precisa importar a store em cada componente |
| **Tipagem automática** | TypeScript já sabe o formato do estado |
| **Organização** | Cada store tem seu próprio hook |

---

### `useStoreDispatch`

Retorna uma função para atualizar o estado. Útil quando você quer separar leitura de escrita.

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

### Otimização de Performance

#### 1. Use Selectors Específicos

```tsx
// ❌ Ruim: observa todo o estado
function Profile() {
  const state = useStore(userStore);
  return <span>{state.name}</span>;
}

// ✅ Bom: observa apenas o que precisa
function Profile() {
  const name = useStore(userStore, s => s.name);
  return <span>{name}</span>;
}
```

#### 2. Divida Componentes

```tsx
// ❌ Ruim: um componente que usa muitos dados
function BigComponent() {
  const name = useStore(userStore, s => s.name);
  const email = useStore(userStore, s => s.email);
  const cartItems = useStore(cartStore, s => s.items);
  const theme = useStore(uiStore, s => s.theme);
  
  // Qualquer mudança re-renderiza tudo
  return <div>...</div>;
}

// ✅ Bom: componentes pequenos e focados
function UserName() {
  const name = useStore(userStore, s => s.name);
  return <span>{name}</span>;
}

function CartCount() {
  const count = useStore(cartStore, s => s.items.length);
  return <span>{count} itens</span>;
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

#### 3. Memoize Selectors para Arrays/Objetos

Quando seu selector retorna um array ou objeto, use `useMemo`:

```tsx
import { useMemo } from 'react';

function ActiveUsers() {
  // ❌ Ruim: cria nova função todo render
  const activeUsers = useStore(userStore, s => s.users.filter(u => u.active));
  
  // ✅ Bom: selector estável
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

### Exemplo Completo com React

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
      <h1>📝 Lista de Tarefas</h1>
      
      <form onSubmit={handleSubmit}>
        <input name="todo" placeholder="O que precisa ser feito?" />
        <button type="submit">Adicionar</button>
      </form>
      
      <div className="filters">
        {(['all', 'active', 'completed'] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={filter === f ? 'active' : ''}
          >
            {f === 'all' ? 'Todas' : f === 'active' ? 'Ativas' : 'Concluídas'}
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
        {stats.active} itens restantes | {stats.completed} concluídos
      </footer>
    </div>
  );
}
```

---

## 💚 Vue (Em Breve)

O adapter oficial para Vue está planejado para a versão 0.1.0.

### API Planejada

```vue
<script setup>
import { useStore } from 'controllex/vue';
import { counterStore } from './store';

// Reativo automaticamente!
const count = useStore(counterStore, state => state.count);

const increment = () => {
  counterStore.setState(s => ({ count: s.count + 1 }));
};
</script>

<template>
  <div>
    <p>Contador: {{ count }}</p>
    <button @click="increment">+</button>
  </div>
</template>
```

### Integração Manual (Funciona Hoje!)

Enquanto o adapter oficial não está pronto, você pode usar ControlleX com Vue assim:

```vue
<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { counterStore } from './store';

// Estado reativo local
const count = ref(counterStore.getState().count);

// Variável para cancelar subscription
let unsubscribe;

onMounted(() => {
  // Inscrever-se para mudanças
  unsubscribe = counterStore.subscribe(() => {
    count.value = counterStore.getState().count;
  });
});

onUnmounted(() => {
  // Limpar subscription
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
    <h1>Contador: {{ count }}</h1>
    <button @click="decrement">-</button>
    <button @click="increment">+</button>
  </div>
</template>
```

### Criando um Composable

Para reutilização, crie um composable:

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

// Uso
// const count = useControlleX(counterStore, s => s.count);
```

---

## 🅰️ Angular (Em Breve)

O adapter oficial para Angular está planejado para a versão 0.2.0.

### Integração Manual (Funciona Hoje!)

```typescript
// counter.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { counterStore } from './store';

@Component({
  selector: 'app-counter',
  template: `
    <div>
      <h1>Contador: {{ count }}</h1>
      <button (click)="decrement()">-</button>
      <button (click)="increment()">+</button>
    </div>
  `
})
export class CounterComponent implements OnInit, OnDestroy {
  count = 0;
  private unsubscribe?: () => void;

  ngOnInit() {
    // Pegar valor inicial
    this.count = counterStore.getState().count;
    
    // Inscrever-se para mudanças
    this.unsubscribe = counterStore.subscribe(() => {
      this.count = counterStore.getState().count;
    });
  }

  ngOnDestroy() {
    // Limpar subscription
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

### Criando um Service

Para uma integração mais "Angular-like":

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

// Uso no componente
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

ControlleX funciona perfeitamente sem qualquer framework!

### Exemplo Básico

```html
<!DOCTYPE html>
<html>
<head>
  <title>Contador com ControlleX</title>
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
    <h1>Contador</h1>
    <div id="count" class="count">0</div>
    <div class="buttons">
      <button id="decrement">-</button>
      <button id="reset">Reset</button>
      <button id="increment">+</button>
    </div>
  </div>

  <script type="module">
    import { createStore } from 'https://esm.sh/controllex';

    // Criar store
    const store = createStore({
      initialState: { count: 0 }
    });

    // Pegar elementos do DOM
    const countEl = document.getElementById('count');
    const incrementBtn = document.getElementById('increment');
    const decrementBtn = document.getElementById('decrement');
    const resetBtn = document.getElementById('reset');

    // Função de renderização
    function render() {
      countEl.textContent = store.getState().count;
    }

    // Subscrever para re-renderizar quando o estado mudar
    store.subscribe(render);

    // Renderização inicial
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

### Padrão com Classes

```javascript
import { createStore } from 'controllex';

class CounterApp {
  constructor(container) {
    this.container = container;
    
    // Criar store
    this.store = createStore({
      initialState: { count: 0 }
    });
    
    // Subscrever para atualizações
    this.unsubscribe = this.store.subscribe(() => this.render());
    
    // Renderizar inicialmente
    this.render();
    this.bindEvents();
  }
  
  render() {
    const { count } = this.store.getState();
    
    this.container.innerHTML = `
      <div class="counter">
        <h1>Contador: ${count}</h1>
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

// Uso
const app = new CounterApp(document.getElementById('app'));
```

---

## 🔧 Criando Adapters Customizados

Para outros frameworks ou bibliotecas, você pode criar seu próprio adapter:

```typescript
import type { Store, Selector } from 'controllex';

/**
 * Adapter genérico para criar integrações customizadas
 */
export function createAdapter<T extends object>(store: Store<T>) {
  return {
    /**
     * Retorna o estado atual
     */
    getState: store.getState,

    /**
     * Atualiza o estado
     */
    setState: store.setState,

    /**
     * Observa mudanças com callback
     * @param callback - Função chamada quando o valor muda
     * @param selector - Opcional: seleciona parte do estado
     * @returns Função para cancelar a observação
     */
    watch<R>(
      callback: (value: R) => void,
      selector?: Selector<T, R>
    ): () => void {
      // Função para obter o valor atual
      const getValue = (): R => selector 
        ? selector(store.getState()) 
        : store.getState() as unknown as R;
      
      // Chamar callback com valor inicial
      callback(getValue());

      // Subscrever para mudanças futuras
      let lastValue = getValue();
      
      return store.subscribe(() => {
        const newValue = getValue();
        
        // Só chamar callback se o valor mudou
        if (newValue !== lastValue) {
          lastValue = newValue;
          callback(newValue);
        }
      });
    },

    /**
     * Cria um stream/observable do estado
     * Útil para integração com RxJS, Solid, etc.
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

### Exemplo: Adapter para Solid.js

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

## 📋 Resumo dos Adapters

| Framework | Status | Import |
|-----------|--------|--------|
| React | ✅ Disponível | `controllex/react` |
| Vue | 🔜 Em breve | Manual por enquanto |
| Angular | 🔜 Em breve | Manual por enquanto |
| Vanilla JS | ✅ Nativo | `controllex` |
| Solid.js | 🔧 Manual | Crie seu adapter |
| Svelte | 🔧 Manual | Crie seu adapter |

---

<p align="center">
  <a href="./advanced-usage.md">← Uso Avançado</a> | <a href="./index.md">Voltar ao Índice →</a>
</p>
