# Conceitos Fundamentais

Este guia explica os conceitos essenciais do ControlleX. Entender esses fundamentos é crucial para usar a biblioteca de forma eficiente.

---

## 🧠 O que você vai aprender

Antes de escrever qualquer código, vamos entender os três pilares do ControlleX:

| Conceito | O que é | Analogia |
|----------|---------|----------|
| **Store** | O container dos seus dados | Uma gaveta de arquivos |
| **State** | Os dados em si | Os documentos dentro da gaveta |
| **Subscriptions** | Notificações de mudanças | Um alarme quando alguém abre a gaveta |

---

## 📦 A Store (Loja/Armazém)

### O que é uma Store?

A **Store** é o coração do ControlleX. É um **objeto que contém todo o estado** da sua aplicação (ou parte dele).

Pense na Store como um **cofre inteligente**:
- Você pode **guardar** coisas nele
- Você pode **ver** o que está guardado
- Ele **avisa** quando algo muda

### Criando uma Store

```typescript
import { createStore } from 'controllex';

// Crie uma store para dados do usuário
const userStore = createStore({
  initialState: {
    nome: '',
    email: '',
    idade: 0,
    estaLogado: false
  }
});
```

**O que está acontecendo aqui?**

1. Importamos a função `createStore` do ControlleX
2. Chamamos `createStore()` passando um objeto de configuração
3. O `initialState` define os valores iniciais do nosso estado
4. A função retorna uma **store** pronta para usar

### Por que "Store" e não apenas variáveis?

Você poderia usar variáveis simples:

```typescript
// ❌ Abordagem ingênua
let usuario = {
  nome: '',
  estaLogado: false
};

// Problema: como sua UI sabe quando 'usuario' muda?
usuario.nome = 'Maria'; // A tela não atualiza automaticamente!
```

A Store resolve esse problema:

```typescript
// ✅ Com ControlleX
const userStore = createStore({
  initialState: { nome: '', estaLogado: false }
});

// Agora você pode "ouvir" mudanças
userStore.subscribe(() => {
  console.log('Algo mudou! Atualizando tela...');
});

userStore.setState({ nome: 'Maria' }); // ✅ Notifica todos os ouvintes!
```

---

## 📋 O State (Estado)

### O que é State?

**State** (estado) é simplesmente um **objeto JavaScript comum** que contém seus dados:

```typescript
// Este é um "estado" - apenas dados
{
  nome: 'João',
  email: 'joao@email.com',
  idade: 28,
  estaLogado: true,
  configuracoes: {
    tema: 'escuro',
    idioma: 'pt-BR'
  }
}
```

### Lendo o Estado

Use `getState()` para **ver** o estado atual:

```typescript
const store = createStore({
  initialState: { contador: 0, nome: 'App' }
});

// Leia o estado completo
const estado = store.getState();
console.log(estado); // { contador: 0, nome: 'App' }

// Leia valores específicos
console.log(store.getState().contador); // 0
console.log(store.getState().nome);     // 'App'
```

**Importante:**
- `getState()` é **síncrono** — retorna imediatamente
- Ele sempre retorna o **estado mais recente**
- O estado retornado é **read-only** — não modifique diretamente!

### Atualizando o Estado

Use `setState()` para **modificar** o estado:

```typescript
// Método 1: Passar um objeto parcial
store.setState({ contador: 5 });
// Resultado: { contador: 5, nome: 'App' }

// Método 2: Passar uma função (quando precisa do valor atual)
store.setState(estadoAtual => ({
  contador: estadoAtual.contador + 1
}));
// Resultado: { contador: 6, nome: 'App' }
```

**Entendendo a diferença:**

| Quando usar | Método |
|-------------|--------|
| Sei exatamente o novo valor | `setState({ chave: valor })` |
| Preciso do valor atual para calcular | `setState(estado => ({ chave: estado.chave + 1 }))` |

### ⚠️ Regra de Ouro: Imutabilidade

Nunca modifique o estado diretamente. Sempre crie **novos objetos**:

```typescript
// ❌ ERRADO: Mutação direta
store.setState(estado => {
  estado.lista.push('novo item');  // NÃO FAÇA ISSO!
  return estado;
});

// ✅ CORRETO: Criar novo array
store.setState(estado => ({
  lista: [...estado.lista, 'novo item']
}));
```

**Por que isso é importante?**

1. **Previsibilidade**: Você sempre sabe o que mudou
2. **Performance**: O React (e outros frameworks) pode detectar mudanças facilmente
3. **Debug**: Você pode ver o histórico de estados
4. **Undo/Redo**: Possibilidade de voltar estados anteriores

### Exemplos de Atualizações Imutáveis

