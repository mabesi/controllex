# Introdução ao ControlleX

Bem-vindo ao ControlleX! Este guia vai te apresentar a biblioteca e ajudá-lo a entender quando e por que usá-la.

---

## 🤔 O que é Gerenciamento de Estado?

Antes de falarmos sobre ControlleX, vamos entender um conceito fundamental: **estado** (state).

### O que é "Estado"?

**Estado** é simplesmente **dados que podem mudar ao longo do tempo** em sua aplicação.

Pense assim: quando você abre um aplicativo de lista de tarefas, o estado inclui:
- As tarefas que você criou
- Quais estão marcadas como concluídas
- O texto que você está digitando agora
- Se o modo escuro está ativado

Cada vez que você adiciona uma tarefa, marca algo como feito, ou altera qualquer configuração, você está **mudando o estado** da aplicação.

### Por que "Gerenciar" o Estado?

Em aplicações pequenas, gerenciar estado é fácil — você pode guardar tudo em variáveis. Mas conforme sua aplicação cresce, surgem problemas:

| Problema | Exemplo |
|----------|---------|
| **Onde está o dado?** | O nome do usuário está em qual arquivo? |
| **Quem pode mudar?** | Múltiplos componentes alteram o mesmo dado |
| **Como atualizar a tela?** | Quando o dado muda, a tela precisa refletir isso |
| **Sincronização** | Dois lugares da tela mostram dados diferentes |

**Gerenciamento de estado** é uma forma organizada de resolver esses problemas.

---

## 💡 O que é ControlleX?

**ControlleX** é uma biblioteca de gerenciamento de estado para aplicações JavaScript. Ela oferece uma forma simples e previsível de gerenciar os dados da sua aplicação.

### A Ideia Central

Imagine uma **caixa central** onde você guarda todos os dados importantes da sua aplicação:

```mermaid
flowchart TD
    subgraph STORE["STORE"]
        STATE["SEU ESTADO<br/>• Usuário logado<br/>• Lista de produtos<br/>• Itens no carrinho<br/>• Preferências"]
    end
    
    STORE ---|"getState()"| COMPA["Comp A"]
    STORE ---|"getState()"| COMPB["Comp B"]
    STORE ---|"getState()"| COMPC["Comp C"]
    
    COMPA ---|"setState()"| STORE
    COMPB ---|"setState()"| STORE
    COMPC ---|"setState()"| STORE
```

- **Qualquer parte** da aplicação pode **ler** os dados (`getState()`)
- **Qualquer parte** da aplicação pode **atualizar** os dados (`setState()`)
- **Todos são notificados** quando algo muda (`subscribe()`)

### Características Principais

| Característica | O que significa |
|---------------|-----------------|
| ✨ **API Simples** | Apenas 3 métodos para aprender |
| 🎯 **Previsível** | Mudanças explícitas, fácil de debugar |
| 📦 **Zero dependências** | JavaScript puro, sem inchaço |
| 🔌 **Agnóstico de framework** | Funciona com React, Vue, Angular ou vanilla JS |
| 💾 **Persistência incluída** | Salve estado no localStorage |
| 📘 **TypeScript first** | Tipagem completa e autocomplete |

---

## 🆚 Por que ControlleX e não outra biblioteca?

Existem várias soluções de gerenciamento de estado. Veja como ControlleX se compara:

### O Problema das Alternativas

| Solução | Problema |
|---------|----------|
| **Variáveis globais** | Difícil de rastrear, sem notificações de mudança |
| **Props drilling** | Passar dados por 10 níveis de componentes? 😱 |
| **Context API (React)** | Re-renderiza TODOS os consumidores a cada mudança |
| **Redux** | Curva de aprendizado íngreme, muito boilerplate |

### O que ControlleX Oferece

```
Redux:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Actions → Action Creators → Reducers → Store → Selectors → Connect

ControlleX:
━━━━━━━━━━━━━━━━━━━━
Store → actions → getState

Simples assim! ✨
```

---

## 🔴 Por que ControlleX NÃO é Redux

Muitos iniciantes perguntam: _"Devo aprender Redux ou ControlleX?"_

| Redux | ControlleX |
|-------|------------|
| Projetado para apps enterprise grandes | Projetado para todos os tamanhos |
| Curva de aprendizado íngreme | Curva de aprendizado suave |
| Muitos conceitos (actions, reducers, thunks, sagas) | Apenas estado e ações |
| Sistema de middleware poderoso | API simples e focada |
| Ótimas DevTools | DevTools em breve |

**A Diferença Chave:** Redux segue um fluxo de dados unidirecional estrito com action creators, reducers e selectors separados. ControlleX oferece a mesma previsibilidade com muito menos cerimônia.

```typescript
// Redux Toolkit: Ainda requer slices, reducers e dispatch
const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: state => { state.value += 1 },
  },
});
dispatch(counterSlice.actions.increment());

// ControlleX: Direto e simples
const store = createStore({
  initialState: { value: 0 },
  actions: {
    increment({ state, setState }) {
      setState({ value: state.value + 1 });
    }
  }
});
store.actions.increment();
```

---

## 🔵 Por que ControlleX NÃO é Zustand

Zustand é excelente! Então por que você escolheria ControlleX?

| Zustand | ControlleX |
|---------|------------|
| Define estado e setters em uma função | Ações explícitas separadas |
| API mínima | API mínima com proteções |
| Sem persistência embutida | Plugin de persistência incluso |
| Sem slices embutidos | createSlice incluso |

