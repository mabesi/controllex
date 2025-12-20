# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.0.2-alpha] - 2024-12-20

### Added

- **CI/CD**
  - GitHub Actions workflow for npm publishing with provenance
  - CI workflow for testing builds on Node.js 18, 20, 22

- **Core**
  - `VERSION` constant export for runtime version checking

- **Documentation**
  - Reorganized docs into `/docs/en/` (English) and `/docs/pt/` (Portuguese)
  - Language switcher links in README files
  - Replaced ASCII diagrams with Mermaid for better rendering

## [0.0.1-alpha] - 2024-12-20

### Added

- **Core API**
  - `createStore()` function for creating state stores
  - `getState()`, `setState()`, and `subscribe()` store methods
  - `createSlice()` function for organized state management
  - Auto-generated action creators from slice reducers
  - Full TypeScript support with comprehensive type definitions

- **React Adapter**
  - `useStore()` hook with React 18 `useSyncExternalStore` support
  - `createStoreHook()` for creating typed hooks bound to specific stores
  - `useStoreDispatch()` hook for accessing setState
  - Selector support for optimized re-renders

- **Persist Plugin**
  - `persist()` function for localStorage persistence
  - Configurable whitelist/blacklist for selective persistence
  - Debounced saves to prevent excessive writes
  - `clearPersistedState()` utility function

- **Documentation**
  - Comprehensive API documentation
  - Beginner-friendly guide
  - Advanced usage examples
  - English and Portuguese README files

### Notes

This is the first alpha release. The API is considered stable but may have minor adjustments before 1.0.0.

[0.0.2-alpha]: https://github.com/mabesi/controllex/releases/tag/v0.0.2-alpha
[0.0.1-alpha]: https://github.com/mabesi/controllex/releases/tag/v0.0.1-alpha
