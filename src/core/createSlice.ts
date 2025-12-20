/**
 * ControlleX - createSlice
 * 
 * A function for creating organized state "slices" with auto-generated actions.
 * This is the advanced API (Level 2) for larger applications.
 */

import type {
    Slice,
    SliceConfig,
    CaseReducers,
    Action,
    SliceActions,
    ActionCreator,
} from './types';

/**
 * Creates a slice with auto-generated action creators and a reducer.
 * 
 * A slice is a way to organize related state and its update logic together.
 * It automatically generates action creators from the reducer definitions,
 * making it easy to dispatch typed actions without manual boilerplate.
 * 
 * @example
 * // Level 2 - Advanced usage with slices
 * const counterSlice = createSlice({
 *   name: 'counter',
 *   initialState: { value: 0 },
 *   reducers: {
 *     increment: (state) => ({ ...state, value: state.value + 1 }),
 *     decrement: (state) => ({ ...state, value: state.value - 1 }),
 *     incrementBy: (state, amount: number) => ({ ...state, value: state.value + amount }),
 *   }
 * });
 * 
 * // Use the auto-generated actions
 * const action1 = counterSlice.actions.increment();
 * // { type: 'counter/increment' }
 * 
 * const action2 = counterSlice.actions.incrementBy(5);
 * // { type: 'counter/incrementBy', payload: 5 }
 * 
 * // Use the reducer to compute new state
 * const newState = counterSlice.reducer({ value: 0 }, action1);
 * // { value: 1 }
 * 
 * @template S - The state type for this slice
 * @template CR - The case reducers type (map of reducer functions)
 * @param config - Slice configuration with name, initialState, and reducers
 * @returns A slice object with actions, reducer, and getInitialState
 */
export function createSlice<S, CR extends CaseReducers<S>>(
    config: SliceConfig<S, CR>
): Slice<S, CR> {
    const { name, initialState, reducers } = config;

    // Generate action creators from reducer definitions
    const actions = {} as SliceActions<S, CR>;

    Object.keys(reducers).forEach((key) => {
        const actionType = `${name}/${key}`;

        // Create an action creator for this reducer
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (actions as any)[key] = ((payload?: unknown) => ({
            type: actionType,
            payload,
        })) as ActionCreator<unknown>;
    });

    /**
     * The reducer function for this slice.
     * Handles all actions that match the slice's action types.
     * 
     * @param state - Current state (defaults to initialState)
     * @param action - The action to process
     * @returns New state after applying the action
     */
    function reducer(state: S = initialState, action: Action): S {
        // Extract the reducer key from the action type
        const actionPrefix = `${name}/`;

        if (!action.type.startsWith(actionPrefix)) {
            // This action is not for this slice, return state unchanged
            return state;
        }

        const reducerKey = action.type.slice(actionPrefix.length);
        const caseReducer = reducers[reducerKey];

        if (caseReducer) {
            // Apply the case reducer
            return caseReducer(state, action.payload);
        }

        // No matching reducer, return state unchanged
        return state;
    }

    /**
     * Returns the initial state for this slice.
     * Useful for testing or resetting state.
     */
    function getInitialState(): S {
        return initialState;
    }

    return {
        name,
        actions,
        reducer,
        getInitialState,
    };
}
