# 🔗 ControlleX Social

A mini social network demonstrating [ControlleX](https://github.com/mabesi/controllex) state management in action.

🇧🇷 [Leia em Português](#-versão-em-português)

---

## ✨ Features

- 📱 **Posts, Comments & Likes** — Full social interaction system
- 🌐 **Bilingual** — Content in English and Portuguese with language filter
- 🌙 **Theme Toggle** — Light and dark mode with persistence
- 👥 **User Profiles** — View other users' profiles by clicking their avatar
- 💬 **Real-time Updates** — All state changes reflected instantly
- 💾 **Persistence** — Data survives page refreshes via localStorage

---

## 🚀 Quick Start

```bash
# From the project root
cd example

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 👥 Demo Users

| Avatar | Name | Username | Language | Role |
|--------|------|----------|----------|------|
| 👩‍💻 | Alice Chen | `alice` | 🇺🇸 EN | State Expert |
| 👨‍🔧 | Bob Miller | `bob` | 🇺🇸 EN | React Developer |
| 👩‍🎓 | Carol Johnson | `carol` | 🇺🇸 EN | Beginner |
| 👨‍💻 | Lucas Oliveira | `lucas` | 🇧🇷 PT | Dev Frontend |
| 👩‍🚀 | Marina Costa | `marina` | 🇧🇷 PT | Tech Lead |
| 🧑‍💻 | Pedro Henrique | `pedro` | 🇧🇷 PT | Iniciante |

**Password for all users:** `demo123`

---

## 📚 What This Example Teaches

### State Management Patterns

1. **Multiple Stores** — Separate stores for auth, posts, connections, messages, theme, and navigation
2. **Selectors** — Efficient state selection with `useStore(store, selector)`
3. **Persistence** — Using the `persist` plugin with `version` parameter for migrations
4. **External Actions** — Exported functions that encapsulate state updates (advanced pattern)

### Action Patterns in ControlleX

This example uses the **external actions pattern** (advanced), where actions are exported functions:

```typescript
// External action pattern (used in this example)
export function toggleLike(postId: string, userId: string): void {
    postsStore.setState(state => ({ ... }));
}
```

For beginners, ControlleX 0.0.3-alpha also supports **inline actions**:

```typescript
// Inline action pattern (recommended for beginners)
const store = createStore({
    initialState: { count: 0 },
    actions: {
        increment({ state, setState }) {
            setState({ count: state.count + 1 });
        }
    }
});
store.actions.increment();
```

### Code Structure

```
src/
├── stores/           # ControlleX stores
│   ├── authStore.ts       # Authentication state
│   ├── postsStore.ts      # Posts, comments, likes
│   ├── connectionsStore.ts# Friend connections
│   ├── messagesStore.ts   # Private messages
│   ├── themeStore.ts      # Light/dark theme
│   └── navigationStore.ts # View navigation
├── components/       # React components
├── data/             # Seed data (users, posts)
└── types/            # TypeScript definitions
```

---

## 🛠️ Built With

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) — Build tool
- [ControlleX](https://github.com/mabesi/controllex) — State management

---

## 📖 Learn More

- [ControlleX Documentation](../docs/en/index.md)
- [Documentação em Português](../docs/pt/index.md)

---

# 🇧🇷 Versão em Português

Uma mini rede social demonstrando o gerenciamento de estado [ControlleX](https://github.com/mabesi/controllex) em ação.

## ✨ Funcionalidades

- 📱 **Posts, Comentários e Curtidas** — Sistema completo de interação social
- 🌐 **Bilíngue** — Conteúdo em inglês e português com filtro de idioma
- 🌙 **Troca de Tema** — Modo claro e escuro com persistência
- 👥 **Perfis de Usuário** — Veja perfis clicando no avatar
- 💬 **Atualizações em Tempo Real** — Todas as mudanças de estado refletidas instantaneamente
- 💾 **Persistência** — Dados sobrevivem à atualização da página via localStorage

## 🚀 Início Rápido

```bash
# A partir da raiz do projeto
cd example

# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

Abra [http://localhost:5173](http://localhost:5173) no navegador.

## 👥 Usuários Demo

| Avatar | Nome | Usuário | Idioma | Função |
|--------|------|---------|--------|--------|
| 👩‍💻 | Alice Chen | `alice` | 🇺🇸 EN | State Expert |
| 👨‍🔧 | Bob Miller | `bob` | 🇺🇸 EN | React Developer |
| 👩‍🎓 | Carol Johnson | `carol` | 🇺🇸 EN | Beginner |
| 👨‍💻 | Lucas Oliveira | `lucas` | 🇧🇷 PT | Dev Frontend |
| 👩‍🚀 | Marina Costa | `marina` | 🇧🇷 PT | Tech Lead |
| 🧑‍💻 | Pedro Henrique | `pedro` | 🇧🇷 PT | Iniciante |

**Senha para todos:** `demo123`

## 📚 O que Este Exemplo Ensina

### Padrões de Gerenciamento de Estado

1. **Múltiplas Stores** — Stores separadas para auth, posts, conexões, mensagens, tema e navegação
2. **Selectors** — Seleção eficiente de estado com `useStore(store, selector)`
3. **Persistência** — Usando o plugin `persist` com parâmetro `version` para migrações
4. **Actions Externas** — Funções exportadas que encapsulam atualizações de estado (padrão avançado)

### Padrões de Action no ControlleX

Este exemplo usa o **padrão de actions externas** (avançado). Para iniciantes, o ControlleX 0.0.3-alpha também suporta **actions inline**:

```typescript
// Padrão de action inline (recomendado para iniciantes)
const store = createStore({
    initialState: { count: 0 },
    actions: {
        incrementar({ state, setState }) {
            setState({ count: state.count + 1 });
        }
    }
});
store.actions.incrementar();
```

---

<p align="center">
  <sub>Made with ❤️ for the JavaScript community</sub>
</p>
