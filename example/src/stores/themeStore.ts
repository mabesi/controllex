/**
 * ControlleX Social - Theme Store
 * 
 * Manages the application theme (light/dark) with localStorage persistence.
 */

import { createStore, persist } from 'controllex';

export type Theme = 'light' | 'dark';

export interface ThemeState {
    theme: Theme;
}

const initialState: ThemeState = {
    theme: 'light',
};

const store = createStore<ThemeState>({ initialState });

export const themeStore = persist(store, {
    key: 'controllex-social-theme',
    version: 1,
});

// Apply theme to document on state change
themeStore.subscribe(() => {
    const { theme } = themeStore.getState();
    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    } else {
        document.documentElement.removeAttribute('data-theme');
    }
});

// Apply initial theme on load
const applyInitialTheme = () => {
    const { theme } = themeStore.getState();
    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
};
applyInitialTheme();

// Actions
export function toggleTheme(): void {
    themeStore.setState(state => ({
        theme: state.theme === 'light' ? 'dark' : 'light',
    }));
}

export function setTheme(theme: Theme): void {
    themeStore.setState({ theme });
}
