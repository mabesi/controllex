/**
 * ControlleX - Persist Plugin
 * 
 * A plugin for persisting store state to localStorage (or custom storage).
 * This enables state to survive page reloads and browser sessions.
 * 
 * **Important**: This is a convenience feature, NOT encryption.
 * Do not use for sensitive data like passwords or tokens.
 */

import type { Store, PersistConfig } from '../core/types';

/**
 * Checks if we're in development mode.
 */
const isDev = typeof process !== 'undefined' && process.env?.NODE_ENV !== 'production';

/**
 * Default debounce time for saving state (in milliseconds).
 * This prevents excessive writes during rapid state updates.
 */
const DEFAULT_DEBOUNCE_MS = 100;

/**
 * Storage key suffix for version tracking.
 */
const VERSION_SUFFIX = '__version';

/**
 * Simple debounce utility function.
 * Delays function execution until after a specified wait time has elapsed
 * since the last call.
 * 
 * @param fn - Function to debounce
 * @param wait - Milliseconds to wait
 * @returns Debounced function
 */
function debounce<T extends (...args: unknown[]) => void>(
    fn: T,
    wait: number
): T {
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    return ((...args: unknown[]) => {
        if (timeoutId) {
            clearTimeout(timeoutId);
        }
        timeoutId = setTimeout(() => {
            fn(...args);
            timeoutId = null;
        }, wait);
    }) as T;
}

/**
 * Filters state based on whitelist/blacklist configuration.
 * 
 * @param state - The full state object
 * @param whitelist - Keys to include (if specified)
 * @param blacklist - Keys to exclude (if specified)
 * @returns Filtered state object
 */
function filterState<T extends object>(
    state: T,
    whitelist?: string[],
    blacklist?: string[]
): Partial<T> {
    const result: Partial<T> = {};

    Object.keys(state).forEach((key) => {
        // If whitelist is specified, only include whitelisted keys
        if (whitelist && !whitelist.includes(key)) {
            return;
        }
        // If blacklist is specified, exclude blacklisted keys
        if (blacklist && blacklist.includes(key)) {
            return;
        }
        (result as Record<string, unknown>)[key] = (state as Record<string, unknown>)[key];
    });

    return result;
}

/**
 * Safely serializes state to JSON string.
 * Handles circular references and other serialization errors.
 * 
 * @param state - State to serialize
 * @returns JSON string or null if serialization fails
 */
function safeSerialize<T>(state: T): string | null {
    try {
        return JSON.stringify(state);
    } catch (error) {
        console.error('[ControlleX Persist] Failed to serialize state:', error);
        return null;
    }
}

/**
 * Safely parses JSON string to state object.
 * Handles parse errors gracefully.
 * 
 * @param json - JSON string to parse
 * @returns Parsed object or null if parsing fails
 */
function safeParse<T>(json: string): T | null {
    try {
        return JSON.parse(json) as T;
    } catch (error) {
        console.error('[ControlleX Persist] Failed to parse stored state:', error);
        return null;
    }
}

/**
 * Checks if storage is available and working.
 * Some browsers disable localStorage in private mode.
 * 
 * @param storage - Storage to check
 * @returns True if storage is available
 */
function isStorageAvailable(storage: Storage): boolean {
    try {
        const testKey = '__controllex_test__';
        storage.setItem(testKey, 'test');
        storage.removeItem(testKey);
        return true;
    } catch {
        return false;
    }
}

/**
 * Creates a persist-enabled store wrapper.
 * 
 * This function wraps an existing store to add persistence capabilities.
 * State is automatically saved to storage on changes and restored on initialization.
 * 
 * @example
 * import { createStore } from 'controllex';
 * import { persist } from 'controllex/plugins';
 * 
 * const store = createStore({
 *   initialState: { count: 0, user: null }
 * });
 * 
 * // Enable persistence
 * const persistedStore = persist(store, {
 *   key: 'my-app-state',
 *   whitelist: ['user'], // Only persist user data
 * });
 * 
 * // Use persistedStore like a normal store
 * persistedStore.setState({ count: 1 }); // Not persisted (not in whitelist)
 * persistedStore.setState({ user: { name: 'John' } }); // Persisted
 * 
 * @template T - The state type
 * @param store - The store to add persistence to
 * @param config - Persistence configuration
 * @returns Persisted store with same API as original
 */
