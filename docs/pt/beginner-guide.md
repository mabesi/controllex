# Guia para Iniciantes

Bem-vindo ao tutorial prático do ControlleX! 🎉

Este guia vai te levar do zero até ter uma aplicação funcionando com gerenciamento de estado.

---

## 🎯 O que você vai construir

Ao final deste guia, você terá criado:
- Uma store funcional
- Funções para ler e atualizar dados
- Assinaturas que reagem a mudanças
- Um contador completo com React

**Tempo estimado:** 20 minutos

---

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter:

- ✅ Conhecimento básico de JavaScript/TypeScript
- ✅ Node.js instalado (versão 16 ou superior)
- ✅ Um editor de código (VS Code recomendado)
- ✅ Leu a [Introdução](./introduction.md) e [Conceitos Fundamentais](./core-concepts.md)

---

## Passo 1: Instalação

Primeiro, vamos instalar o ControlleX no seu projeto:

```bash
npm install controllex
```

**O que acontece aqui?**

- O npm baixa o pacote `controllex` do registro npm
- Adiciona como dependência no seu `package.json`
- Você já pode começar a usar!

Se você está criando um novo projeto do zero:

```bash
# Criar novo projeto
mkdir meu-primeiro-app
cd meu-primeiro-app
npm init -y

# Instalar ControlleX
npm install controllex
```

---

## Passo 2: Crie sua Primeira Store

Agora vamos criar uma store simples. Crie um arquivo chamado `store.ts`:

```typescript
// store.ts
import { createStore } from 'controllex';

// Primeiro, definimos o "formato" do nosso estado
// Isso é opcional em JavaScript, mas altamente recomendado em TypeScript
interface ContadorState {
  valor: number;
  ultimaAtualizacao: string | null;
}

// Agora criamos a store com um estado inicial
export const contadorStore = createStore<ContadorState>({
  initialState: {
    valor: 0,
    ultimaAtualizacao: null
  }
});
```

### 🔍 Entendendo cada parte:

| Linha | O que faz |
|-------|-----------|
| `import { createStore }` | Importa a função de criação de stores |
| `interface ContadorState` | Define a estrutura dos dados (TypeScript) |
| `createStore<ContadorState>()` | Cria uma store tipada |
| `initialState: { ... }` | Define os valores iniciais |
| `export const contadorStore` | Exporta para usar em outros arquivos |

### ✨ O que você ganhou?

Com essa única linha de código, você agora tem:

- Um container centralizado para seus dados
- Métodos para ler (`getState`)
- Métodos para atualizar (`setState`)
- Sistema de notificações (`subscribe`)
- Tipagem completa para autocomplete

---

## Passo 3: Lendo o Estado

Agora vamos ler os dados da store:

```typescript
// main.ts
import { contadorStore } from './store';

// Ler o estado completo
const estado = contadorStore.getState();
console.log(estado);
// Saída: { valor: 0, ultimaAtualizacao: null }

// Ler valores específicos
const valorAtual = contadorStore.getState().valor;
console.log('Contador:', valorAtual);
// Saída: Contador: 0

// Você pode ler quantas vezes quiser
console.log(contadorStore.getState().ultimaAtualizacao);
// Saída: null
```

### 🔍 Entendendo `getState()`:

| Característica | Descrição |
|---------------|-----------|
| **Síncrono** | Retorna imediatamente, sem callbacks ou Promises |
| **Sempre atualizado** | Retorna o estado mais recente |
| **Somente leitura** | O objeto retornado não deve ser modificado diretamente |
| **Sem efeitos colaterais** | Chamar `getState()` não muda nada |

---

## Passo 4: Atualizando o Estado

Existem **duas formas** de atualizar o estado:

### Forma 1: Objeto Parcial (quando você sabe o novo valor)

```typescript
// Atualizar apenas o 'valor'
contadorStore.setState({ valor: 5 });

console.log(contadorStore.getState().valor);
// Saída: 5

// Atualizar múltiplas propriedades
contadorStore.setState({ 
  valor: 10,
  ultimaAtualizacao: new Date().toISOString()
});
```

### Forma 2: Função Atualizadora (quando precisa do valor atual)

