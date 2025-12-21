/**
 * ControlleX Social - Header Component
 * 
 * Navigation header with user menu and theme toggle.
 */

import { useStore } from 'controllex/react';
import { authStore, logout, messagesStore, getTotalUnread, connectionsStore, getPendingRequests, themeStore, toggleTheme } from '../stores';

interface HeaderProps {
    currentView: string;
    onNavigate: (view: string) => void;
}

export function Header({ currentView, onNavigate }: HeaderProps) {
    const currentUser = useStore(authStore, (s) => s.currentUser);
    const theme = useStore(themeStore, (s) => s.theme);
    const unreadMessages = useStore(messagesStore, () =>
        currentUser ? getTotalUnread(currentUser.id) : 0
    );
    const pendingRequests = useStore(connectionsStore, (s) =>
        currentUser ? getPendingRequests(s, currentUser.id).length : 0
    );

    if (!currentUser) return null;

    return (
        <header className="app-header">
            <div className="header-content">
                <div className="logo" onClick={() => onNavigate('feed')} style={{ cursor: 'pointer' }}>
                    <span className="logo-icon">🔗</span>
                    <span>ControlleX Social</span>
                </div>

                <nav className="nav">
                    <button
                        className={`nav-link ${currentView === 'feed' ? 'active' : ''}`}
                        onClick={() => onNavigate('feed')}
                    >
                        📰 Feed
                    </button>
                    <button
                        className={`nav-link ${currentView === 'connections' ? 'active' : ''}`}
                        onClick={() => onNavigate('connections')}
                    >
                        🔗 Connections
                        {pendingRequests > 0 && (
                            <span className="nav-badge">{pendingRequests}</span>
                        )}
                    </button>
                    <button
                        className={`nav-link ${currentView === 'messages' ? 'active' : ''}`}
                        onClick={() => onNavigate('messages')}
                    >
                        💬 Messages
                        {unreadMessages > 0 && (
                            <span className="nav-badge">{unreadMessages}</span>
                        )}
                    </button>
                    <button
                        className={`nav-link ${currentView === 'profile' ? 'active' : ''}`}
                        onClick={() => onNavigate('profile')}
                    >
                        👤 Profile
                    </button>
                </nav>

                <div className="user-menu">
                    <button
                        className="btn btn-ghost btn-icon theme-toggle"
                        onClick={toggleTheme}
                        title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                    >
                        {theme === 'light' ? '🌙' : '☀️'}
                    </button>
                    <span
                        className="user-avatar"
                        title={currentUser.name}
                        onClick={() => onNavigate('profile')}
                    >
                        {currentUser.avatar}
                    </span>
                    <button className="btn btn-ghost btn-sm" onClick={logout}>
                        Logout
                    </button>
                </div>
            </div>
        </header>
    );
}
