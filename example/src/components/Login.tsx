/**
 * ControlleX Social - Login Component
 * 
 * Authentication page with demo user quick-login buttons.
 */

import React, { useState } from 'react';
import { useStore } from 'controllex/react';
import { login, themeStore, toggleTheme } from '../stores';
import { demoUsers } from '../data';

interface LoginProps {
    onLoginSuccess: () => void;
}

export function Login({ onLoginSuccess }: LoginProps) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const theme = useStore(themeStore, (s) => s.theme);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        const success = login(username, password);
        if (success) {
            onLoginSuccess();
        } else {
            setError('Invalid username or password');
        }
    };

    const handleDemoLogin = (demoUsername: string, demoPassword: string) => {
        const success = login(demoUsername, demoPassword);
        if (success) {
            onLoginSuccess();
        }
    };

    return (
        <div className="login-page">
            <button
                className="btn btn-ghost btn-icon theme-toggle"
                onClick={toggleTheme}
                title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                style={{ position: 'absolute', top: '1rem', right: '1rem' }}
            >
                {theme === 'light' ? '🌙' : '☀️'}
            </button>
            <div className="login-card fade-in">
                <div className="login-header">
                    <div className="logo" style={{ justifyContent: 'center' }}>
                        <span className="logo-icon">🔗</span>
                        <span>ControlleX Social</span>
                    </div>
                    <p style={{ marginTop: '0.5rem' }}>
                        Learn state management by doing!
                    </p>
                </div>

                <form className="login-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="username">Username</label>
                        <input
                            id="username"
                            type="text"
                            className="form-input"
                            placeholder="Enter your username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            autoComplete="username"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            className="form-input"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            autoComplete="current-password"
                        />
                    </div>

                    {error && <div className="login-error">{error}</div>}

                    <button type="submit" className="btn btn-primary w-full">
                        Sign In
                    </button>
                </form>

                <div className="demo-users">
                    <h3>📚 Demo Users (Quick Login)</h3>
                    <div className="demo-user-list">
                        {demoUsers.map((user) => (
                            <button
                                key={user.id}
                                className="demo-user-btn"
                                onClick={() => handleDemoLogin(user.username, user.password)}
                            >
                                <span className="demo-user-avatar">{user.avatar}</span>
                                <div className="demo-user-info">
                                    <div className="demo-user-name">{user.name}</div>
                                    <div className="demo-user-role">{user.role}</div>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