```typescript
// Incrementar baseado no valor atual
contadorStore.setState(estadoAtual => ({
  valor: estadoAtual.valor + 1
}));

// Decrementar
contadorStore.setState(estadoAtual => ({
  valor: estadoAtual.valor - 1
}));

// Atualização condicional
contadorStore.setState(estadoAtual => ({
  valor: estadoAtual.valor >= 0 ? estadoAtual.valor - 1 : 0
}));
```

### 📊 Quando usar cada forma?

| Situação | Forma | Exemplo |
|----------|-------|---------|
| Sei exatamente o novo valor | Objeto | `setState({ valor: 100 })` |
| Preciso incrementar/decrementar | Função | `setState(s => ({ valor: s.valor + 1 }))` |
| Lógica condicional | Função | `setState(s => ({ valor: s.valor > 0 ? s.valor - 1 : 0 }))` |
| Resetar para valor fixo | Objeto | `setState({ valor: 0 })` |

---

## Passo 5: Inscrevendo-se para Mudanças

O poder real do ControlleX está nas **subscriptions**. Elas permitem que você **reaja** quando o estado muda:

```typescript
// Criar uma subscription
const cancelar = contadorStore.subscribe(() => {
  const estado = contadorStore.getState();
  console.log('🔔 Estado mudou!');
  console.log('   Valor atual:', estado.valor);
});

// Agora, qualquer setState vai disparar o callback
contadorStore.setState({ valor: 1 });
// Log: 🔔 Estado mudou!
// Log:    Valor atual: 1

contadorStore.setState({ valor: 2 });
// Log: 🔔 Estado mudou!
// Log:    Valor atual: 2

// Quando não precisar mais, cancele a subscription
cancelar();

// Isso não vai mais disparar o callback
contadorStore.setState({ valor: 3 });
// (Nenhum log)
```

### 🔍 Entendendo Subscriptions:

```mermaid
flowchart TD
    A[setState chamado] --> B[Store]
    B --> C["Notifica todos os subscribers"]
    C --> D[subscriber1]
    C --> E[subscriber2]
    C --> F[...]
```

### ⚠️ Importante: Sempre cancele suas subscriptions!

```typescript
// ❌ PROBLEMA: Subscription nunca cancelada (memory leak)
function iniciar() {
  store.subscribe(() => {
    // código...
  });
}
// Cada chamada de iniciar() cria uma nova subscription!

// ✅ SOLUÇÃO: Armazenar e cancelar quando necessário
let cancelar: (() => void) | null = null;

function iniciar() {
  // Cancelar subscription anterior, se existir
  cancelar?.();
  
  // Criar nova subscription
  cancelar = store.subscribe(() => {
    // código...
  });
}

function parar() {
  cancelar?.();
  cancelar = null;
}
```

---

## Passo 6: Organizando com Actions

À medida que sua aplicação cresce, é uma boa prática organizar as atualizações de estado em **funções separadas**. Chamamos essas funções de "actions" (ações):

```typescript
// actions.ts
import { contadorStore } from './store';

/**
 * Incrementa o contador em 1
 */
export const incrementar = () => {
  contadorStore.setState(estado => ({
    valor: estado.valor + 1,
    ultimaAtualizacao: new Date().toISOString()
  }));
};

/**
 * Decrementa o contador em 1 (mínimo: 0)
 */
export const decrementar = () => {
  contadorStore.setState(estado => ({
    valor: Math.max(0, estado.valor - 1),
    ultimaAtualizacao: new Date().toISOString()
  }));
};

/**
 * Reseta o contador para zero
 */
export const resetar = () => {
  contadorStore.setState({
    valor: 0,
    ultimaAtualizacao: new Date().toISOString()
  });
};

/**
 * Incrementa por um valor específico
 */
export const incrementarPor = (quantidade: number) => {
  contadorStore.setState(estado => ({
    valor: estado.valor + quantidade,
    ultimaAtualizacao: new Date().toISOString()
  }));
};
```

### ✨ Benefícios de usar Actions:

| Benefício | Descrição |
|-----------|-----------|
| **Reusabilidade** | Use a mesma lógica em vários lugares |
| **Testabilidade** | Fácil de testar de forma isolada |
| **Organização** | Toda lógica de estado em um lugar |
| **Documentação** | Nomes descritivos explicam o que cada ação faz |

### Usando as Actions:

```typescript
// main.ts
import { incrementar, decrementar, resetar, incrementarPor } from './actions';

incrementar();        // valor: 1
incrementar();        // valor: 2
decrementar();        // valor: 1
incrementarPor(10);   // valor: 11
resetar();            // valor: 0
```

