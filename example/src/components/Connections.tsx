/**
 * ControlleX Social - Connections Component
 * 
 * Manage connections and connection requests.
 */

import { useStore } from 'controllex/react';
import {
    authStore,
    connectionsStore,
    getUserConnections,
    getPendingRequests,
    getSentRequests,
    areConnected,
    hasPendingRequest,
    sendConnectionRequest,
    acceptConnectionRequest,
    rejectConnectionRequest,
    removeConnection,
} from '../stores';
import { demoUsers, findUserById } from '../data';

export function Connections() {
    const currentUser = useStore(authStore, (s) => s.currentUser);
    const connections = useStore(connectionsStore, (s) =>
        currentUser ? getUserConnections(s, currentUser.id) : []
    );
    const pendingRequests = useStore(connectionsStore, (s) =>
        currentUser ? getPendingRequests(s, currentUser.id) : []
    );
    const sentRequests = useStore(connectionsStore, (s) =>
        currentUser ? getSentRequests(s, currentUser.id) : []
    );

    if (!currentUser) return null;

    // Get users that are not connected and don't have pending requests
    const otherUsers = demoUsers.filter((user) => {
        if (user.id === currentUser.id) return false;
        const state = connectionsStore.getState();
        if (areConnected(state, currentUser.id, user.id)) return false;
        if (hasPendingRequest(state, currentUser.id, user.id)) return false;
        if (hasPendingRequest(state, user.id, currentUser.id)) return false;
        return true;
    });

    return (
        <div>
            {/* Pending Requests */}
            {pendingRequests.length > 0 && (
                <section className="connections-section">
                    <h2 className="section-title">📥 Pending Requests</h2>
                    {pendingRequests.map((request) => {
                        const fromUser = findUserById(request.fromUserId);
                        if (!fromUser) return null;

                        return (
                            <div key={request.id} className="connection-card card">
                                <span style={{ fontSize: '2rem' }}>{fromUser.avatar}</span>
                                <div className="connection-info">
                                    <div className="connection-name">{fromUser.name}</div>
                                    <div className="connection-role">{fromUser.role}</div>
                                </div>
                                <div className="connection-actions">
                                    <button
                                        className="btn btn-success btn-sm"
                                        onClick={() => acceptConnectionRequest(request.id)}
                                    >
                                        Accept
                                    </button>
                                    <button
                                        className="btn btn-secondary btn-sm"
                                        onClick={() => rejectConnectionRequest(request.id)}
                                    >
                                        Decline
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </section>
            )}

            {/* Sent Requests */}
            {sentRequests.length > 0 && (
                <section className="connections-section">
                    <h2 className="section-title">📤 Sent Requests</h2>
                    {sentRequests.map((request) => {
                        const toUser = findUserById(request.toUserId);
                        if (!toUser) return null;

                        return (
                            <div key={request.id} className="connection-card card">
                                <span style={{ fontSize: '2rem' }}>{toUser.avatar}</span>
                                <div className="connection-info">
                                    <div className="connection-name">{toUser.name}</div>
                                    <div className="connection-role">{toUser.role}</div>
                                </div>
                                <span className="text-muted text-sm">Pending...</span>
                            </div>
                        );
                    })}
                </section>
            )}

            {/* Current Connections */}
            <section className="connections-section">
                <h2 className="section-title">👥 Your Connections</h2>
                {connections.length === 0 ? (
                    <div className="empty-state card">
                        <div className="empty-state-icon">🤝</div>
                        <p>No connections yet.</p>
                        <p className="text-muted text-sm">
                            Connect with other users to start messaging!
                        </p>
                    </div>
                ) : (
                    connections.map((userId) => {
                        const user = findUserById(userId);
                        if (!user) return null;

                        return (
                            <div key={userId} className="connection-card card">
                                <span style={{ fontSize: '2rem' }}>{user.avatar}</span>
                                <div className="connection-info">
                                    <div className="connection-name">{user.name}</div>
                                    <div className="connection-role">{user.role}</div>
                                </div>
                                <div className="connection-actions">
                                    <button
                                        className="btn btn-secondary btn-sm"
                                        onClick={() => removeConnection(currentUser.id, userId)}
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        );
                    })
                )}
            </section>

            {/* Find Users */}
            {otherUsers.length > 0 && (
                <section className="connections-section">
                    <h2 className="section-title">🔍 Find Users</h2>
                    {otherUsers.map((user) => (
                        <div key={user.id} className="connection-card card">
                            <span style={{ fontSize: '2rem' }}>{user.avatar}</span>
                            <div className="connection-info">
                                <div className="connection-name">{user.name}</div>
                                <div className="connection-role">{user.role}</div>
                            </div>
                            <button
                                className="btn btn-primary btn-sm"
                                onClick={() => sendConnectionRequest(currentUser.id, user.id)}
                            >
                                Connect
                            </button>
                        </div>
                    ))}
                </section>
            )}
        </div>
    );
}
