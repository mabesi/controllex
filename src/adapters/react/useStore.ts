/**
 * ControlleX - React Adapter
 * 
 * React hooks for using ControlleX stores with automatic re-rendering.
 * This adapter provides seamless integration with React components.
 */

import { useSyncExternalStore, useCallback, useRef } from 'react';
import type { Store, Selector } from '../../core/types';

/**
 * React hook for subscribing to a ControlleX store.
 * 
 * This hook uses React 18's useSyncExternalStore for optimal performance
 * and concurrent rendering compatibility. It automatically handles
 * subscription and cleanup.
 * 
 * @example
 * // Without selector (subscribes to entire state)
 * function Counter() {
 *   const state = useStore(counterStore);
 *   return <div>{state.count}</div>;
 * }
 * 
 * @example
 * // With selector (only re-renders when selected value changes)
 * function UserName() {
 *   const userName = useStore(userStore, (state) => state.user?.name);
 *   return <div>{userName || 'Guest'}</div>;
 * }
 * 
 * @example
 * // With derived value selector
 * function TotalItems() {
 *   const total = useStore(cartStore, (state) => 
 *     state.items.reduce((sum, item) => sum + item.quantity, 0)
 *   );
 *   return <div>Total: {total}</div>;
 * }
 * 
 * @template T - The store state type
 * @template R - The selected value type (defaults to T)
 * @param store - The ControlleX store to subscribe to
 * @param selector - Optional function to select a portion of state
 * @returns The selected state value (or full state if no selector)
 */
export function useStore<T extends object>(store: Store<T>): T;
export function useStore<T extends object, R>(
    store: Store<T>,
    selector: Selector<T, R>
): R;
export function useStore<T extends object, R = T>(
    store: Store<T>,
    selector?: Selector<T, R>
): T | R {
    // Cache the selector in a ref to maintain stable reference
    const selectorRef = useRef(selector);
    selectorRef.current = selector;

    // Cache for the snapshot result to provide stable references
    const snapshotCache = useRef<{ state: T; selected: T | R } | null>(null);

    // Subscribe function for useSyncExternalStore
    const subscribe = useCallback(
        (onStoreChange: () => void) => {
            return store.subscribe(onStoreChange);
        },
        [store]
    );

    // Snapshot function for useSyncExternalStore
    // This must return a cached value to avoid infinite loops
    const getSnapshot = useCallback(() => {
        const state = store.getState();
        const currentSelector = selectorRef.current;

        // If state reference hasn't changed, return cached value
        if (snapshotCache.current && snapshotCache.current.state === state) {
            return snapshotCache.current.selected;
        }

        // Calculate new selected value
        const selected = currentSelector ? currentSelector(state) : state;

        // Cache the result
        snapshotCache.current = { state, selected };

        return selected;
    }, [store]);

    // Server snapshot (for SSR)
    const getServerSnapshot = getSnapshot;

    // Use React 18's useSyncExternalStore for proper concurrent mode support
    return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/**
 * Creates a typed hook for a specific store.
 * 
 * This is useful when you want to avoid passing the store to every useStore call.
 * It creates a custom hook that's already bound to your store.
 * 
 * @example
 * // Create a typed hook for your store
 * const useCounterStore = createStoreHook(counterStore);
 * 
 * // Use it in components
 * function Counter() {
 *   const count = useCounterStore((state) => state.count);
 *   return <div>{count}</div>;
 * }
 * 
 * @template T - The store state type
 * @param store - The ControlleX store
 * @returns A custom hook bound to the store
 */
export function createStoreHook<T extends object>(
    store: Store<T>
): {
    (): T;
    <R>(selector: Selector<T, R>): R;
} {
    function useStoreHook(): T;
    function useStoreHook<R>(selector: Selector<T, R>): R;
    function useStoreHook<R = T>(selector?: Selector<T, R>): T | R {
        return useStore(store, selector as Selector<T, R>);
    }

    return useStoreHook;
}

/**
 * React hook for getting a dispatch function to update store state.
 * 
 * This provides an alternative API that's similar to useReducer's dispatch.
 * Useful when you want to separate state reading from state writing.
 * 
 * @example
 * function Counter() {
 *   const dispatch = useStoreDispatch(counterStore);
 *   
 *   return (
 *     <button onClick={() => dispatch({ count: prev => prev + 1 })}>
 *       Increment
 *     </button>
 *   );
 * }
 * 
 * @template T - The store state type
 * @param store - The ControlleX store
 * @returns The store's setState function
 */
export function useStoreDispatch<T extends object>(
    store: Store<T>
): Store<T>['setState'] {
    return store.setState;
}
