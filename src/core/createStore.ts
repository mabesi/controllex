/**
 * ControlleX - createStore
 * 
 * The core function for creating a state store.
 * This is the foundation of ControlleX state management.
 */

import type {
    Store,
    StoreConfig,
    Listener,
    Unsubscribe,
    SetStateAction,
    StateUpdater,
} from './types';

/**
 * Checks if a value is a function (used to determine if setState received an updater).
 * 
 * @param value - The value to check
 * @returns True if value is a function
 */
function isUpdater<T>(value: SetStateAction<T>): value is StateUpdater<T> {
    return typeof value === 'function';
}

/**
 * Creates a new store with the given configuration.
 * 
 * This is the primary way to create a state container in ControlleX.
 * The store provides a simple API for reading and updating state,
 * as well as subscribing to state changes.
 * 
 * @example
 * // Simple usage (Level 1 - Beginner friendly)
 * const store = createStore({
 *   initialState: {
 *     count: 0,
 *     user: null
 *   }
 * });
 * 
 * // Get current state
 * console.log(store.getState().count); // 0
 * 
 * // Update state with partial object
 * store.setState({ count: 1 });
 * 
 * // Update state with updater function
 * store.setState(state => ({ count: state.count + 1 }));
 * 
 * // Subscribe to changes
 * const unsubscribe = store.subscribe(() => {
 *   console.log('State changed:', store.getState());
 * });
 * 
 * // Later: stop listening
 * unsubscribe();
 * 
 * @template T - The state type
 * @param config - Store configuration with initialState
 * @returns A store instance with getState, setState, and subscribe methods
 */
export function createStore<T extends object>(config: StoreConfig<T>): Store<T> {
    // The current state, initialized with the provided initial state
    let state: T = { ...config.initialState };

    // Set of listener functions to notify on state changes
    const listeners = new Set<Listener>();

    /**
     * Returns the current state of the store.
     * This always returns the latest state synchronously.
     */
    function getState(): T {
        return state;
    }

    /**
     * Updates the store state.
     * 
     * Accepts either:
     * - A partial state object to merge with current state
     * - An updater function that receives current state and returns partial state
     * 
     * After updating, all subscribed listeners are notified.
     * 
     * @param action - Partial state or updater function
     */
    function setState(action: SetStateAction<T>): void {
        // Compute the partial state to merge
        const partial = isUpdater(action) ? action(state) : action;

        // Only update if there are actual changes
        // This shallow comparison helps avoid unnecessary listener calls
        const hasChanges = Object.keys(partial).some(
            (key) => (partial as Record<string, unknown>)[key] !== (state as Record<string, unknown>)[key]
        );

        if (!hasChanges) {
            return;
        }

        // Create new state object (immutable update)
        state = { ...state, ...partial };

        // Notify all listeners
        listeners.forEach((listener) => {
            try {
                listener();
            } catch (error) {
                // Log listener errors but don't break other listeners
                console.error('[ControlleX] Error in listener:', error);
            }
        });
    }

    /**
     * Subscribes a listener to state changes.
     * 
     * The listener will be called every time setState is called with actual changes.
     * Returns an unsubscribe function to remove the listener.
     * 
     * @param listener - Function to call on state changes
     * @returns Unsubscribe function
     */
    function subscribe(listener: Listener): Unsubscribe {
        listeners.add(listener);

        // Return unsubscribe function
        return () => {
            listeners.delete(listener);
        };
    }

    // Return the store API
    return {
        getState,
        setState,
        subscribe,
    };
}
