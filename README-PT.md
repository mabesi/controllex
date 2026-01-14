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
- 🎯 **Previsibilidade** — Mudanças de estado explícitas com ações nomeadas
- 🛡️ **Proteções** — Avisos em modo dev previnem erros comuns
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

### Nível 1: Com Actions (Recomendado para Iniciantes)

```typescript
import { createStore } from 'controllex';

// Crie uma store com ações nomeadas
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

// Use as ações (previsível e explícito)
store.actions.increment();
store.actions.incrementBy(5);

// Ler estado
console.log(store.getState().count); // 6

// Inscrever-se para mudanças
const unsubscribe = store.subscribe(() => {
  console.log('Estado mudou:', store.getState());
});
```

### Com React

```tsx
import { createStore } from 'controllex';
import { useStore } from 'controllex/react';

// Crie sua store
const counterStore = createStore({
  initialState: { count: 0 },
  actions: {
    increment({ state, setState }) {
      setState({ count: state.count + 1 });
    }
  }
});

// Use em componentes
function Counter() {
  const count = useStore(counterStore, state => state.count);
  
  return (
    <div>
      <p>Contagem: {count}</p>
      <button onClick={() => counterStore.actions.increment()}>
        Incrementar
      </button>
    </div>
  );
}
```

---

## Como ControlleX Difere do Redux Toolkit

| Aspecto | Redux Toolkit | ControlleX |
|---------|---------------|------------|
| **Setup** | Provider, store, slices, reducers | Apenas `createStore()` |
| **Boilerplate** | Moderado (melhorado do Redux) | Mínimo |
| **Curva de Aprendizado** | Íngreme (actions, reducers, selectors, thunks) | Suave (state, actions, pronto) |
| **Tamanho do Bundle** | ~33KB min+gzip | ~3KB min+gzip |
| **Estado do Servidor** | RTK Query (aprendizado separado) | Use React Query |
| **Público Alvo** | Apps enterprise grandes | Todos os tamanhos, esp. iniciantes |

### Quando Escolher ControlleX

✅ Você é novo em gerenciamento de estado  
✅ Você quer boilerplate mínimo  
✅ Seu app é de pequeno a médio porte  
✅ Você prefere padrões explícitos e simples  

### Quando Escolher Redux Toolkit

✅ Você já está usando Redux  
✅ Você precisa de middleware avançado (sagas, thunks)  
✅ Você está construindo um app enterprise grande  
✅ Você precisa de integração com Redux DevTools  

---

## Níveis de API

ControlleX é projetado para aprendizado progressivo:

### 🟢 Nível 1 — Iniciante
- `createStore({ initialState, actions })`
- `store.actions.*`
- `store.getState()`
- `persist(store, config)`

### 🟡 Nível 2 — Avançado
- `store.setState()` (atualizações diretas)
- `createSlice()` (estilo Redux)
- `useStore()` com selectors
- Plugins

### 🔴 Nível 3 — Expert
- Padrões SSR
- Factories de store
- Adaptadores customizados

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

// Persistir apenas chaves específicas com versão para migrações
const persistedStore = persist(store, {
  key: 'my-app-state',
  version: 1,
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

### 📝 App de Tarefas (Configuração da Store)

Um exemplo clássico mostrando como criar uma store com estado tipado e ações nomeadas. Isso demonstra o padrão central do ControlleX: defina o formato do seu estado, crie ações que o transformam, e use essas ações em qualquer lugar do seu app.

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
  },
  actions: {
    addTodo({ state, setState }, text: string) {
      setState({
        todos: [...state.todos, { id: Date.now(), text, completed: false }]
      });
    },
    toggleTodo({ state, setState }, id: number) {
      setState({
        todos: state.todos.map(todo =>
          todo.id === id ? { ...todo, completed: !todo.completed } : todo
        )
      });
    },
    removeTodo({ state, setState }, id: number) {
      setState({
        todos: state.todos.filter(todo => todo.id !== id)
      });
    }
  }
});

// Use as ações
todoStore.actions.addTodo('Aprender ControlleX');
todoStore.actions.toggleTodo(1);
```

### ⚛️ Componente React de Tarefas (Integração React)

Este exemplo mostra como conectar componentes React à sua store usando o hook `useStore`. A função selector `state => state.todos` garante que seu componente só re-renderiza quando o array de todos muda, não a cada atualização de estado.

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
            onChange={() => todoStore.actions.toggleTodo(todo.id)}
          />
          <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
            {todo.text}
          </span>
          <button onClick={() => todoStore.actions.removeTodo(todo.id)}>Excluir</button>
        </li>
      ))}
    </ul>
  );
}
```

### 🔗 Demo ControlleX Social

Uma mini rede social completa demonstrando ControlleX em um cenário real:

- 📱 **Demo Interativa**: Veja posts, comentários, curtidas e conexões
- 🌐 **Bilíngue**: Conteúdo em inglês e português com filtro de idioma
- 🌙 **Troca de Tema**: Modo claro e escuro com persistência
- 📚 **Educacional**: Aprenda gerenciamento de estado através de exemplos reais

**[Veja o App de Exemplo →](./example)**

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
| `store.actions.*` | Funções de ação nomeadas |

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