---

## Passo 7: Usando com React

Agora vamos ver como usar ControlleX em uma aplicação React real!

### Primeiro, certifique-se de ter React instalado:

```bash
npm install react react-dom
```

### Criando componentes:

```tsx
// Counter.tsx
import { useStore } from 'controllex/react';
import { contadorStore } from './store';
import { incrementar, decrementar, resetar } from './actions';

export function Counter() {
  // useStore conecta seu componente à store
  // O segundo parâmetro (selector) diz qual parte do estado você quer
  const valor = useStore(contadorStore, estado => estado.valor);
  const ultimaAtualizacao = useStore(contadorStore, estado => estado.ultimaAtualizacao);

  return (
    <div style={{ textAlign: 'center', padding: '2rem' }}>
      <h1>🔢 Contador</h1>
      
      {/* Mostra o valor atual */}
      <div style={{ fontSize: '4rem', margin: '1rem 0' }}>
        {valor}
      </div>
      
      {/* Botões para controlar */}
      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
        <button onClick={decrementar}>➖ Diminuir</button>
        <button onClick={resetar}>🔄 Resetar</button>
        <button onClick={incrementar}>➕ Aumentar</button>
      </div>
      
      {/* Mostra quando foi atualizado */}
      {ultimaAtualizacao && (
        <p style={{ marginTop: '1rem', opacity: 0.6, fontSize: '0.875rem' }}>
          Última atualização: {new Date(ultimaAtualizacao).toLocaleTimeString()}
        </p>
      )}
    </div>
  );
}
```

### 🔍 Entendendo o `useStore`:

```tsx
const valor = useStore(contadorStore, estado => estado.valor);
//    ▲            ▲                      ▲
//    │            │                      │
//    │            │                      └── Selector: qual parte pegar
//    │            └── Store: de onde pegar
//    └── Valor retornado pelo selector
```

**Por que usar um selector?**

O selector (função `estado => estado.valor`) garante que o componente só re-renderize quando aquela parte específica do estado mudar.

```tsx
// ❌ Re-renderiza quando QUALQUER propriedade muda
const estado = useStore(contadorStore);

// ✅ Só re-renderiza quando 'valor' muda
const valor = useStore(contadorStore, s => s.valor);
```

### Componente App:

```tsx
// App.tsx
import { Counter } from './Counter';

export function App() {
  return (
    <main>
      <Counter />
    </main>
  );
}
```

---

## Passo 8: Adicionando Persistência

Quer que o contador lembre do valor mesmo depois de fechar o navegador? Use o plugin de persistência:

```typescript
// store.ts
import { createStore } from 'controllex';
import { persist } from 'controllex/plugins';

interface ContadorState {
  valor: number;
  ultimaAtualizacao: string | null;
}

// Primeiro, crie a store "normal"
const store = createStore<ContadorState>({
  initialState: {
    valor: 0,
    ultimaAtualizacao: null
  }
});

// Depois, aplique a persistência
export const contadorStore = persist(store, {
  key: 'meu-contador'  // Chave única no localStorage
});

// Agora o estado é salvo automaticamente!
```

### 🔍 O que acontece por baixo dos panos:

```mermaid
flowchart TD
    A["setState({ valor: 5 })"] --> B[Store]
    B -->|"Mudou? Salva!"| C[localStorage]
    C -->|"key: meu-contador"| D["{ valor: 5, ... }"]
    
    E[Reload da Página] --> F["Estado restaurado automaticamente ✨"]
```

**Como funciona:**
- Quando você chama `setState()`, a store salva no localStorage automaticamente
- Quando a página recarrega, o estado é restaurado do localStorage

### Opções de Persistência:

```typescript
// Persistir apenas algumas propriedades
persist(store, {
  key: 'app-state',
  whitelist: ['valor']  // Só salva 'valor', ignora 'ultimaAtualizacao'
});

// Ignorar algumas propriedades
persist(store, {
  key: 'app-state',
  blacklist: ['ultimaAtualizacao']  // Salva tudo EXCETO 'ultimaAtualizacao'
});

// Usar sessionStorage (apaga quando fecha a aba)
persist(store, {
  key: 'session-state',
  storage: sessionStorage
});
```

---

## 🏆 Exemplo Completo

Aqui está tudo junto em um exemplo funcional:

### 📁 Estrutura de arquivos:

