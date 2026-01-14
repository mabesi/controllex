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
    Actions,
    BoundActions,
    StoreWithActions,
    ActionContext,
} from './types';

/**
 * Checks if we're in development mode.
 * Used for enabling runtime guardrails.
 */
const isDev = typeof process !== 'undefined' && process.env?.NODE_ENV !== 'production';

/**
 * Threshold for warning about large state objects.
 * Stores with more properties than this will trigger a warning.
 */
const LARGE_STATE_THRESHOLD = 20;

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
 * Deep freezes an object to prevent mutations.
 * Only used in development mode.
 * 
 * @param obj - The object to freeze
 * @returns The frozen object
 */
function deepFreeze<T extends object>(obj: T): T {
    if (obj === null || typeof obj !== 'object') {
        return obj;
    }

    Object.keys(obj).forEach((key) => {
        const value = (obj as Record<string, unknown>)[key];
        if (value !== null && typeof value === 'object' && !Object.isFrozen(value)) {
            deepFreeze(value as object);
        }
    });

    return Object.freeze(obj);
}

/**
 * Creates a new store with the given configuration.
 * 
 * This is the primary way to create a state container in ControlleX.
 * The store provides a simple API for reading and updating state,
 * as well as subscribing to state changes.
 * 
 * ## API Levels
 * 
 * **Level 1 (Beginner)**: Use the `actions` parameter for structured state updates.
 * This is the recommended approach for most users.
 * 
 * **Level 2 (Advanced)**: Use `setState` directly for more flexibility.
 * 
 * @example
 * // Level 1 - Beginner friendly with actions
 * const store = createStore({
 *   initialState: { count: 0 },
 *   actions: {
 *     increment({ state, setState }) {
 *       setState({ count: state.count + 1 });
 *     },
 *     decrement({ state, setState }) {
 *       setState({ count: state.count - 1 });
 *     },
 *     incrementBy({ state, setState }, amount: number) {
 *       setState({ count: state.count + amount });
 *     }
 *   }
 * });
 * 
 * // Use actions (recommended)
 * store.actions.increment();
 * store.actions.incrementBy(5);
 * 
 * @example
 * // Level 2 - Advanced usage with direct setState
 * const store = createStore({
 *   initialState: { count: 0, user: null }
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
 * @template A - The actions definition
 * @param config - Store configuration with initialState and optional actions
 * @returns A store instance with getState, setState, subscribe, and optionally actions
 */
export function createStore<T extends object, A extends Actions<T> = Actions<T>>(
    config: StoreConfig<T, A>
): A extends undefined ? Store<T> : StoreWithActions<T, A> {
    // Runtime guardrails: warn about large state objects
    if (isDev && config.initialState) {
        const stateKeys = Object.keys(config.initialState);
        if (stateKeys.length > LARGE_STATE_THRESHOLD) {
            console.warn(
                `[ControlleX] Your store "${config.name || 'unnamed'}" has ${stateKeys.length} properties. ` +
                `Consider splitting it into multiple stores for better maintainability. ` +
                `See: https://github.com/mabesi/controllex#multiple-stores`
            );
        }
    }

    // The current state, initialized with the provided initial state
    let state: T = { ...config.initialState };

    // Flag to track if setState is being called from within an action
    let isInsideAction = false;

    // Set of listener functions to notify on state changes
    const listeners = new Set<Listener>();

    /**
     * Returns the current state of the store.
     * In dev mode, returns a frozen copy to prevent accidental mutations.
     */
    function getState(): T {
        if (isDev) {
            // Return a frozen copy in dev mode to catch accidental mutations
            return deepFreeze({ ...state });
        }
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
        // Runtime guardrail: warn if setState is used directly when actions are defined
        if (isDev && config.actions && !isInsideAction) {
            console.warn(
                `[ControlleX] Direct setState() called on store "${config.name || 'unnamed'}". ` +
                `For better predictability, use store.actions instead of direct setState(). ` +
                `This warning only appears in development.`
            );
        }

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

    // Build the base store
    const store: Store<T> = {
        getState,
        setState,
        subscribe,
    };

    // If actions are defined, bind them to the store
    if (config.actions) {
        const boundActions = {} as BoundActions<T, A>;

        for (const actionName of Object.keys(config.actions)) {
            const actionFn = config.actions[actionName];

            // Create bound action that injects the context
            (boundActions as Record<string, (...args: unknown[]) => void>)[actionName] = (
                ...args: unknown[]
            ) => {
                // Create the action context
                const context: ActionContext<T> = {
                    state: getState(),
                    setState: (partial: Partial<T>) => {
                        // Mark that we're inside an action to suppress warnings
                        isInsideAction = true;
                        try {
                            setState(partial);
                        } finally {
                            isInsideAction = false;
                        }
                    },
                };

                // Call the action with context and additional arguments
                actionFn(context, ...args);
            };
        }

        // Return store with actions
        return {
            ...store,
            actions: boundActions,
        } as A extends undefined ? Store<T> : StoreWithActions<T, A>;
    }

    // Return the basic store API
    return store as A extends undefined ? Store<T> : StoreWithActions<T, A>;
}