**A Diferença Chave:** Zustand expõe setters diretamente, o que pode levar a mutações de estado de qualquer lugar. ControlleX encoraja o uso de ações nomeadas, facilitando rastrear o que mudou e por quê.

---

## 🌐 Estado do Cliente vs Estado do Servidor

Este é um dos conceitos mais importantes no desenvolvimento web moderno!

### O que é Estado do Cliente?

**Estado do cliente** são dados que:
- Vivem apenas no navegador
- Não precisam ser buscados de um servidor
- São criados e gerenciados pelo cliente

**Exemplos:**
- Um modal está aberto ou fechado?
- Qual é a aba atualmente selecionada?
- Preferência de tema do usuário (claro/escuro)
- Valores de inputs de formulário
- Itens no carrinho de compras (antes do checkout)

### O que é Estado do Servidor?

**Estado do servidor** são dados que:
- Vêm de uma fonte externa (API, banco de dados)
- Podem estar "desatualizados" e precisam de atualização
- Devem ser sincronizados com o servidor

**Exemplos:**
- Perfil do usuário do banco de dados
- Lista de produtos da API
- Comentários em um post
- Resultados de busca

### ControlleX é apenas para Estado do Cliente!

| Use ControlleX para... | Use React Query/SWR para... |
|------------------------|----------------------------|
| ✅ Estado de UI (modais, tabs) | ✅ Respostas de API |
| ✅ Inputs de formulário | ✅ Dados em cache |
| ✅ Tema/preferências | ✅ Listas paginadas |
| ✅ Carrinho de compras | ✅ Scroll infinito |
| ✅ Status de autenticação | ✅ Atualizações em tempo real |

> **Regra de Ouro:** Se o dado vem de um servidor e precisa de cache/revalidação, use uma biblioteca de estado de servidor como React Query. Se é puramente estado de UI do cliente, use ControlleX.

---

## 📊 Três Níveis de Uso

ControlleX foi projetado para crescer com você:

### 🟢 Nível 1: Iniciante (Com Actions)

Perfeito para quem está começando ou para projetos menores:

```typescript
import { createStore } from 'controllex';

// Crie uma store com ações nomeadas
const store = createStore({
  initialState: { 
    contador: 0,
    tema: 'claro'
  },
  actions: {
    incrementar({ state, setState }) {
      setState({ contador: state.contador + 1 });
    },
    definirTema({ setState }, tema: string) {
      setState({ tema });
    }
  }
});

// Use ações (previsível e explícito)
store.actions.incrementar();
store.actions.definirTema('escuro');

// Leia o estado (retorna objeto congelado em dev mode)
console.log(store.getState().contador); // 1

// Inscreva-se para mudanças
store.subscribe(() => {
  console.log('Mudou!', store.getState());
});
```

**É isso!** Você já sabe o suficiente para usar ControlleX em projetos reais.

### 🟡 Nível 2: Avançado (Slices e Plugins)

Quando sua aplicação crescer, organize com Slices e Plugins:

```typescript
import { createSlice, createStore } from 'controllex';
import { persist } from 'controllex/plugins';

// Organize estado relacionado em "slices"
const userSlice = createSlice({
  name: 'user',
  initialState: { nome: '', logado: false },
  reducers: {
    login: (state, nome: string) => ({ ...state, nome, logado: true }),
    logout: (state) => ({ ...state, nome: '', logado: false }),
  }
});

// Crie a store
const store = createStore({
  initialState: userSlice.getInitialState()
});

// Adicione persistência com versão
persist(store, { key: 'minha-app', version: 1 });
```

### 🔴 Nível 3: Expert (Futuro)

- Padrões SSR
- Factories de store
- Adaptadores de framework customizados

---

## ✅ Quando Usar ControlleX

### Boa escolha para:

✅ Aplicações pequenas a médias  
✅ Times que querem simplicidade  
✅ Projetos migrando de Redux (menos código)  
✅ Iniciantes aprendendo gerenciamento de estado  
✅ MVPs e protótipos rápidos  
✅ Qualquer projeto que valorize código limpo

### Considere alternativas se:

⚠️ Você precisa de middleware complexo (considere Redux)  
⚠️ Já está feliz com sua solução atual  
⚠️ Sua aplicação tem estado mínimo compartilhado

---

## 🚀 Vamos Começar!

Agora que você entende o que é ControlleX e quando usá-lo, vamos aprofundar:

### Próximos Passos Recomendados

| Passo | Documento | Tempo estimado |
|-------|-----------|----------------|
| 1 | [Conceitos Fundamentais](./core-concepts.md) | 10 min |
| 2 | [Guia para Iniciantes](./beginner-guide.md) | 20 min |
| 3 | [Uso Avançado](./advanced-usage.md) | 15 min |
| 4 | [Adaptadores](./adapters.md) | 10 min |

### Quer pular direto para o código?

Se você aprende melhor fazendo, vá direto para o [Guia para Iniciantes](./beginner-guide.md) e construa seu primeiro app!

---

## 📖 Resumo

| Conceito | Descrição |
|----------|-----------|
| **Estado** | Dados que mudam ao longo do tempo na sua aplicação |
| **Store** | O "container" central que guarda seu estado |
| **ControlleX** | Biblioteca simples para gerenciar estado |
| **getState()** | Função para ler o estado atual |
| **setState()** | Função para atualizar o estado |
| **subscribe()** | Função para ser notificado de mudanças |

---

<p align="center">
  <a href="./index.md">← Voltar ao Índice</a> | <a href="./core-concepts.md">Próximo: Conceitos Fundamentais →</a>
</p>