#### Arrays

```typescript
const estado = { itens: ['a', 'b', 'c'] };

// Adicionar item
{ itens: [...estado.itens, 'd'] }

// Remover item
{ itens: estado.itens.filter(i => i !== 'b') }

// Modificar item
{ itens: estado.itens.map(i => i === 'b' ? 'B' : i) }
```

#### Objetos

```typescript
const estado = { 
  usuario: { nome: 'João', idade: 25 },
  config: { tema: 'claro' }
};

// Atualizar propriedade aninhada
{ 
  usuario: { ...estado.usuario, idade: 26 }
}

// Atualizar múltiplas propriedades
{
  usuario: { ...estado.usuario, nome: 'Maria', idade: 30 }
}
```

---

## 🔔 Subscriptions (Assinaturas)

### O que são Subscriptions?

**Subscriptions** (ou assinaturas) são a forma de **"ouvir"** mudanças no estado. Quando o estado muda, todos os ouvintes são notificados.

### Analogia do Mundo Real

Pense em um **canal do YouTube**:

| YouTube | ControlleX |
|---------|------------|
| Você se **inscreve** no canal | Você chama `subscribe()` |
| Quando há vídeo novo, você é **notificado** | Quando o estado muda, sua função é chamada |
| Você pode **cancelar** a inscrição | A função `subscribe()` retorna uma função para cancelar |

### Usando Subscribe

```typescript
const store = createStore({
  initialState: { contador: 0 }
});

// Inscrever-se para mudanças
const cancelar = store.subscribe(() => {
  const estado = store.getState();
  console.log('O contador agora é:', estado.contador);
});

// Causar mudanças (vai chamar o listener)
store.setState({ contador: 1 }); // Log: "O contador agora é: 1"
store.setState({ contador: 2 }); // Log: "O contador agora é: 2"

// Quando não precisar mais, cancele
cancelar();

// Isso não vai mais logar (já cancelamos)
store.setState({ contador: 3 });
```

### Por que precisamos cancelar?

Cancelar subscriptions é crucial para evitar **memory leaks** (vazamentos de memória):

```typescript
// Em um componente React, por exemplo:
function MeuComponente() {
  useEffect(() => {
    // Ao montar o componente, inscreva-se
    const cancelar = store.subscribe(() => {
      // Atualizar algo...
    });

    // Ao desmontar, cancele a inscrição!
    return () => {
      cancelar(); // Importante para evitar vazamentos
    };
  }, []);
}
```

### Múltiplas Subscriptions

Você pode ter quantas inscrições quiser:

```typescript
// Header vai reagir a mudanças
const cancelar1 = store.subscribe(() => {
  atualizarHeader(store.getState());
});

// Sidebar também
const cancelar2 = store.subscribe(() => {
  atualizarSidebar(store.getState());
});

// Logger para debug
const cancelar3 = store.subscribe(() => {
  console.log('[DEBUG]', store.getState());
});

// Quando o estado muda, TODOS são notificados
store.setState({ ... }); // Chama os 3 listeners
```

---

## 🎯 Selectors (Seletores)

### O que são Selectors?

**Selectors** são funções que **extraem** pedaços específicos do estado:

```typescript
// Estado completo
const estado = {
  usuario: { nome: 'Maria', idade: 30 },
  carrinho: { itens: [...], total: 150.00 },
  ui: { tema: 'escuro', menuAberto: true }
};

// Selectors: funções que pegam partes específicas
const selecionarUsuario = (estado) => estado.usuario;
const selecionarNome = (estado) => estado.usuario.nome;
const selecionarTema = (estado) => estado.ui.tema;
const selecionarTotalCarrinho = (estado) => estado.carrinho.total;

// Uso
const nome = selecionarNome(store.getState()); // 'Maria'
```

### Por que usar Selectors?

#### 1. Encapsulamento

Se a estrutura do estado mudar, você só precisa atualizar o selector:

```typescript
// Antes
const selecionarNome = (estado) => estado.usuario.nome;

// Depois (estrutura mudou)
const selecionarNome = (estado) => estado.auth.user.profile.nome;

// Os componentes que usam selecionarNome() NÃO precisam mudar!
```

#### 2. Dados Derivados

Calcule valores baseados no estado:

```typescript
// Contar notificações não lidas
const selecionarNaoLidas = (estado) => 
  estado.notificacoes.filter(n => !n.lida).length;

// Verificar se carrinho está vazio
const selecionarCarrinhoVazio = (estado) => 
  estado.carrinho.itens.length === 0;

// Formatar valor monetário
const selecionarTotalFormatado = (estado) => 
  `R$ ${estado.carrinho.total.toFixed(2)}`;
```