```
meu-app/
├── src/
│   ├── store.ts         # Definição da store
│   ├── actions.ts       # Funções de ação
│   ├── Counter.tsx      # Componente React
│   └── App.tsx          # Componente principal
├── package.json
└── tsconfig.json
```

### 📄 store.ts

```typescript
import { createStore } from 'controllex';
import { persist } from 'controllex/plugins';

export interface ContadorState {
  valor: number;
  historico: number[];
  ultimaAtualizacao: string | null;
}

const store = createStore<ContadorState>({
  initialState: {
    valor: 0,
    historico: [],
    ultimaAtualizacao: null
  }
});

export const contadorStore = persist(store, {
  key: 'contador-app',
  whitelist: ['valor', 'historico']
});
```

### 📄 actions.ts

```typescript
import { contadorStore } from './store';

export const incrementar = () => {
  contadorStore.setState(estado => ({
    valor: estado.valor + 1,
    historico: [...estado.historico, estado.valor + 1].slice(-10),
    ultimaAtualizacao: new Date().toISOString()
  }));
};

export const decrementar = () => {
  contadorStore.setState(estado => ({
    valor: Math.max(0, estado.valor - 1),
    historico: [...estado.historico, Math.max(0, estado.valor - 1)].slice(-10),
    ultimaAtualizacao: new Date().toISOString()
  }));
};

export const resetar = () => {
  contadorStore.setState({
    valor: 0,
    historico: [],
    ultimaAtualizacao: new Date().toISOString()
  });
};
```

### 📄 Counter.tsx

```tsx
import { useStore } from 'controllex/react';
import { contadorStore } from './store';
import { incrementar, decrementar, resetar } from './actions';

export function Counter() {
  const valor = useStore(contadorStore, s => s.valor);
  const historico = useStore(contadorStore, s => s.historico);
  const ultimaAtualizacao = useStore(contadorStore, s => s.ultimaAtualizacao);

  return (
    <div style={{ 
      textAlign: 'center', 
      padding: '2rem',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <h1 style={{ marginBottom: '0.5rem' }}>🔢 Contador</h1>
      <p style={{ color: '#666', marginTop: 0 }}>
        Com persistência e histórico
      </p>
      
      <div style={{ 
        fontSize: '5rem', 
        fontWeight: 'bold',
        margin: '1.5rem 0',
        color: '#333'
      }}>
        {valor}
      </div>
      
      <div style={{ 
        display: 'flex', 
        gap: '0.75rem', 
        justifyContent: 'center',
        marginBottom: '1.5rem'
      }}>
        <button 
          onClick={decrementar}
          style={{ padding: '0.75rem 1.5rem', fontSize: '1.1rem' }}
        >
          ➖ Diminuir
        </button>
        <button 
          onClick={resetar}
          style={{ padding: '0.75rem 1.5rem', fontSize: '1.1rem' }}
        >
          🔄 Resetar
        </button>
        <button 
          onClick={incrementar}
          style={{ padding: '0.75rem 1.5rem', fontSize: '1.1rem' }}
        >
          ➕ Aumentar
        </button>
      </div>
      
      {historico.length > 0 && (
        <div style={{ 
          background: '#f5f5f5', 
          padding: '1rem', 
          borderRadius: '8px',
          marginBottom: '1rem'
        }}>
          <strong>Histórico:</strong>{' '}
          {historico.join(' → ')}
        </div>
      )}
      
      {ultimaAtualizacao && (
        <p style={{ color: '#999', fontSize: '0.875rem' }}>
          Última atualização: {new Date(ultimaAtualizacao).toLocaleString()}
        </p>
      )}
      
      <p style={{ color: '#666', fontSize: '0.75rem', marginTop: '2rem' }}>
        💡 Dica: Feche e reabra a página. O valor será lembrado!
      </p>
    </div>
  );
}
```

---

## 🛡️ Proteções para Iniciantes

ControlleX inclui proteções embutidas para ajudá-lo a evitar erros comuns. Elas só aparecem no **modo de desenvolvimento** para ensinar boas práticas.

### Avisos no Modo Dev

Quando rodando em desenvolvimento (não produção), ControlleX vai avisar sobre:

| Aviso | O que Significa | Como Corrigir |
|-------|-----------------|---------------|
| setState direto com actions | Você usou `setState()` quando actions estão definidas | Use `store.actions.suaAction()` |
| Objeto de estado grande | Sua store tem muitas propriedades | Considere dividir em múltiplas stores |
| Versão do persist faltando | Persistência sem versão | Adicione `version: 1` na config |

