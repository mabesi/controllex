# Uso Avançado

Este guia cobre recursos avançados para aplicações maiores e mais complexas.

---

## 🎯 O que você vai aprender

| Tópico | Descrição |
|--------|-----------|
| **Slices** | Organizar estado em módulos |
| **Múltiplas Stores** | Separar domínios de dados |
| **Persistência Avançada** | Opções e configurações |
| **Selectors** | Criar e usar seletores eficientes |
| **Padrões** | Actions assíncronas, loading states |
| **TypeScript** | Tipagem avançada |

---

## 🧩 Slices: Organizando seu Estado

### O que são Slices?

**Slices** (fatias) são uma forma de organizar **estado relacionado** e **sua lógica** em um único lugar. É especialmente útil quando sua aplicação cresce.

### O Problema

Imagine uma aplicação de e-commerce. Sem organização:

```typescript
// ❌ Tudo misturado
const store = createStore({
  initialState: {
    // Dados do usuário
    userName: '',
    userEmail: '',
    userLoggedIn: false,
    
    // Dados do carrinho
    cartItems: [],
    cartTotal: 0,
    
    // Dados de notificações
    notifications: [],
    unreadCount: 0,
    
    // Dados de UI
    theme: 'light',
    sidebarOpen: false,
    
    // ... mais coisas
  }
});
```

O arquivo fica enorme e difícil de manter!

### A Solução: Slices

```typescript
import { createSlice } from 'controllex';

// 📦 Slice de Usuário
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

// 🛒 Slice do Carrinho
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

### Anatomia de um Slice

```typescript
const meuSlice = createSlice({
  //
  // 1. NOME: Identificador único do slice
  //    Usado para gerar tipos de ações: "user/login", "cart/addItem"
  //
  name: 'meuSlice',
  
  //
  // 2. ESTADO INICIAL: Valores padrão
  //
  initialState: {
    valor: 0,
    lista: []
  },
  
  //
  // 3. REDUCERS: Funções que transformam o estado
  //    Cada reducer recebe o estado atual e um payload opcional
  //    Deve retornar um NOVO objeto (imutabilidade)
  //
  reducers: {
    // Reducer sem payload
    incrementar: (state) => ({
      ...state,
      valor: state.valor + 1
    }),
    
    // Reducer com payload
    adicionarItem: (state, item: string) => ({
      ...state,
      lista: [...state.lista, item]
    }),
    
    // Reducer com payload complexo
    atualizar: (state, payload: { valor: number; item: string }) => ({
      ...state,
      valor: payload.valor,
      lista: [...state.lista, payload.item]
    })
  }
});
```

### Usando Slices

#### 1. Acessando Actions Geradas

Cada reducer automaticamente gera uma **action creator**:

```typescript
// Actions são geradas automaticamente!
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

#### 2. Usando o Reducer

O reducer transforma estado + action em novo estado:

```typescript
// Estado inicial
let state = userSlice.getInitialState();
console.log(state);
// { name: '', email: '', loggedIn: false }

// Aplicar action de login
state = userSlice.reducer(state, userSlice.actions.login({
  name: 'Maria',
  email: 'maria@email.com'
}));

console.log(state);
// { name: 'Maria', email: 'maria@email.com', loggedIn: true }

// Aplicar action de logout
state = userSlice.reducer(state, userSlice.actions.logout());

console.log(state);
// { name: '', email: '', loggedIn: false }
```

#### 3. Integrando com Store

```typescript
import { createStore, createSlice } from 'controllex';

// Criar slice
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

// Criar store com estado inicial do slice
const store = createStore({
  initialState: counterSlice.getInitialState()
});

// Função helper para "dispatch"
const dispatch = (action: { type: string; payload?: unknown }) => {
  const newState = counterSlice.reducer(store.getState(), action);
  store.setState(newState);
};

// Usar!
dispatch(counterSlice.actions.increment());
console.log(store.getState().value); // 1

dispatch(counterSlice.actions.incrementBy(10));
console.log(store.getState().value); // 11
```

### Benefícios dos Slices

| Benefício | Descrição |
|-----------|-----------|
| **Organização** | Código relacionado fica junto |
| **Encapsulamento** | Reducers não sabem da store |
| **Reutilização** | Pode usar o mesmo slice em diferentes stores |
| **Testabilidade** | Reducers são funções puras, fáceis de testar |
| **Type Safety** | TypeScript infere tipos automaticamente |

---

## 🗄️ Múltiplas Stores

### Quando usar múltiplas stores?

Para aplicações maiores, separar stores por **domínio** melhora a organização:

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

### Criando um Índice Unificado

```typescript
// stores/index.ts
import { userStore } from './user';
import { cartStore } from './cart';
import { uiStore } from './ui';
import { notificationsStore } from './notifications';

// Exportar todas as stores
export const stores = {
  user: userStore,
  cart: cartStore,
  ui: uiStore,
  notifications: notificationsStore
};

// Função para obter todo o estado (útil para debugging)
export function getRootState() {
  return {
    user: userStore.getState(),
    cart: cartStore.getState(),
    ui: uiStore.getState(),
    notifications: notificationsStore.getState()
  };
}

// Exportar stores individuais para uso direto
export { userStore, cartStore, uiStore, notificationsStore };
```

