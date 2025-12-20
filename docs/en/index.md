<p align="center">
  <img src="../../logo.png" alt="ControlleX Logo" width="140">
</p>

<h1 align="center">ControlleX</h1>

<p align="center">
  <strong>Simple, predictable state management for JavaScript applications</strong>
</p>

---

## 👋 Welcome to ControlleX Documentation!

You're about to learn about **state management**, one of the most important concepts in modern web application development. If you're a beginner, don't worry — this documentation was created with you in mind!

### 🤔 What will you find here?

This documentation will guide you from the most basic concepts to advanced techniques. Whether you've never heard of "state management" or you already have experience with other libraries — there's something here for you.

---

## 📚 Navigation Guide

### 🌱 For Beginners (Start Here!)

If you're new to state management, follow this order:

| Order | Document | What you'll learn |
|:-----:|----------|-------------------|
| 1️⃣ | [Introduction](./introduction.md) | What is ControlleX and why you need state management |
| 2️⃣ | [Core Concepts](./core-concepts.md) | Store, State, Subscriptions — the pillars of ControlleX |
| 3️⃣ | [Beginner Guide](./beginner-guide.md) | Practical step-by-step tutorial |

### 🚀 For Experienced Developers

Already know the basic concepts? Get straight to the point:

| Document | Description |
|----------|-------------|
| [Advanced Usage](./advanced-usage.md) | Slices, plugins, design patterns |
| [Adapters](./adapters.md) | Integration with React, Vue, and Angular |

---

## 🗺️ Documentation Map

```
📦 ControlleX Docs
├── 📖 Introduction ............... What it is and why use it
├── 🧠 Core Concepts .............. Store, State, Subscriptions
├── 🎓 Beginner Guide ............. Your first app with ControlleX
├── ⚡ Advanced Usage ............. Slices, plugins, patterns
└── 🔌 Adapters ................... React, Vue, Angular
```

---

## 📋 References

Technical documentation and additional resources:

| Document | Description |
|----------|-------------|
| [API Contract](../../API_CONTRACT.md) | Complete reference of all functions and types |
| [Changelog](../../CHANGELOG.md) | Version history and changes |
| [Roadmap](../../ROADMAP.md) | Upcoming features |

---

## 🤝 Community

Want to contribute or need help?

| Document | Description |
|----------|-------------|
| [Contributing](../../CONTRIBUTING.md) | How to contribute to the project |
| [Support](../../SUPPORT.md) | Where to get help |
| [Security](../../SECURITY.md) | Reporting vulnerabilities |

---

## ⚡ Quick Start

Want to see ControlleX working right now? Here's the minimum you need:

```bash
# Install ControlleX
npm install controllex
```

```typescript
import { createStore } from 'controllex';

// Create a store (your "data container")
const store = createStore({
  initialState: { counter: 0 }
});

// Read the current value
console.log(store.getState().counter); // 0

// Update the value
store.setState({ counter: 1 });

// Subscribe to receive change notifications
store.subscribe(() => {
  console.log('State changed!', store.getState());
});
```

**That's it!** 🎉 Three simple methods: `getState()`, `setState()`, `subscribe()`.

---

## 💡 Why ControlleX?

| Feature | Benefit |
|---------|---------|
| ✨ **Simple** | Just 3 methods to learn |
| 🎯 **Predictable** | You always know what's happening |
| 📦 **Lightweight** | Only ~2kb, no dependencies |
| 🔌 **Flexible** | Works with React, Vue, Angular or vanilla JS |
| 💾 **Persistence** | Save data to localStorage with one line |
| 📘 **TypeScript** | Full typing and autocomplete |

---

<p align="center">
  <strong>Ready to start?</strong>
</p>

<p align="center">
  👉 <a href="./introduction.md">Go to Introduction</a>
</p>

---

<p align="center">
  <sub>ControlleX — State management that makes sense</sub>
</p>
