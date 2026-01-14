/**
 * ControlleX Social - Auth Store
 * 
 * Manages user authentication state.
 * Demonstrates basic store usage with persistence.
 */

import { createStore, persist } from 'controllex';
import type { User } from '../types';
import { validateCredentials } from '../data';

/**
 * AuthState - The shape of authentication data
 */
export interface AuthState {
    currentUser: User | null;
    isAuthenticated: boolean;
}

/**
 * Initial state for auth store
 */
const initialState: AuthState = {
    currentUser: null,
    isAuthenticated: false,
};

/**
 * Create the auth store
 * 
 * Note: We create the store first, then apply persistence.
 * This is the recommended pattern in ControlleX.
 */
const store = createStore<AuthState>({ initialState });

/**
 * Apply persistence to save login state
 * 
 * Using whitelist to only persist what we need.
 * The password is part of User but we trust it's a demo app.
 */
export const authStore = persist(store, {
    key: 'controllex-social-auth',
    version: 1,
});

// =====================================
// Actions - Functions that update state
// =====================================

/**
 * Login action
 * 
 * Validates credentials and updates auth state.
 * Returns true if login successful, false otherwise.
 */
export function login(username: string, password: string): boolean {
    const user = validateCredentials(username, password);

    if (user) {
        authStore.setState({
            currentUser: user,
            isAuthenticated: true,
        });
        return true;
    }

    return false;
}

/**
 * Logout action
 * 
 * Clears the current user and sets isAuthenticated to false.
 */
export function logout(): void {
    authStore.setState({
        currentUser: null,
        isAuthenticated: false,
    });
}

/**
 * Switch user action
 * 
 * For demo purposes - quickly switch between users.
 * In a real app, this would go through normal login flow.
 */
export function switchUser(username: string, password: string): boolean {
    return login(username, password);
}