#### 3. Performance (com React)

O adapter React usa selectors para **evitar re-renders desnecessários**:

```tsx
// ❌ Re-renderiza quando QUALQUER coisa muda
function Componente() {
  const estado = useStore(store);
  return <div>{estado.contador}</div>;
}

// ✅ Só re-renderiza quando 'contador' muda
function Componente() {
  const contador = useStore(store, estado => estado.contador);
  return <div>{contador}</div>;
}
```

---

## 🔄 Fluxo de Dados

O ControlleX segue um fluxo de dados **unidirecional** e previsível:

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│  ┌─────────┐    setState()    ┌─────────┐              │
│  │  AÇÃO   │ ───────────────► │  STORE  │              │
│  │(evento) │                  │ (dados) │              │
│  └─────────┘                  └────┬────┘              │
│       ▲                            │                   │
│       │                            │ subscribe()       │
│       │                            │ notifica          │
│       │                            ▼                   │
│       │                      ┌─────────┐              │
│       │                      │  VIEW   │              │
│       │                      │ (React) │              │
│       └──────────────────────┴─────────┘              │
│            User clicks                                 │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Passo a Passo

1. **Usuário** clica em um botão (ou outra ação)
2. **View** chama `setState()` para atualizar dados
3. **Store** atualiza o estado internamente
4. **Store** notifica todos os subscribers
5. **View** recebe notificação e re-renderiza
6. **Usuário** vê a interface atualizada

### Exemplo Completo

```typescript
// 1. Criar a store
const store = createStore({
  initialState: { likes: 0 }
});

// 2. Função para renderizar
function render() {
  document.getElementById('likes').textContent = 
    `❤️ ${store.getState().likes} curtidas`;
}

// 3. Inscrever-se para atualizações
store.subscribe(render);

// 4. Renderizar estado inicial
render();

// 5. Conectar evento do usuário
document.getElementById('btn-like').onclick = () => {
  // Usuário clicou → atualizar estado
  store.setState(s => ({ likes: s.likes + 1 }));
  // subscribe() vai chamar render() automaticamente!
};
```

---

## 📐 Boas Práticas

### 1. Mantenha o Estado Plano (Flat)

```typescript
// ✅ BOM: Estrutura plana
{
  usuarios: { '1': { nome: 'Ana' }, '2': { nome: 'Bob' } },
  posts: { '1': { titulo: 'Olá', autorId: '1' } },
  usuarioAtualId: '1'
}

// ❌ EVITE: Aninhamento profundo
{
  usuarioAtual: {
    perfil: {
      configuracoes: {
        aparencia: {
          tema: { cor: 'azul' }
        }
      }
    }
  }
}
```

### 2. Uma Store por Domínio

```typescript
// ✅ BOM: Separar por domínio
const userStore = createStore({ ... });   // Dados do usuário
const cartStore = createStore({ ... });   // Dados do carrinho
const uiStore = createStore({ ... });     // Estado da UI

// ❌ EVITE: Micro-stores demais
const nomeStore = createStore({ ... });
const emailStore = createStore({ ... });
const idadeStore = createStore({ ... });
// Confuso e difícil de manter
```

### 3. Normalize Dados Relacionados

```typescript
// ✅ BOM: Normalizado (como um banco de dados)
{
  usuarios: {
    '1': { id: '1', nome: 'Alice' },
    '2': { id: '2', nome: 'Bob' }
  },
  posts: {
    '1': { id: '1', titulo: 'Post', autorId: '1' }
  }
}

// ❌ EVITE: Dados duplicados
{
  posts: [
    { titulo: 'Post 1', autor: { id: '1', nome: 'Alice' } },
    { titulo: 'Post 2', autor: { id: '1', nome: 'Alice' } } // duplicado!
  ]
}
```

---

## 📖 Resumo

| Conceito | O que é | Método |
|----------|---------|--------|
| **Store** | Container central de dados | `createStore()` |
| **State** | Os dados em si (objeto JS) | `getState()` |
| **Atualização** | Modificar o estado | `setState()` |
| **Subscription** | Ouvir mudanças | `subscribe()` |
| **Selector** | Extrair parte do estado | Função pura |

---

## 🚀 Próximos Passos

Agora que você entende os conceitos, vamos colocá-los em prática!

- **[Guia para Iniciantes](./beginner-guide.md)** — Tutorial prático passo a passo
- **[Uso Avançado](./advanced-usage.md)** — Slices, plugins e padrões

---

<p align="center">
  <a href="./introduction.md">← Introdução</a> | <a href="./beginner-guide.md">Próximo: Guia para Iniciantes →</a>
</p>
