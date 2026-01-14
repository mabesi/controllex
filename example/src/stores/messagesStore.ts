/**
 * ControlleX Social - Messages Store
 * 
 * Manages private messaging between users.
 * Demonstrates conversation-based state organization.
 */

import { createStore, persist } from 'controllex';
import type { Message } from '../types';

/**
 * MessagesState - Manages private conversations
 */
export interface MessagesState {
    // Conversations indexed by a sorted key of participant IDs
    // e.g., "user-alice:user-bob" -> Message[]
    conversations: Record<string, Message[]>;
    // Unread count per user (recipient -> count)
    unreadCounts: Record<string, number>;
}

/**
 * Generate a consistent conversation key from two user IDs
 * Always sorts to ensure same key regardless of order
 */
export function getConversationKey(userId1: string, userId2: string): string {
    return [userId1, userId2].sort().join(':');
}

/**
 * Initial state with a demo conversation
 */
const initialState: MessagesState = {
    conversations: {
        [getConversationKey('user-alice', 'user-bob')]: [
            {
                id: 'msg-1',
                fromUserId: 'user-alice',
                toUserId: 'user-bob',
                content: 'Hey Bob! Welcome to ControlleX Social 👋',
                createdAt: '2024-01-15T09:00:00Z',
                read: true,
            },
            {
                id: 'msg-2',
                fromUserId: 'user-bob',
                toUserId: 'user-alice',
                content: 'Thanks Alice! This is a great demo app. I love how simple the state management is!',
                createdAt: '2024-01-15T09:05:00Z',
                read: true,
            },
            {
                id: 'msg-3',
                fromUserId: 'user-alice',
                toUserId: 'user-bob',
                content: 'Right? And all the messages are persisted to localStorage! Try refreshing the page 🚀',
                createdAt: '2024-01-15T09:10:00Z',
                read: true,
            },
        ],
    },
    unreadCounts: {},
};

/**
 * Create and persist the messages store
 */
const store = createStore<MessagesState>({ initialState });

export const messagesStore = persist(store, {
    key: 'controllex-social-messages',
    version: 1,
});

// =====================================
// Selectors
// =====================================

/**
 * Get messages for a conversation
 */
export function getConversation(state: MessagesState, userId1: string, userId2: string): Message[] {
    const key = getConversationKey(userId1, userId2);
    return state.conversations[key] ?? [];
}

/**
 * Get all conversation keys for a user
 */
export function getUserConversations(state: MessagesState, userId: string): string[] {
    return Object.keys(state.conversations).filter(key => key.includes(userId));
}

/**
 * Get unread count for a user
 */
export function getUnreadCount(state: MessagesState, userId: string): number {
    return state.unreadCounts[userId] ?? 0;
}

/**
 * Get the other participant from a conversation key
 */
export function getOtherParticipant(conversationKey: string, currentUserId: string): string {
    const [id1, id2] = conversationKey.split(':');
    return id1 === currentUserId ? id2 : id1;
}

/**
 * Get last message in a conversation
 */
export function getLastMessage(state: MessagesState, userId1: string, userId2: string): Message | null {
    const messages = getConversation(state, userId1, userId2);
    return messages.length > 0 ? messages[messages.length - 1] : null;
}

// =====================================
// Actions
// =====================================

/**
 * Send a message
 */
export function sendMessage(fromUserId: string, toUserId: string, content: string): void {
    const conversationKey = getConversationKey(fromUserId, toUserId);

    const newMessage: Message = {
        id: `msg-${Date.now()}`,
        fromUserId,
        toUserId,
        content,
        createdAt: new Date().toISOString(),
        read: false,
    };

    messagesStore.setState(state => ({
        ...state,
        conversations: {
            ...state.conversations,
            [conversationKey]: [...(state.conversations[conversationKey] ?? []), newMessage],
        },
        unreadCounts: {
            ...state.unreadCounts,
            [toUserId]: (state.unreadCounts[toUserId] ?? 0) + 1,
        },
    }));
}

/**
 * Mark messages as read in a conversation
 */
export function markConversationAsRead(conversationKey: string, userId: string): void {
    messagesStore.setState(state => {
        const messages = state.conversations[conversationKey] ?? [];
        const unreadToMark = messages.filter(m => m.toUserId === userId && !m.read).length;

        return {
            ...state,
            conversations: {
                ...state.conversations,
                [conversationKey]: messages.map(msg =>
                    msg.toUserId === userId ? { ...msg, read: true } : msg
                ),
            },
            unreadCounts: {
                ...state.unreadCounts,
                [userId]: Math.max(0, (state.unreadCounts[userId] ?? 0) - unreadToMark),
            },
        };
    });
}

/**
 * Get total unread messages for a user
 */
export function getTotalUnread(userId: string): number {
    const state = messagesStore.getState();
    let count = 0;

    Object.values(state.conversations).forEach(messages => {
        count += messages.filter(m => m.toUserId === userId && !m.read).length;
    });

    return count;
}