### Usando em React

```tsx
import { useStore } from 'controllex/react';
import { userStore, cartStore, uiStore } from './stores';

function Header() {
  // Cada componente se inscreve apenas nas stores que precisa
  const userName = useStore(userStore, s => s.name);
  const cartItemCount = useStore(cartStore, s => s.items.length);
  const theme = useStore(uiStore, s => s.theme);

  return (
    <header className={`header--${theme}`}>
      <span>Olá, {userName || 'Visitante'}</span>
      <span>🛒 {cartItemCount} itens</span>
    </header>
  );
}
```

---

## 💾 Persistência Avançada

### Opções do Plugin Persist

```typescript
import { persist } from 'controllex/plugins';

const persistedStore = persist(store, {
  // Chave única no storage (obrigatório)
  key: 'minha-app',
  
  // Quais propriedades salvar (opcional)
  whitelist: ['user', 'settings'],
  
  // Quais propriedades IGNORAR (opcional)
  blacklist: ['temporaryData'],
  
  // Qual storage usar (opcional, padrão: localStorage)
  storage: localStorage // ou sessionStorage
});
```

### Whitelist vs Blacklist

```typescript
const state = {
  user: { ... },        // Importante, deve persistir
  settings: { ... },    // Preferências, deve persistir
  cart: { ... },        // Pode persistir
  formData: { ... },    // Temporário, NÃO persistir
  searchResults: []     // Cache, NÃO persistir
};

// Abordagem Whitelist: Especificar O QUE salvar
persist(store, {
  key: 'app',
  whitelist: ['user', 'settings', 'cart']
});

// Abordagem Blacklist: Especificar O QUE IGNORAR
persist(store, {
  key: 'app',
  blacklist: ['formData', 'searchResults']
});
```

### Quando usar cada Storage

| Storage | Comportamento | Quando usar |
|---------|---------------|-------------|
| `localStorage` | Persiste indefinidamente | Preferências do usuário, temas, dados importantes |
| `sessionStorage` | Apaga ao fechar a aba | Dados de formulário, estado temporário da sessão |

```typescript
// Dados que devem persistir sempre
persist(userStore, {
  key: 'user-data',
  storage: localStorage
});

// Dados apenas desta sessão
persist(formStore, {
  key: 'form-draft',
  storage: sessionStorage
});
```

### Limpando Dados Persistidos

```typescript
import { clearPersistedState } from 'controllex/plugins';

// Ao fazer logout, limpar dados do usuário
function logout() {
  // Resetar estado
  userStore.setState({ name: '', email: '', loggedIn: false });
  
  // Limpar do localStorage
  clearPersistedState('user-data');
}

// Limpar todos os dados da aplicação
function clearAllData() {
  clearPersistedState('user-data');
  clearPersistedState('cart-data');
  clearPersistedState('settings');
}
```

---

## 🎯 Selectors Avançados

### O que são Selectors?

**Selectors** são funções que:
1. Recebem o estado
2. Retornam uma parte ou derivação dele

### Seletores Básicos

```typescript
// selectors/cart.ts
import type { CartState } from './types';

// Seletores simples
export const selectItems = (state: CartState) => state.items;
export const selectTotal = (state: CartState) => state.total;

// Seletores derivados
export const selectItemCount = (state: CartState) => 
  state.items.reduce((sum, item) => sum + item.quantity, 0);

export const selectIsEmpty = (state: CartState) => 
  state.items.length === 0;

export const selectFormattedTotal = (state: CartState) => 
  `R$ ${state.total.toFixed(2).replace('.', ',')}`;
```

### Seletores Compostos

```typescript
// Selector que retorna um objeto com múltiplos valores
export const selectCartSummary = (state: CartState) => ({
  itemCount: state.items.length,
  totalQuantity: state.items.reduce((sum, i) => sum + i.quantity, 0),
  total: state.total,
  formattedTotal: `R$ ${state.total.toFixed(2)}`,
  isEmpty: state.items.length === 0
});

// Uso
const summary = selectCartSummary(cartStore.getState());
console.log(summary.formattedTotal); // "R$ 150.00"
```

### Seletores com Parâmetros

```typescript
// Selector que recebe parâmetros externos
export const selectItemById = (id: string) => (state: CartState) =>
  state.items.find(item => item.id === id);

export const selectItemsByCategory = (category: string) => (state: CartState) =>
  state.items.filter(item => item.category === category);

// Uso
const item = selectItemById('abc123')(cartStore.getState());
const electronics = selectItemsByCategory('electronics')(cartStore.getState());
```

### Usando Selectors com React

