/**
 * ControlleX - Core Type Definitions
 * 
 * This file contains all TypeScript type definitions for the library.
 * These types ensure type safety and provide excellent IntelliSense support.
 */

/**
 * A listener function that gets called whenever the store state changes.
 * Receives no arguments - use store.getState() to access the current state.
 */
export type Listener = () => void;

/**
 * An unsubscribe function returned by store.subscribe().
 * Call this function to stop listening for state changes.
 */
export type Unsubscribe = () => void;

/**
 * A selector function that extracts a specific piece of state.
 * Used to optimize re-renders by only subscribing to relevant state changes.
 * 
 * @template T - The full store state type
 * @template R - The selected/derived value type
 */
export type Selector<T, R> = (state: T) => R;

/**
 * An updater function that receives the current state and returns the new state.
 * Useful for updates that depend on the current state value.
 * 
 * @template T - The state type
 */
export type StateUpdater<T> = (state: T) => Partial<T>;

/**
 * The partial state or updater function accepted by setState.
 * Can be either a partial state object or an updater function.
 * 
 * @template T - The state type
 */
export type SetStateAction<T> = Partial<T> | StateUpdater<T>;

/**
 * Context object passed to action functions.
 * Provides controlled access to state and state updates.
 * 
 * Level 1 (Beginner) API - All state mutations should go through actions.
 * 
 * @template T - The state type
 */
export interface ActionContext<T> {
    /**
     * Current state (read-only snapshot in dev mode).
     * Use this to read state values within your action.
     */
    state: T;

    /**
     * Updates the store state.
     * Only use this within action functions for predictable state management.
     * 
     * @param partial - Partial state object to merge with current state
     */
    setState: (partial: Partial<T>) => void;
}

/**
 * Definition of actions for a store.
 * Each action is a function that receives context and optional arguments.
 * 
 * @template T - The state type
 */
export type Actions<T> = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [key: string]: (context: ActionContext<T>, ...args: any[]) => void;
};

/**
 * Extract the callable action functions from an Actions definition.
 * Removes the context parameter since it's injected automatically.
 * 
 * @template T - The state type
 * @template A - The actions definition
 */
export type BoundActions<T, A extends Actions<T>> = {
    [K in keyof A]: A[K] extends (context: ActionContext<T>, ...args: infer P) => void
    ? (...args: P) => void
    : never;
};

/**
 * The core store interface that provides state management capabilities.
 * This is the main API for interacting with the store.
 * 
 * @template T - The state type managed by this store
 */
export interface Store<T> {
    /**
     * Returns the current state of the store.
     * This is a synchronous operation that always returns the latest state.
     * In dev mode, returns a frozen object to prevent accidental mutations.
     * 
     * @returns The current state object
     */
    getState: () => T;

    /**
     * Updates the store state.
     * Accepts either a partial state object or an updater function.
     * All listeners will be notified after the state is updated.
     * 
     * Note: For beginners, prefer using actions instead of direct setState.
     * 
     * @param action - Partial state object or updater function
     */
    setState: (action: SetStateAction<T>) => void;

    /**
     * Subscribes a listener function to state changes.
     * The listener will be called every time the state is updated.
     * 
     * @param listener - Function to call on state changes
     * @returns An unsubscribe function to stop listening
     */
    subscribe: (listener: Listener) => Unsubscribe;
}

/**
 * Store interface with bound actions.
 * Actions provide a structured way to update state.
 * 
 * Level 1 (Beginner) API
 * 
 * @template T - The state type
 * @template A - The actions definition
 */
export interface StoreWithActions<T, A extends Actions<T>> extends Store<T> {
    /**
     * Bound action functions.
     * Each action automatically receives the context with current state.
     */
    actions: BoundActions<T, A>;
}

/**
 * Configuration options for creating a store.
 * 
 * @template T - The state type
 * @template A - The actions definition
 */
export interface StoreConfig<T, A extends Actions<T> = Actions<T>> {
    /**
     * The initial state of the store.
     * This will be the state returned by getState() before any updates.
     */
    initialState: T;

    /**
     * Optional name for the store, useful for debugging.
     */
    name?: string;

