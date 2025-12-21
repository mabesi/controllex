<p align="center">
  <img src="logo.png" alt="ControlleX Logo" width="140">
</p>

<h1 align="center">ControlleX</h1>

<p align="center">
  <strong>Gerenciamento de estado simples e previsível para aplicações JavaScript</strong>
</p>

<p align="center">
  <a href="#instalação">Instalação</a> •
  <a href="#início-rápido">Início Rápido</a> •
  <a href="#documentação">Documentação</a> •
  <a href="#exemplos">Exemplos</a>
</p>

<p align="center">
  🇺🇸 <a href="./README.md">Read in English</a>
</p>

---
<p align="center">
  <img src="banner.png" alt="ControlleX Banner" width="100%">
</p>

---
## Por que ControlleX?

ControlleX é uma biblioteca de gerenciamento de estado **agnóstica de framework**, projetada para desenvolvedores que desejam:

- ✨ **Simplicidade** — Comece em minutos, não em horas
- 🎯 **Previsibilidade** — Mudanças de estado explícitas, fácil depuração
- 📦 **Zero dependências** — Apenas JavaScript puro
- 🔌 **Adaptadores de framework** — Suporte para React incluído, Vue/Angular em breve
- 💾 **Persistência** — Plugin para localStorage incluído

Diferente de soluções complexas como Redux, ControlleX **não requer boilerplate**, **nem constantes de ação**, e **nem configuração de middleware**.

---

## Instalação

```bash
npm install controllex
```

---

## Início Rápido

### Nível 1: Ultra Simples (Para Iniciantes)

```typescript
import { createStore } from 'controllex';

// Crie uma store com estado inicial
const store = createStore({
  initialState: {
    count: 0,
    user: null
  }
});

// Ler estado
console.log(store.getState().count); // 0

// Atualizar estado
store.setState({ count: 1 });

// Atualizar com estado atual
store.setState(state => ({ count: state.count + 1 }));

// Inscrever-se para mudanças
const unsubscribe = store.subscribe(() => {
  console.log('Estado mudou:', store.getState());
});

// Parar de escutar
unsubscribe();
```

### Com React

```tsx
import { createStore } from 'controllex';
import { useStore } from 'controllex/react';

// Crie sua store
const counterStore = createStore({
  initialState: { count: 0 }
});

// Use em componentes
function Counter() {
  const count = useStore(counterStore, state => state.count);
  
  return (
    <div>
      <p>Contagem: {count}</p>
      <button onClick={() => counterStore.setState(s => ({ count: s.count + 1 }))}>
        Incrementar
      </button>
    </div>
  );
}
```

---

## Nível 2: Uso Avançado (Para Apps Maiores)

### Usando Slices

Organize seu estado em slices lógicos:

```typescript
import { createSlice, createStore } from 'controllex';

// Defina um slice de contador
const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => ({ ...state, value: state.value + 1 }),
    decrement: (state) => ({ ...state, value: state.value - 1 }),
    incrementBy: (state, amount: number) => ({ 
      ...state, 
      value: state.value + amount 
    }),
  }
});

// Crie a store com o estado inicial do slice
const store = createStore({
  initialState: counterSlice.getInitialState()
});

// Use as ações auto-geradas
const action = counterSlice.actions.increment();
const newState = counterSlice.reducer(store.getState(), action);
store.setState(newState);
```

### Persistência

Mantenha seu estado entre recarregamentos de página:

```typescript
import { createStore } from 'controllex';
import { persist } from 'controllex/plugins';

const store = createStore({
  initialState: { 
    theme: 'dark',
    user: null,
    temporaryData: []
  }
});

// Persistir apenas chaves específicas
const persistedStore = persist(store, {
  key: 'my-app-state',
  whitelist: ['theme', 'user'], // Não persiste temporaryData
});
```

---

## Documentação

A documentação completa em português está disponível na pasta [`/docs/pt`](./docs/pt):

- [Index](./docs/pt/index.md) — Bem-vindo ao ControlleX!
- [Introdução](./docs/pt/introduction.md) — O que é ControlleX?
- [Conceitos Fundamentais](./docs/pt/core-concepts.md) — Entendendo stores e estado
- [Guia para Iniciantes](./docs/pt/beginner-guide.md) — Tutorial passo a passo
- [Uso Avançado](./docs/pt/advanced-usage.md) — Slices, plugins e padrões
- [Adaptadores](./docs/pt/adapters.md) — Integração com React, Vue, Angular

📖 **[English Documentation](./docs/en/index.md)**

---

## Exemplos

### 🔗 Demo ControlleX Social

Uma mini rede social completa demonstrando ControlleX em ação:

- 📱 **Demo Interativa**: Veja posts, comentários, curtidas e conexões
- 🌐 **Bilíngue**: Conteúdo em inglês e português com filtro de idioma
- 🌙 **Troca de Tema**: Modo claro e escuro com persistência
- 📚 **Educacional**: Aprenda gerenciamento de estado através de exemplos reais

**[Veja o App de Exemplo →](./example)**

### App de Tarefas

```typescript
import { createStore } from 'controllex';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

const todoStore = createStore({
  initialState: {
    todos: [] as Todo[],
    filter: 'all' as 'all' | 'active' | 'completed'
  }
});

// Adicionar tarefa
const addTodo = (text: string) => {
  todoStore.setState(state => ({
    todos: [...state.todos, { id: Date.now(), text, completed: false }]
  }));
};

// Alternar tarefa
const toggleTodo = (id: number) => {
  todoStore.setState(state => ({
    todos: state.todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    )
  }));
};

// Remover tarefa
const removeTodo = (id: number) => {
  todoStore.setState(state => ({
    todos: state.todos.filter(todo => todo.id !== id)
  }));
};
```

### Componente React de Tarefas

```tsx
import { useStore } from 'controllex/react';

function TodoList() {
  const todos = useStore(todoStore, state => state.todos);
  
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => toggleTodo(todo.id)}
          />
          <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
            {todo.text}
          </span>
          <button onClick={() => removeTodo(todo.id)}>Excluir</button>
        </li>
      ))}
    </ul>
  );
}
```

---

## Referência da API

Veja [API_CONTRACT.md](./API_CONTRACT.md) para a referência completa da API.

### Core

| Função | Descrição |
|--------|-----------|
| `createStore(config)` | Cria uma nova store de estado |
| `createSlice(config)` | Cria um slice com ações auto-geradas |

### Métodos da Store

| Método | Descrição |
|--------|-----------|
| `store.getState()` | Retorna o estado atual |
| `store.setState(partial \| updater)` | Atualiza o estado |
| `store.subscribe(listener)` | Inscreve-se para mudanças |

### Hooks React

| Hook | Descrição |
|------|-----------|
| `useStore(store, selector?)` | Inscreve-se na store com seletor opcional |
| `createStoreHook(store)` | Cria um hook tipado para uma store |
| `useStoreDispatch(store)` | Obtém a função setState |

### Plugins

| Função | Descrição |
|--------|-----------|
| `persist(store, config)` | Adiciona persistência a uma store |
| `clearPersistedState(key)` | Limpa o estado persistido |

---

## Contribuindo

Contribuições são bem-vindas! Veja [CONTRIBUTING.md](./CONTRIBUTING.md) para diretrizes.

---

## Licença

MIT © [Plinio Mabesi](https://github.com/mabesi)

---

<p align="center">
  <sub>Feito com ❤️ para a comunidade JavaScript</sub>
</p>