export function persist<T extends object>(
    store: Store<T>,
    config: PersistConfig
): Store<T> {
    const {
        key,
        version,
        storage = typeof window !== 'undefined' ? window.localStorage : null,
        whitelist,
        blacklist,
        debounce: debounceMs = DEFAULT_DEBOUNCE_MS,
    } = config;

    // Dev mode warning: recommend using version
    if (isDev && version === undefined) {
        console.warn(
            `[ControlleX Persist] Consider adding a 'version' to your persist config for "${key}". ` +
            `This helps with migrations when your state structure changes. ` +
            `Example: persist(store, { key: '${key}', version: 1 })`
        );
    }

    // Check if storage is available
    if (!storage || !isStorageAvailable(storage)) {
        console.warn('[ControlleX Persist] Storage is not available. Persistence disabled.');
        return store;
    }

    /**
     * Checks if the stored version matches the current version.
     * Returns true if versions match or no version tracking is used.
     */
    const checkVersion = (): boolean => {
        if (version === undefined) {
            return true; // No version tracking
        }

        try {
            const storedVersion = storage.getItem(key + VERSION_SUFFIX);
            return storedVersion === String(version);
        } catch {
            return false;
        }
    };

    /**
     * Saves the version to storage.
     */
    const saveVersion = () => {
        if (version !== undefined) {
            try {
                storage.setItem(key + VERSION_SUFFIX, String(version));
            } catch (error) {
                console.error('[ControlleX Persist] Failed to save version:', error);
            }
        }
    };

    /**
     * Saves the current state to storage.
     */
    const saveState = () => {
        const currentState = store.getState();
        const filteredState = filterState(currentState, whitelist, blacklist);
        const serialized = safeSerialize(filteredState);

        if (serialized) {
            try {
                storage.setItem(key, serialized);
                saveVersion();
            } catch (error) {
                console.error('[ControlleX Persist] Failed to save state:', error);
            }
        }
    };

    // Create debounced save function
    const debouncedSaveState = debounce(saveState, debounceMs);

    /**
     * Loads state from storage and merges with current state.
     */
    const loadState = () => {
        try {
            // Check version first
            if (!checkVersion()) {
                if (isDev) {
                    console.info(
                        `[ControlleX Persist] Version mismatch for "${key}". ` +
                        `Stored state will be cleared and reinitialized.`
                    );
                }
                // Clear old state on version mismatch
                storage.removeItem(key);
                storage.removeItem(key + VERSION_SUFFIX);
                saveVersion();
                return;
            }

            const serialized = storage.getItem(key);
            if (serialized) {
                const parsedState = safeParse<Partial<T>>(serialized);
                if (parsedState) {
                    // Merge persisted state with current state
                    store.setState((currentState) => ({
                        ...currentState,
                        ...parsedState,
                    }));
                }
            }
        } catch (error) {
            console.error('[ControlleX Persist] Failed to load state:', error);
        }
    };

    // Load persisted state on initialization
    loadState();

    // Subscribe to state changes to persist
    store.subscribe(debouncedSaveState);

    // Return the original store (it's already enhanced)
    return store;
}

/**
 * Clears persisted state from storage.
 * Useful for logout or reset scenarios.
 * 
 * @example
 * import { clearPersistedState } from 'controllex/plugins';
 * 
 * // On logout
 * clearPersistedState('my-app-state');
 * 
 * @param key - The storage key used during persist configuration
 * @param storage - Optional storage instance (defaults to localStorage)
 */
export function clearPersistedState(
    key: string,
    storage: Storage = typeof window !== 'undefined' ? window.localStorage : null!
): void {
    if (!storage) {
        console.warn('[ControlleX Persist] Storage is not available.');
        return;
    }

    try {
        storage.removeItem(key);
    } catch (error) {
        console.error('[ControlleX Persist] Failed to clear persisted state:', error);
    }
}
