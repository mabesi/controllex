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

When submitting:

```markdown
**Environment:**
- ControlleX version: x.x.x
- Framework: React/Vue/Angular/None
- Node version: x.x.x
- Browser: Chrome/Firefox/Safari

**Steps to Reproduce:**
1. Step one
2. Step two
3. Step three

**Expected Behavior:**
What you expected to happen.

**Actual Behavior:**
What actually happened.

**Code Example:**
```js
// Minimal reproduction code
```
```

### Suggesting Features

We love feature suggestions! Please:

1. Check if it already exists in the [roadmap](./ROADMAP.md)
2. Open a [discussion](https://github.com/mabesi/controllex/discussions)
3. Explain the use case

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

- **Files**: camelCase (`createStore.ts`)
- **Functions**: camelCase (`createStore`)
- **Types/Interfaces**: PascalCase (`StoreConfig`)
- **Constants**: UPPER_SNAKE_CASE (`DEFAULT_DEBOUNCE_MS`)

---

## Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add new persist options
fix: resolve memory leak in subscribe
docs: update API examples
test: add createSlice tests
refactor: simplify setState logic
```

---

## Testing

- Write tests for new features
- Update tests for bug fixes
- Aim for high coverage

```bash
npm test          # Run all tests
npm test:watch    # Watch mode
npm test:coverage # Coverage report
```

---

## Documentation

- Update docs for API changes
- Add examples for new features
- Keep README up to date

---

## Questions?

- 💬 [GitHub Discussions](https://github.com/mabesi/controllex/discussions)
- 🐛 [GitHub Issues](https://github.com/mabesi/controllex/issues)

---

Thank you for contributing! 🙏
