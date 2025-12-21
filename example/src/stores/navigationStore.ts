/**
 * ControlleX Social - Navigation Store
 * 
 * Manages navigation state across the application.
 * Allows any component to navigate without prop drilling.
 */

import { createStore } from 'controllex';

export type View = 'feed' | 'profile' | 'connections' | 'messages';

export interface NavigationState {
    currentView: View;
    // Store user ID when viewing another user's profile
    viewingUserId: string | null;
}

const initialState: NavigationState = {
    currentView: 'feed',
    viewingUserId: null,
};

export const navigationStore = createStore<NavigationState>({ initialState });

// Actions
export function navigateTo(view: View): void {
    navigationStore.setState({
        currentView: view,
        viewingUserId: null
    });
}

export function viewUserProfile(userId: string): void {
    navigationStore.setState({
        currentView: 'profile',
        viewingUserId: userId,
    });
}
