/**
 * ControlleX - Core Module
 * 
 * This module exports the core functionality of ControlleX.
 * It includes createStore for basic usage and createSlice for advanced usage.
 */

// Export core functions
export { createStore } from './createStore';
export { createSlice } from './createSlice';

// Export all types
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
} from './types';
