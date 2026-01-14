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
} from './types';

