/**
 * ControlleX Social - Connections Store
 * 
 * Manages user connections (friends) and connection requests.
 * Demonstrates state with relationships between entities.
 */

import { createStore, persist } from 'controllex';
import type { ConnectionRequest } from '../types';

/**
 * ConnectionsState - Manages social connections
 */
export interface ConnectionsState {
    // Map of userId -> array of connected userIds
    connections: Record<string, string[]>;
    // Pending connection requests
    requests: ConnectionRequest[];
}

/**
 * Initial state with some demo connections
 */
const initialState: ConnectionsState = {
    connections: {
        'user-alice': ['user-bob'], // Alice and Bob are connected
        'user-bob': ['user-alice'],
    },
    requests: [],
};

/**
 * Create and persist the connections store
 */
const store = createStore<ConnectionsState>({ initialState });

export const connectionsStore = persist(store, {
    key: 'controllex-social-connections',
    version: 1,
});

// =====================================
// Selectors
// =====================================

/**
 * Check if two users are connected
 */
export function areConnected(state: ConnectionsState, userId1: string, userId2: string): boolean {
    return state.connections[userId1]?.includes(userId2) ?? false;
}

/**
 * Get all connections for a user
 */
export function getUserConnections(state: ConnectionsState, userId: string): string[] {
    return state.connections[userId] ?? [];
}

/**
 * Get pending requests for a user (incoming)
 */
export function getPendingRequests(state: ConnectionsState, userId: string): ConnectionRequest[] {
    return state.requests.filter(r => r.toUserId === userId && r.status === 'pending');
}

/**
 * Get sent requests by a user (outgoing)
 */
export function getSentRequests(state: ConnectionsState, userId: string): ConnectionRequest[] {
    return state.requests.filter(r => r.fromUserId === userId && r.status === 'pending');
}

/**
 * Check if a request exists between users
 */
export function hasPendingRequest(state: ConnectionsState, fromId: string, toId: string): boolean {
    return state.requests.some(
        r => r.fromUserId === fromId && r.toUserId === toId && r.status === 'pending'
    );
}

// =====================================
// Actions
// =====================================

/**
 * Send a connection request
 */
export function sendConnectionRequest(fromUserId: string, toUserId: string): boolean {
    const state = connectionsStore.getState();

    // Check if already connected
    if (areConnected(state, fromUserId, toUserId)) {
        return false;
    }

    // Check if request already exists
    if (hasPendingRequest(state, fromUserId, toUserId)) {
        return false;
    }

    const newRequest: ConnectionRequest = {
        id: `request-${Date.now()}`,
        fromUserId,
        toUserId,
        status: 'pending',
        createdAt: new Date().toISOString(),
    };

    connectionsStore.setState(state => ({
        ...state,
        requests: [...state.requests, newRequest],
    }));

    return true;
}

/**
 * Accept a connection request
 */
export function acceptConnectionRequest(requestId: string): void {
    const state = connectionsStore.getState();
    const request = state.requests.find(r => r.id === requestId);

    if (!request || request.status !== 'pending') {
        return;
    }

    connectionsStore.setState(state => {
        const { fromUserId, toUserId } = request;

        return {
            ...state,
            // Create bidirectional connection
            connections: {
                ...state.connections,
                [fromUserId]: [...(state.connections[fromUserId] ?? []), toUserId],
                [toUserId]: [...(state.connections[toUserId] ?? []), fromUserId],
            },
            // Update request status
            requests: state.requests.map(r =>
                r.id === requestId ? { ...r, status: 'accepted' as const } : r
            ),
        };
    });
}

/**
 * Reject a connection request
 */
export function rejectConnectionRequest(requestId: string): void {
    connectionsStore.setState(state => ({
        ...state,
        requests: state.requests.map(r =>
            r.id === requestId ? { ...r, status: 'rejected' as const } : r
        ),
    }));
}

/**
 * Remove a connection
 */
export function removeConnection(userId1: string, userId2: string): void {
    connectionsStore.setState(state => ({
        ...state,
        connections: {
            ...state.connections,
            [userId1]: (state.connections[userId1] ?? []).filter(id => id !== userId2),
            [userId2]: (state.connections[userId2] ?? []).filter(id => id !== userId1),
        },
    }));
}
