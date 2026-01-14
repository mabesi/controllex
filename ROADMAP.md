# ControlleX Roadmap

This document outlines the planned development of ControlleX.

## Current Version: 0.0.3-alpha

Latest alpha release with action-based API and runtime guardrails.

### Completed in 0.0.3-alpha
- [x] Action-based API for createStore (beginner-friendly)
- [x] Runtime guardrails (dev mode warnings)
- [x] Frozen state from getState() in dev mode
- [x] Persist plugin version parameter
- [x] Comprehensive documentation updates

---

## Version 0.1.0 (Beta)

**Target: Q1 2026**

### Core
- [ ] DevTools integration (browser extension)
- [ ] Middleware support
- [ ] Action history tracking
- [ ] Time-travel debugging

### Adapters
- [ ] Vue.js adapter (`controllex/vue`)
- [ ] Better TypeScript inference for slices

### Plugins
- [ ] Async storage support (IndexedDB)
- [ ] State snapshots
- [ ] Undo/Redo plugin

### Testing
- [ ] Comprehensive test suite
- [ ] Testing utilities package

---

## Version 0.2.0

**Target: Q2 2026**

### Core
- [ ] Computed/derived state
- [ ] State machines integration
- [ ] Action batching

### Adapters
- [ ] Angular adapter (`controllex/angular`)
- [ ] Svelte adapter (`controllex/svelte`)
- [ ] Solid.js adapter (`controllex/solid`)

### Performance
- [ ] Bundle size optimization
- [ ] Memory leak prevention
- [ ] Performance benchmarks

---

## Version 1.0.0 (Stable)

**Target: Q3 2026**

### Stability
- [ ] API freeze
- [ ] Full documentation
- [ ] Migration guides
- [ ] Video tutorials

### Ecosystem
- [ ] Official examples repository
- [ ] Starter templates
- [ ] Community plugins directory

### Enterprise
- [ ] Enterprise support options
- [ ] SLA for issue response

---

## Future Considerations

These are ideas being considered for future versions:

- **Server State Integration**: Utilities for syncing with server state (similar to React Query integration)
- **WebSocket Support**: Real-time state sync across tabs/devices
- **State Encryption**: For sensitive data persistence
- **React Native Adapter**: Optimized for mobile
- **State Schema Validation**: Runtime type checking
- **GraphQL Integration**: Auto-sync with GraphQL state

---

## Contributing

Want to help shape the future of ControlleX? 

- 💬 [Discuss ideas](https://github.com/mabesi/controllex/discussions)
- 🐛 [Report issues](https://github.com/mabesi/controllex/issues)
- 🔧 [Submit PRs](https://github.com/mabesi/controllex/pulls)

---

*This roadmap is subject to change based on community feedback and priorities.*
