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

```
┌──────────────────────────────────────────────┐
│                   STORE                       │
│  ┌────────────────────────────────────────┐  │
│  │              SEU ESTADO                 │  │
│  │  • Usuário logado                       │  │
│  │  • Lista de produtos                    │  │
│  │  • Itens no carrinho                    │  │
│  │  • Preferências (tema, idioma)          │  │
│  └────────────────────────────────────────┘  │
└──────────────────────────────────────────────┘
     ▲                          │
     │ setState()               │ getState()
     │                          ▼
┌─────────┐  ┌─────────┐  ┌─────────┐
│ Comp A  │  │ Comp B  │  │ Comp C  │
└─────────┘  └─────────┘  └─────────┘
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
Store → setState → getState

Simples assim! ✨
```

### Comparação Detalhada

#### vs. Redux

| Aspecto | Redux | ControlleX |
|---------|-------|------------|
| Boilerplate | Alto (actions, reducers, store setup) | Baixo (apenas createStore) |
| Curva de aprendizado | Íngreme | Suave |
| Tempo até primeira feature | Horas | Minutos |
| Bundle size | ~7kb | ~2kb |
| TypeScript | Configuração manual | Automático |

#### vs. Zustand

| Aspecto | Zustand | ControlleX |
|---------|---------|------------|
| Estilo de API | Objeto único | Métodos da store |
| Slices | Manual | `createSlice` incluso |
| Persistência | Plugin externo | Incluído |

#### vs. Context API

| Aspecto | Context | ControlleX |
|---------|---------|------------|
| Re-renders | Todos os consumidores | Apenas se o dado selecionado mudar |
| DevTools | Nenhum | Planejado |
| Persistência | Manual | Incluído |

---

## 📊 Dois Níveis de Uso

ControlleX foi projetado para crescer com você:

### Nível 1: Simples (Para Iniciantes e Apps Pequenos)

Perfeito para quem está começando ou para projetos menores:

```typescript
import { createStore } from 'controllex';

// 1. Crie uma store
const store = createStore({
  initialState: { 
    contador: 0,
    tema: 'claro'
  }
});

// 2. Leia
console.log(store.getState().contador); // 0

// 3. Atualize
store.setState({ contador: 1 });

// 4. Seja notificado de mudanças
store.subscribe(() => {
  console.log('Mudou!', store.getState());
});
```

**É isso!** Você já sabe o suficiente para usar ControlleX em projetos reais.

### Nível 2: Organizado (Para Apps Maiores)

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

// Adicione persistência
persist(store, { key: 'minha-app' });
```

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