### Exemplo: Usando Actions ao invés de setState

```typescript
// ⚠️ Isso gera um aviso quando actions estão definidas:
store.setState({ count: 5 });

// ✅ Use a action nomeada:
store.actions.setCount(5);
```

### Estado Congelado no Modo Dev

Em desenvolvimento, `getState()` retorna um **objeto congelado**. Isso ajuda a detectar mutações acidentais:

```typescript
const state = store.getState();

// ❌ Isso vai falhar no modo dev (o que é bom!)
state.count = 5; // Error: Cannot assign to read only property

// ✅ Use setState ou actions
store.actions.increment();
```

---

## ⚠️ Erros Comuns

### Erro 1: Mutar Estado Diretamente

```typescript
// ❌ ERRADO: Mutação direta
const state = store.getState();
state.count++; // Isso não vai funcionar e é má prática

// ✅ CORRETO: Use setState ou actions
store.setState({ count: store.getState().count + 1 });
// Ou melhor:
store.actions.increment();
```

### Erro 2: Esquecer de Cancelar Subscription

```typescript
// ❌ ERRADO: Memory leak!
useEffect(() => {
  store.subscribe(() => {
    console.log('Mudou');
  });
  // Faltando cleanup!
}, []);

// ✅ CORRETO: Limpar subscriptions
useEffect(() => {
  const cancelar = store.subscribe(() => {
    console.log('Mudou');
  });
  return () => cancelar(); // Limpar!
}, []);
```

### Erro 3: Criar Store Dentro de Componentes

```typescript
// ❌ ERRADO: Nova store a cada render!
function MeuComponente() {
  const store = createStore({ initialState: { count: 0 } });
  // ...
}

// ✅ CORRETO: Criar store fora do componente
const store = createStore({ initialState: { count: 0 } });

function MeuComponente() {
  const count = useStore(store, s => s.count);
  // ...
}
```

### Erro 4: Não Usar Selectors

```typescript
// ❌ ERRADO: Re-renderiza em QUALQUER mudança de estado
const state = useStore(store);
const count = state.count;

// ✅ CORRETO: Só re-renderiza quando count muda
const count = useStore(store, state => state.count);
```

### Erro 5: Lógica Assíncrona Fora de Actions

```typescript
// ❌ ERRADO: Async direto no setState
store.setState(async (state) => {
  const data = await fetch('/api/data'); // Isso não vai funcionar!
  return { data };
});

// ✅ CORRETO: Tratar async em funções de action
const store = createStore({
  initialState: { data: null, loading: false },
  actions: {
    async fetchData({ setState }) {
      setState({ loading: true });
      const response = await fetch('/api/data');
      const data = await response.json();
      setState({ data, loading: false });
    }
  }
});

store.actions.fetchData();
```

---

## 📋 Resumo do que você aprendeu

| Conceito | Código | Descrição |
|----------|--------|-----------|
| Criar Store | `createStore({ initialState, actions })` | Cria um container de dados |
| Ler Estado | `store.getState()` | Obtém os dados atuais |
| Atualizar Estado | `store.actions.*` ou `setState({ ... })` | Modifica os dados |
| Ouvir Mudanças | `store.subscribe(callback)` | Reage quando dados mudam |
| React Hook | `useStore(store, selector)` | Conecta React à store |
| Persistência | `persist(store, { key })` | Salva no localStorage |

---

## 🚀 Próximos Passos

Parabéns! 🎉 Você completou o guia para iniciantes!

Agora você pode:

1. **Praticar**: Construa um app de lista de tarefas
2. **Aprofundar**: Leia sobre [Uso Avançado](./advanced-usage.md)
3. **Explorar**: Veja os [Adaptadores](./adapters.md) para outros frameworks

### Desafio: Lista de Tarefas

Tente criar um app de lista de tarefas com:
- [ ] Adicionar novas tarefas
- [ ] Marcar como concluída
- [ ] Remover tarefas
- [ ] Filtrar (todas, ativas, concluídas)
- [ ] Persistência

---

<p align="center">
  <a href="./core-concepts.md">← Conceitos Fundamentais</a> | <a href="./advanced-usage.md">Próximo: Uso Avançado →</a>
</p>
