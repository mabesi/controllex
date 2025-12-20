/**
 * ControlleX - Main Entry Point
 * 
 * A framework-agnostic state management library focused on
 * simplicity, predictability, and developer experience.
 * 
 * @packageDocumentation
 */

// Core exports
export { createStore, createSlice } from './core';

// Plugin exports
export { persist, clearPersistedState } from './plugins/persist';

// Type exports
export type {
    // Store types
    Store,
    StoreConfig,
    Listener,
    Unsubscribe,
    Selector,
    StateUpdater,
    SetStateAction,
    // Slice types
    Action,
    CaseReducer,
    CaseReducers,
    ActionCreator,
    SliceActions,
    SliceReducer,
    Slice,
    SliceConfig,
    // Plugin types
    PersistConfig,
} from './core';
