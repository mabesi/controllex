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
3. **Persistence** — Using the `persist` plugin for localStorage
4. **Actions Pattern** — Exported functions that encapsulate state updates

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

---

<p align="center">
  <sub>Made with ❤️ for the JavaScript community</sub>
</p>
