# Contributing to ControlleX

First off, thank you for considering contributing to ControlleX! 🎉

## Code of Conduct

By participating in this project, you agree to maintain a respectful and inclusive environment.

---

## How Can I Contribute?

### Reporting Bugs

Before submitting a bug report:

1. Check existing [issues](https://github.com/mabesi/controllex/issues)
2. Ensure the bug is reproducible

When submitting, please include:

| Field | Description |
|-------|-------------|
| **ControlleX version** | e.g., 0.0.3-alpha |
| **Framework** | React/Vue/Angular/None |
| **Node version** | e.g., 18.x.x |
| **Browser** | Chrome/Firefox/Safari |

**Also include:**
- Steps to reproduce (numbered list)
- Expected vs actual behavior
- Minimal code example to reproduce the issue

### Suggesting Features

We love feature suggestions! Please:

1. Check if it already exists in the [roadmap](./ROADMAP.md)
2. Open a [discussion](https://github.com/mabesi/controllex/discussions)
3. Explain the use case clearly

### Pull Requests

1. Fork the repository
2. Create your branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Write/update tests
5. Run tests: `npm test`
6. Commit: `git commit -m 'Add amazing feature'`
7. Push: `git push origin feature/amazing-feature`
8. Open a Pull Request

---

## Development Setup

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/controllex.git
cd controllex

# Install dependencies
npm install

# Run in development mode
npm run dev

# Type check
npm run typecheck

# Build
npm run build
```

---

## Code Style

- Use TypeScript
- Follow existing code patterns
- Add JSDoc comments for public APIs
- Keep functions small and focused
- Prefer immutability

### Naming Conventions

| Type | Convention | Example |
|------|------------|---------|
| Files | camelCase | `createStore.ts` |
| Functions | camelCase | `createStore` |
| Types/Interfaces | PascalCase | `StoreConfig` |
| Constants | UPPER_SNAKE_CASE | `DEFAULT_DEBOUNCE_MS` |

---

## Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

| Type | Description |
|------|-------------|
| `feat` | New features |
| `fix` | Bug fixes |
| `docs` | Documentation only |
| `test` | Adding/updating tests |
| `refactor` | Code refactoring |

**Examples:**
```
feat: add new persist options
fix: resolve memory leak in subscribe
docs: update API examples
```

---

## Testing

- Write tests for new features
- Update tests for bug fixes
- Aim for high coverage

```bash
npm test           # Run all tests
npm run test:watch # Watch mode
```

---

## Documentation

- Update docs for API changes
- Add examples for new features
- Keep README up to date
- Update both English and Portuguese docs

---

## Questions?

- 💬 [GitHub Discussions](https://github.com/mabesi/controllex/discussions)
- 🐛 [GitHub Issues](https://github.com/mabesi/controllex/issues)

---

Thank you for contributing! 🙏