```tsx
import { useStore } from 'controllex/react';
import { cartStore } from './stores/cart';
import { 
  selectItemCount, 
  selectFormattedTotal,
  selectItemsByCategory 
} from './selectors/cart';

function CartBadge() {
  // Selector simples
  const itemCount = useStore(cartStore, selectItemCount);
  return <span className="badge">{itemCount}</span>;
}

function CartTotal() {
  // Selector que formata
  const total = useStore(cartStore, selectFormattedTotal);
  return <span>{total}</span>;
}

function ElectronicsSection() {
  // Selector com parâmetro - cuidado com performance!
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

## 🔄 Padrões Comuns

### Action Creators

Encapsule atualizações de estado em funções:

```typescript
// actions/cart.ts
import { cartStore } from '../stores/cart';

export const addToCart = (product: Product, quantity = 1) => {
  cartStore.setState(state => {
    const existingIndex = state.items.findIndex(i => i.id === product.id);
    
    if (existingIndex >= 0) {
      // Produto já existe, atualizar quantidade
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
    
    // Produto novo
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

### Actions Assíncronas

Para operações que envolvem API:

```typescript
// actions/user.ts
import { userStore } from '../stores/user';

interface LoginCredentials {
  email: string;
  password: string;
}

export const loginUser = async (credentials: LoginCredentials) => {
  // 1. Indicar que está carregando
  userStore.setState({ 
    isLoading: true, 
    error: null 
  });
  
  try {
    // 2. Fazer a requisição
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    
    if (!response.ok) {
      throw new Error('Credenciais inválidas');
    }
    
    const user = await response.json();
    
    // 3. Sucesso! Atualizar estado
    userStore.setState({
      user,
      isLoading: false,
      isLoggedIn: true,
      error: null
    });
    
    return user;
    
  } catch (error) {
    // 4. Erro! Atualizar estado com erro
    userStore.setState({
      isLoading: false,
      error: error instanceof Error ? error.message : 'Erro desconhecido'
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

### Padrão Loading/Error State

Um padrão comum para lidar com dados assíncronos:

```typescript
// Tipo genérico para estado assíncrono
interface AsyncState<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
  lastUpdated: string | null;
}

// Store com estado assíncrono
const productsStore = createStore<AsyncState<Product[]>>({
  initialState: {
    data: null,
    isLoading: false,
    error: null,
    lastUpdated: null
  }
});

// Action para buscar dados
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
      error: 'Falha ao carregar produtos' 
    });
  }
};

// Uso em React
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

## 📘 TypeScript Avançado

### Tipagem de Store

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
      language: 'pt-BR',
      notifications: true
    },
    ui: {
      sidebarOpen: true,
      modals: []
    }
  }
});

// TypeScript garante tipagem correta!
appStore.setState({ user: { id: '1', name: 'John', email: 'j@e.com' } }); // ✓
appStore.setState({ user: { id: '1' } }); // ✗ Faltam propriedades
appStore.setState({ invalid: true }); // ✗ Propriedade não existe
```

### Tipagem de Selectors

```typescript
import type { Selector } from 'controllex';
import type { AppState, User } from './types';

// Selector tipado
const selectUser: Selector<AppState, User | null> = 
  (state) => state.user;

const selectTheme: Selector<AppState, 'light' | 'dark'> = 
  (state) => state.settings.theme;

const selectIsLoggedIn: Selector<AppState, boolean> = 
  (state) => state.user !== null;

// Selector com valor derivado
const selectUserDisplayName: Selector<AppState, string> = 
  (state) => state.user?.name ?? 'Visitante';
```

### Hooks Tipados

```typescript
import { createStoreHook } from 'controllex/react';
import { appStore } from './store';

// Cria um hook já tipado para a store
export const useAppStore = createStoreHook(appStore);

// Uso - TypeScript sabe exatamente o que esperar
function Profile() {
  // TypeScript sabe que 'user' é User | null
  const user = useAppStore(s => s.user);
  
  // TypeScript sabe que 'theme' é 'light' | 'dark'
  const theme = useAppStore(s => s.settings.theme);
  
  return (
    <div className={`profile--${theme}`}>
      {user ? <span>{user.name}</span> : <span>Não logado</span>}
    </div>
  );
}
```

---

## 📋 Resumo

| Conceito | Quando usar |
|----------|-------------|
| **Slices** | Organizar estado em módulos relacionados |
| **Múltiplas Stores** | Separar domínios de dados |
| **Persistência** | Salvar dados entre sessões |
| **Selectors** | Extrair e derivar dados do estado |
| **Action Creators** | Encapsular lógica de atualização |
| **Async Actions** | Lidar com APIs e operações assíncronas |

---

## 🚀 Próximos Passos

- **[Adaptadores](./adapters.md)** — Como usar com React, Vue e Angular
- **[API Reference](../../API_CONTRACT.md)** — Documentação completa da API

---

<p align="center">
  <a href="./beginner-guide.md">← Guia para Iniciantes</a> | <a href="./adapters.md">Próximo: Adaptadores →</a>
</p>
