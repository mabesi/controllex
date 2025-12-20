<p align="center">
  <img src="../../logo.png" alt="ControlleX Logo" width="140">
</p>

<h1 align="center">ControlleX</h1>

<p align="center">
  <strong>Gerenciamento de estado simples e previsível para aplicações JavaScript</strong>
</p>

<p align="center">
  <em>Simple, predictable state management for JavaScript applications</em>
</p>

---

## 👋 Bem-vindo à Documentação do ControlleX!

Você está prestes a aprender sobre **gerenciamento de estado**, um dos conceitos mais importantes no desenvolvimento moderno de aplicações web. Se você é iniciante, não se preocupe — esta documentação foi criada pensando em você!

### 🤔 O que você vai encontrar aqui?

Esta documentação vai te guiar desde os conceitos mais básicos até técnicas avançadas. Não importa se você nunca ouviu falar de "state management" ou se já tem experiência com outras bibliotecas — há algo aqui para você.

---

## 📚 Guia de Navegação

### 🌱 Para Iniciantes (Comece Aqui!)

Se você é novo em gerenciamento de estado, siga esta ordem:

| Ordem | Documento | O que você vai aprender |
|:-----:|-----------|------------------------|
| 1️⃣ | [Introdução](./introduction.md) | O que é ControlleX e por que você precisa de gerenciamento de estado |
| 2️⃣ | [Conceitos Fundamentais](./core-concepts.md) | Store, State, Subscriptions — os pilares do ControlleX |
| 3️⃣ | [Guia para Iniciantes](./beginner-guide.md) | Tutorial prático passo a passo |

### 🚀 Para Desenvolvedores Experientes

Já conhece os conceitos básicos? Vá direto ao ponto:

| Documento | Descrição |
|-----------|-----------|
| [Uso Avançado](./advanced-usage.md) | Slices, plugins, padrões de projeto |
| [Adaptadores](./adapters.md) | Integração com React, Vue e Angular |

---

## 🗺️ Mapa da Documentação

```
📦 ControlleX Docs
├── 📖 Introdução ............... O que é e por que usar
├── 🧠 Conceitos Fundamentais ... Store, State, Subscriptions
├── 🎓 Guia para Iniciantes ..... Seu primeiro app com ControlleX
├── ⚡ Uso Avançado ............. Slices, plugins, padrões
└── 🔌 Adaptadores .............. React, Vue, Angular
```

---

## 📋 Referências

Documentação técnica e recursos adicionais:

| Documento | Descrição |
|-----------|-----------|
| [Contrato da API](../../API_CONTRACT.md) | Referência completa de todas as funções e tipos |
| [Changelog](../../CHANGELOG.md) | Histórico de versões e mudanças |
| [Roadmap](../../ROADMAP.md) | O que está por vir nas próximas versões |

---

## 🤝 Comunidade

Quer contribuir ou precisa de ajuda?

| Documento | Descrição |
|-----------|-----------|
| [Contribuindo](../../CONTRIBUTING.md) | Como contribuir para o projeto |
| [Suporte](../../SUPPORT.md) | Onde buscar ajuda |
| [Segurança](../../SECURITY.md) | Reportar vulnerabilidades |

---

## ⚡ Início Rápido

Quer ver o ControlleX funcionando agora mesmo? Aqui está o mínimo que você precisa:

```bash
# Instale o ControlleX
npm install controllex
```

```typescript
import { createStore } from 'controllex';

// Crie uma store (seu "container" de dados)
const store = createStore({
  initialState: { contador: 0 }
});

// Leia o valor atual
console.log(store.getState().contador); // 0

// Atualize o valor
store.setState({ contador: 1 });

// Inscreva-se para receber notificações de mudanças
store.subscribe(() => {
  console.log('O estado mudou!', store.getState());
});
```

**É só isso!** 🎉 Três métodos simples: `getState()`, `setState()`, `subscribe()`.

---

## 💡 Por que ControlleX?

| Característica | Benefício |
|---------------|-----------|
| ✨ **Simples** | Apenas 3 métodos para aprender |
| 🎯 **Previsível** | Você sempre sabe o que está acontecendo |
| 📦 **Leve** | Apenas ~2kb, sem dependências |
| 🔌 **Flexível** | Funciona com React, Vue, Angular ou JavaScript puro |
| 💾 **Persistência** | Salve dados no localStorage com uma linha |
| 📘 **TypeScript** | Tipagem completa e autocomplete |

---

<p align="center">
  <strong>Pronto para começar?</strong>
</p>

<p align="center">
  👉 <a href="./introduction.md">Ir para a Introdução</a>
</p>

---

<p align="center">
  <sub>ControlleX — Gerenciamento de estado que faz sentido</sub>
</p>