    /**
     * Optional actions for the store.
     * Level 1 (Beginner) API - Recommended for all users.
     * 
     * Actions provide a structured way to update state and prevent
     * accidental mutations. Each action receives a context with
     * the current state and a setState function.
     * 
     * @example
     * ```ts
     * const store = createStore({
     *   initialState: { count: 0 },
     *   actions: {
     *     increment({ state, setState }) {
     *       setState({ count: state.count + 1 });
     *     }
     *   }
     * });
     * 
     * store.actions.increment();
     * ```
     */
    actions?: A;
}

/**
 * An action object with a type and optional payload.
 * Used internally by slices to dispatch typed actions.
 * 
 * @template P - The payload type
 */
export interface Action<P = unknown> {
    /**
     * The action type identifier.
     */
    type: string;

    /**
     * Optional payload data for the action.
     */
    payload?: P;
}

/**
 * A reducer function that handles a specific action type.
 * Receives the current state and action, returns the new state.
 * 
 * @template S - The state type
 * @template P - The action payload type
 */
export type CaseReducer<S, P = void> = (state: S, payload: P) => S;

/**
 * A map of reducer names to their handler functions.
 * 
 * @template S - The state type
 */
export type CaseReducers<S> = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [K: string]: CaseReducer<S, any>;
};

/**
 * An action creator function generated from a slice reducer.
 * Calling this function creates and returns an action object.
 * 
 * @template P - The payload type
 */
export type ActionCreator<P = void> = P extends void
    ? () => Action<void>
    : (payload: P) => Action<P>;

/**
 * Extracts action creators from a CaseReducers definition.
 * Each reducer becomes an action creator with matching payload type.
 * 
 * @template S - The state type
 * @template CR - The case reducers type
 */
export type SliceActions<S, CR extends CaseReducers<S>> = {
    [K in keyof CR]: CR[K] extends CaseReducer<S, infer P>
    ? ActionCreator<P>
    : never;
};

/**
 * A slice reducer function that handles actions dispatched to the slice.
 * 
 * @template S - The state type
 */
export type SliceReducer<S> = (state: S, action: Action) => S;

/**
 * Configuration options for creating a slice.
 * 
 * @template S - The state type
 * @template CR - The case reducers type
 */
export interface SliceConfig<S, CR extends CaseReducers<S>> {
    /**
     * A unique name for the slice.
     * This is used to prefix action types.
     */
    name: string;

    /**
     * The initial state for this slice.
     */
    initialState: S;

    /**
     * An object containing reducer functions.
     * Each key becomes an action type, each value handles that action.
     */
    reducers: CR;
}

/**
 * The result of createSlice, containing actions and reducer.
 * 
 * @template S - The state type
 * @template CR - The case reducers type
 */
export interface Slice<S, CR extends CaseReducers<S>> {
    /**
     * The slice name.
     */
    name: string;

    /**
     * Auto-generated action creators for each reducer.
     */
    actions: SliceActions<S, CR>;

    /**
     * The reducer function for this slice.
     */
    reducer: SliceReducer<S>;

    /**
     * Returns the initial state for this slice.
     */
    getInitialState: () => S;
}

/**
 * Configuration options for the persist plugin.
 * 
 * **Important**: The persist plugin is a convenience feature for storing
 * client-side state. It is NOT encryption and should NOT be used for
 * sensitive data like passwords or tokens.
 */
export interface PersistConfig {
    /**
     * The storage key used to save state.
     */
    key: string;

    /**
     * Optional version number for the persisted state.
     * Recommended to help with migrations when state structure changes.
     * 
     * When the version changes, you can implement a migration strategy
     * or simply clear the old state and start fresh.
     * 
     * @example
     * ```ts
     * persist(store, {
     *   key: 'my-app',
     *   version: 1, // Increment when state structure changes
     * });
     * ```
     */
    version?: number;

    /**
     * The storage mechanism to use.
     * Defaults to localStorage if available.
     */
    storage?: Storage;

    /**
     * Optional list of state keys to persist.
     * If not specified, the entire state is persisted.
     */
    whitelist?: string[];

    /**
     * Optional list of state keys to exclude from persistence.
     */
    blacklist?: string[];

    /**
     * Debounce time in milliseconds for saving state.
     * Defaults to 100ms to avoid excessive writes.
     */
    debounce?: number;
}

