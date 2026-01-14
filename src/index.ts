/**
 * ControlleX - Main Entry Point
 * 
 * A framework-agnostic state management library focused on
 * simplicity, predictability, and developer experience.
 * 
 * @packageDocumentation
 */

// Version
export const VERSION = '0.0.3-alpha';

// Core exports
export { createStore, createSlice } from './core';

// Plugin exports
export { persist, clearPersistedState } from './plugins/persist';

// Type exports
export type {
    // Store types
    Store,
    StoreConfig,
    StoreWithActions,
    Listener,
    Unsubscribe,
    Selector,
    StateUpdater,
    SetStateAction,
    // Action types (Level 1 - Beginner)
    ActionContext,
    Actions,
    BoundActions,
    // Slice types (Level 2 - Advanced)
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

