/**
 * ControlleX Social - Educational Posts
 * 
 * Seed data with educational content about state management.
 * Each post teaches a concept while users interact with the app.
 */

import type { Post } from '../types';

export const seedPosts: Post[] = [
  // Basics
  {
    id: 'post-1',
    authorId: 'user-alice',
    topic: 'basics',
    content: `🎯 **What is State?**

State is simply data that can change over time in your application. Think about:
- The items in a shopping cart
- Whether a user is logged in
- The current page being viewed
- Form input values

Every time something changes on screen, some piece of state has changed!

#StateManagement #Basics`,
    language: 'en',
    createdAt: '2025-11-01T10:00:00Z'
  },
  {
    id: 'post-2',
    authorId: 'user-alice',
    topic: 'basics',
    content: `🤔 **Why Manage State?**

In small apps, you can just use variables. But as apps grow, problems arise:

❌ Where is the data? (scattered across files)
❌ Who can change it? (anyone, anywhere)
❌ How to update the UI? (manual DOM updates)
❌ Synchronization? (two places show different data)

State management solves ALL of these! 🎉

#StateManagement #WhyItMatters`,
    language: 'en',
    createdAt: '2025-11-03T09:00:00Z'
  },
  // ControlleX
  {
    id: 'post-3',
    authorId: 'user-alice',
    topic: 'controllex',
    content: `💡 **ControlleX in 3 Lines**

\`\`\`typescript
const store = createStore({ initialState: { count: 0 } });
store.subscribe(() => console.log(store.getState()));
store.setState({ count: 1 }); // Logs: { count: 1 }
\`\`\`

That's it! You now know the core API:
- **createStore**: Create a state container
- **getState**: Read current state
- **setState**: Update state
- **subscribe**: React to changes

Simple, right? 🚀`,
    language: 'en',
    createdAt: '2025-11-05T11:00:00Z'
  },
  {
    id: 'post-4',
    authorId: 'user-bob',
    topic: 'controllex',
    content: `🔧 **Two Ways to Update State**

**Method 1: Direct value**
\`\`\`typescript
store.setState({ count: 10 });
\`\`\`

**Method 2: Based on current state**
\`\`\`typescript
store.setState(state => ({ count: state.count + 1 }));
\`\`\`

Use Method 2 when you need the current value! 👍

#ControlleX #Tip`,
    language: 'en',
    createdAt: '2025-11-08T14:00:00Z'
  },
  // React
  {
    id: 'post-5',
    authorId: 'user-bob',
    topic: 'react',
    content: `⚛️ **useStore Hook**

The React adapter makes integration seamless:

\`\`\`tsx
function Counter() {
  const count = useStore(store, s => s.count);
  return <div>{count}</div>;
}
\`\`\`

The **selector** (\`s => s.count\`) ensures your component only re-renders when that specific value changes!

Performance by default 🚀

#React #ControlleX`,
    language: 'en',
    createdAt: '2025-11-10T16:00:00Z'
  },
  {
    id: 'post-6',
    authorId: 'user-carol',
    topic: 'react',
    content: `❓ **Question from a beginner:**

I'm confused about when to use \`useStore(store)\` vs \`useStore(store, selector)\`.

Can someone explain the difference?

Thanks! 🙏

#React #Help`,
    language: 'en',
    createdAt: '2025-11-12T10:00:00Z'
  },
  {
    id: 'post-7',
    authorId: 'user-alice',
    topic: 'react',
    content: `📚 **Answering Carol's Question**

Great question @carol!

**useStore(store)** → Returns entire state, re-renders on ANY change

**useStore(store, s => s.count)** → Returns only count, re-renders ONLY when count changes

Always prefer selectors for better performance! Even if your app is small now, it's a good habit.

\`\`\`tsx
// ❌ Re-renders on every state change
const state = useStore(store);

// ✅ Re-renders only when count changes
const count = useStore(store, s => s.count);
\`\`\`

#React #Performance #Tip`,
    language: 'en',
    createdAt: '2025-11-12T11:00:00Z'
  },
  // Persistence
  {
    id: 'post-8',
    authorId: 'user-alice',
    topic: 'persistence',
    content: `💾 **Never Lose State Again!**

The persist plugin saves state to localStorage automatically:

\`\`\`typescript
import { persist } from 'controllex/plugins';

const store = createStore({
  initialState: { theme: 'dark', language: 'en' }
});

persist(store, { key: 'my-app' });
\`\`\`

Now your user preferences survive page refreshes! ✨

This very app uses it - try refreshing the page!

#Persistence #ControlleX`,
    language: 'en',
    createdAt: '2025-11-15T09:00:00Z'
  },
  {
    id: 'post-9',
    authorId: 'user-bob',
    topic: 'persistence',
    content: `🎛️ **Persist Only What You Need**

You don't have to persist everything:

\`\`\`typescript
persist(store, {
  key: 'settings',
  whitelist: ['theme', 'language']
  // Only these get saved!
});
\`\`\`

Or exclude sensitive data:

\`\`\`typescript
persist(store, {
  key: 'app',
  blacklist: ['password', 'token']
  // Everything EXCEPT these!
});
\`\`\`

#Persistence #BestPractices`,
    language: 'en',
    createdAt: '2025-11-18T15:00:00Z'
  },
  // Patterns
  {
    id: 'post-10',
    authorId: 'user-alice',
    topic: 'patterns',
    content: `📁 **Organize with Slices**

When your app grows, use slices to organize related state:

\`\`\`typescript
const userSlice = createSlice({
  name: 'user',
  initialState: { name: '', loggedIn: false },
  reducers: {
    login: (state, name) => ({ ...state, name, loggedIn: true }),
    logout: () => ({ name: '', loggedIn: false }),
  }
});

// Use it
userSlice.actions.login('Alice');
\`\`\`

Keeps your code organized and testable! 📦

#Patterns #Organization`,
    language: 'en',
    createdAt: '2025-11-22T12:00:00Z'
  },
  {
    id: 'post-11',
    authorId: 'user-bob',
    topic: 'patterns',
    content: `🏗️ **Actions Pattern**

Create named functions for state updates:

\`\`\`typescript
// actions.ts
export const addTodo = (text: string) => {
  store.setState(state => ({
    todos: [...state.todos, { id: Date.now(), text, done: false }]
  }));
};

export const toggleTodo = (id: number) => {
  store.setState(state => ({
    todos: state.todos.map(t => 
      t.id === id ? { ...t, done: !t.done } : t
    )
  }));
};
\`\`\`

Benefits: Reusable, testable, self-documenting! ✅

#Patterns #CleanCode`,
    language: 'en',
    createdAt: '2025-11-25T14:00:00Z'
  },
  // Tips
  {
    id: 'post-12',
    authorId: 'user-alice',
    topic: 'tips',
    content: `⚠️ **Common Mistake: Mutating State**

NEVER do this:
\`\`\`typescript
// ❌ WRONG - Mutating state directly
const state = store.getState();
state.count = 5;
\`\`\`

ALWAYS do this:
\`\`\`typescript
// ✅ CORRECT - Using setState
store.setState({ count: 5 });
\`\`\`

getState() returns read-only data. Mutations won't trigger updates!

#Tips #CommonMistakes`,
    language: 'en',
    createdAt: '2025-12-01T10:00:00Z'
  },
  {
    id: 'post-13',
    authorId: 'user-bob',
    topic: 'tips',
    content: `🔔 **Don't Forget to Unsubscribe!**

Memory leak alert! 🚨

\`\`\`typescript
// ❌ Memory leak
useEffect(() => {
  store.subscribe(() => { /* ... */ });
}, []);

// ✅ Proper cleanup
useEffect(() => {
  const unsubscribe = store.subscribe(() => { /* ... */ });
  return () => unsubscribe();
}, []);
\`\`\`

With useStore hook, this is handled automatically! 🎉

#Tips #MemoryLeaks`,
    language: 'en',
    createdAt: '2025-12-05T16:00:00Z'
  },
  {
    id: 'post-14',
    authorId: 'user-carol',
    topic: 'tips',
    content: `💪 **My Learning Progress**

After a week with ControlleX:

Day 1: "What's a store?" 🤔
Day 3: "Oh, getState and setState!" 💡
Day 5: "Selectors are cool!" 😎
Day 7: "I built a todo app!" 🎉

The simplicity really helps beginners like me!

What was YOUR journey like?

#Learning #Beginner`,
    language: 'en',
    createdAt: '2025-12-10T11:00:00Z'
  },
  {
    id: 'post-15',
    authorId: 'user-alice',
    topic: 'tips',
    content: `🆚 **ControlleX vs Redux**

📊 Comparison:

• Boilerplate → Redux: High | ControlleX: Low
• Learning curve → Redux: Steep | ControlleX: Gentle  
• Bundle size → Redux: ~7kb | ControlleX: ~2kb
• Time to first feature → Redux: Hours | ControlleX: Minutes

Redux is powerful but complex. ControlleX prioritizes simplicity without sacrificing capability.

Choose based on your needs! Both are valid choices. 🤝

#Comparison #Redux`,
    language: 'en',
    createdAt: '2025-12-15T09:00:00Z'
  },
  // Portuguese posts from Brazilian users
  {
    id: 'post-16',
    authorId: 'user-marina',
    topic: 'basics',
    content: `🎯 **O que é Estado (State)?**

Estado é simplesmente dados que podem mudar ao longo do tempo na sua aplicação. Pense em:
- Os itens no carrinho de compras
- Se o usuário está logado ou não
- A página atual sendo visualizada
- Valores de campos de formulário

Toda vez que algo muda na tela, algum pedaço de estado mudou!

#GerenciamentoDeEstado #Básico`,
    language: 'pt',
    createdAt: '2025-11-02T10:00:00Z'
  },
  {
    id: 'post-17',
    authorId: 'user-marina',
    topic: 'controllex',
    content: `💡 **ControlleX em 3 Linhas**

\`\`\`typescript
const store = createStore({ initialState: { contador: 0 } });
store.subscribe(() => console.log(store.getState()));
store.setState({ contador: 1 }); // Loga: { contador: 1 }
\`\`\`

É isso! Agora você conhece a API principal:
- **createStore**: Cria um container de estado
- **getState**: Lê o estado atual
- **setState**: Atualiza o estado
- **subscribe**: Reage a mudanças

Simples, né? 🚀`,
    language: 'pt',
    createdAt: '2025-11-06T11:00:00Z'
  },
  {
    id: 'post-18',
    authorId: 'user-lucas',
    topic: 'react',
    content: `⚛️ **Hook useStore**

O adapter React torna a integração super fácil:

\`\`\`tsx
function Contador() {
  const count = useStore(store, s => s.count);
  return <div>{count}</div>;
}
\`\`\`

O **seletor** (\`s => s.count\`) garante que seu componente só re-renderiza quando esse valor específico muda!

Performance por padrão 🚀

#React #ControlleX`,
    language: 'pt',
    createdAt: '2025-11-11T16:00:00Z'
  },
  {
    id: 'post-19',
    authorId: 'user-pedro',
    topic: 'tips',
    content: `❓ **Dúvida de iniciante:**

Estou confuso sobre quando usar \`useStore(store)\` vs \`useStore(store, seletor)\`.

Alguém pode explicar a diferença?

Valeu! 🙏

#React #Ajuda`,
    language: 'pt',
    createdAt: '2025-11-13T10:00:00Z'
  },
  {
    id: 'post-20',
    authorId: 'user-lucas',
    topic: 'tips',
    content: `📚 **Respondendo a dúvida do Pedro**

Boa pergunta @pedro!

**useStore(store)** → Retorna o estado inteiro, re-renderiza em QUALQUER mudança

**useStore(store, s => s.count)** → Retorna apenas count, re-renderiza APENAS quando count muda

Sempre prefira seletores para melhor performance! Mesmo que seu app seja pequeno agora, é um bom hábito.

\`\`\`tsx
// ❌ Re-renderiza em toda mudança de estado
const state = useStore(store);

// ✅ Re-renderiza apenas quando count muda
const count = useStore(store, s => s.count);
\`\`\`

#React #Performance #Dica`,
    language: 'pt',
    createdAt: '2025-11-13T11:30:00Z'
  },
  {
    id: 'post-21',
    authorId: 'user-marina',
    topic: 'persistence',
    content: `💾 **Nunca Perca o Estado Novamente!**

O plugin persist salva o estado no localStorage automaticamente:

\`\`\`typescript
import { persist } from 'controllex/plugins';

const store = createStore({
  initialState: { tema: 'dark', idioma: 'pt' }
});

persist(store, { key: 'meu-app' });
\`\`\`

Agora as preferências do usuário sobrevivem ao refresh da página! ✨

Esse próprio app usa isso - tente atualizar a página!

#Persistência #ControlleX`,
    language: 'pt',
    createdAt: '2025-11-16T09:00:00Z'
  },
  {
    id: 'post-22',
    authorId: 'user-pedro',
    topic: 'tips',
    content: `💪 **Meu Progresso de Aprendizado**

Depois de uma semana com ControlleX:

Dia 1: "O que é uma store?" 🤔
Dia 3: "Ah, getState e setState!" 💡
Dia 5: "Seletores são legais!" 😎
Dia 7: "Eu fiz um app de tarefas!" 🎉

A simplicidade realmente ajuda iniciantes como eu!

Como foi a jornada de vocês?

#Aprendizado #Iniciante`,
    language: 'pt',
    createdAt: '2025-12-12T11:00:00Z'
  }
];

export function getPostsByTopic(topic: Post['topic']): Post[] {
  return seedPosts.filter(p => p.topic === topic);
}

export function getPostsByAuthor(authorId: string): Post[] {
  return seedPosts.filter(p => p.authorId === authorId);
}

