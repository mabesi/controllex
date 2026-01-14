# Support

Need help with ControlleX? Here's how to get support.

---

## 📖 Documentation

Start with the documentation:

- [Introduction](./docs/en/introduction.md) — What is ControlleX?
- [Core Concepts](./docs/en/core-concepts.md) — Understanding the basics
- [Beginner Guide](./docs/en/beginner-guide.md) — Step-by-step tutorial
- [Advanced Usage](./docs/en/advanced-usage.md) — Advanced patterns
- [API Reference](./API_CONTRACT.md) — Complete API documentation

---

## 💬 Community Support

### GitHub Discussions

For questions, ideas, and community help:

👉 [GitHub Discussions](https://github.com/mabesi/controllex/discussions)

Categories:
- **Q&A**: Ask questions, get answers
- **Ideas**: Suggest new features
- **Show and Tell**: Share what you've built
- **General**: Everything else

### GitHub Issues

For bugs and feature requests:

👉 [GitHub Issues](https://github.com/mabesi/controllex/issues)

Before opening an issue:
1. Search existing issues
2. Check the FAQ below
3. Provide a minimal reproduction

---

## ❓ FAQ

### How is ControlleX different from Redux?

ControlleX is simpler and requires less boilerplate. It's designed for developers who want predictable state management without the complexity of Redux. See our [Introduction](./docs/introduction.md) for a detailed comparison.

### Can I use ControlleX with Vue/Angular?

Currently, we have a React adapter. Vue and Angular adapters are planned. You can use the core library (`createStore`) with any framework by subscribing to state changes manually.

### Does ControlleX support TypeScript?

Yes! ControlleX is written in TypeScript and provides full type definitions. All APIs are fully typed.

### How do I persist state?

Use the built-in persist plugin:

```typescript
import { createStore } from 'controllex';
import { persist } from 'controllex/plugins';

const store = createStore({ initialState: { count: 0 } });
const persistedStore = persist(store, { key: 'my-app', version: 1 });
```

### Is ControlleX production-ready?

Version 0.0.3-alpha includes a stable API with action-based state management. While we recommend waiting for 1.0 for critical production applications, the core functionality is solid and well-tested.

---

## 🐛 Reporting Bugs

Found a bug? Please open an issue:

1. Go to [Issues](https://github.com/mabesi/controllex/issues/new)
2. Choose "Bug Report"
3. Fill out the template

Good bug reports include:
- ControlleX version
- Environment (browser, Node version)
- Steps to reproduce
- Expected vs actual behavior
- Minimal code example

---

## 💡 Feature Requests

Have an idea? We'd love to hear it:

1. Check the [Roadmap](./ROADMAP.md)
2. Search existing [Discussions](https://github.com/mabesi/controllex/discussions)
3. Open a new discussion in the Ideas category

---

## 🔒 Security Issues

For security vulnerabilities, please do not open a public issue.

See [SECURITY.md](./SECURITY.md) for responsible disclosure guidelines.

---

## 📧 Direct Contact

For matters that can't be handled publicly:

- Email: [mabesiapps@gmail.com]

Note: We prioritize community channels for transparency.

---

Thank you for using ControlleX! 🎉
