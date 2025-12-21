/**
 * ControlleX Social - Messages Component
 * 
 * Private messaging with conversations.
 */

import React, { useState, useEffect, useRef } from 'react';
import { useStore } from 'controllex/react';
import {
    authStore,
    messagesStore,
    connectionsStore,
    getUserConnections,
    getConversation,
    getConversationKey,
    getOtherParticipant,
    getUserConversations,
    sendMessage,
    markConversationAsRead,
} from '../stores';
import { findUserById } from '../data';

export function Messages() {
    const currentUser = useStore(authStore, (s) => s.currentUser);
    const connections = useStore(connectionsStore, (s) =>
        currentUser ? getUserConnections(s, currentUser.id) : []
    );
    const conversationKeys = useStore(messagesStore, (s) =>
        currentUser ? getUserConversations(s, currentUser.id) : []
    );

    const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
    const [messageText, setMessageText] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const messages = useStore(messagesStore, (s) =>
        currentUser && selectedUserId
            ? getConversation(s, currentUser.id, selectedUserId)
            : []
    );

    // Scroll to bottom when messages change
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    // Mark as read when conversation is opened
    useEffect(() => {
        if (currentUser && selectedUserId) {
            const key = getConversationKey(currentUser.id, selectedUserId);
            markConversationAsRead(key, currentUser.id);
        }
    }, [currentUser, selectedUserId, messages.length]);

    if (!currentUser) return null;

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (messageText.trim() && selectedUserId) {
            sendMessage(currentUser.id, selectedUserId, messageText.trim());
            setMessageText('');
        }
    };

    // Get all users with existing conversations or connections
    const chatUsers = new Set<string>();
    conversationKeys.forEach((key) => {
        const other = getOtherParticipant(key, currentUser.id);
        chatUsers.add(other);
    });
    connections.forEach((id) => chatUsers.add(id));

    const selectedUser = selectedUserId ? findUserById(selectedUserId) : null;

    return (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <div className="messages-layout">
                {/* Conversations List */}
                <div className="conversations-list" style={{ padding: '1rem' }}>
                    <h3 style={{ marginBottom: '1rem', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                        Conversations
                    </h3>

                    {chatUsers.size === 0 ? (
                        <div className="text-center text-muted text-sm" style={{ padding: '2rem 0' }}>
                            <p>No conversations yet.</p>
                            <p>Connect with users first!</p>
                        </div>
                    ) : (
                        Array.from(chatUsers).map((userId) => {
                            const user = findUserById(userId);
                            if (!user) return null;

                            const convMessages = getConversation(messagesStore.getState(), currentUser.id, userId);
                            const lastMsg = convMessages[convMessages.length - 1];
                            const hasUnread = lastMsg && !lastMsg.read && lastMsg.toUserId === currentUser.id;

                            return (
                                <div
                                    key={userId}
                                    className={`conversation-item ${selectedUserId === userId ? 'active' : ''}`}
                                    onClick={() => setSelectedUserId(userId)}
                                >
                                    <span className="conversation-avatar">{user.avatar}</span>
                                    <div className="conversation-info">
                                        <div className="conversation-name">{user.name}</div>
                                        {lastMsg && (
                                            <div className="conversation-preview">
                                                {lastMsg.fromUserId === currentUser.id ? 'You: ' : ''}
                                                {lastMsg.content}
                                            </div>
                                        )}
                                    </div>
                                    {hasUnread && <div className="conversation-unread" />}
                                </div>
                            );
                        })
                    )}
                </div>

                {/* Chat Area */}
                <div className="chat-container" style={{ padding: '1rem' }}>
                    {selectedUser ? (
                        <>
                            <div className="chat-header">
                                <span style={{ fontSize: '1.5rem' }}>{selectedUser.avatar}</span>
                                <div>
                                    <div style={{ fontWeight: 600 }}>{selectedUser.name}</div>
                                    <div className="text-muted text-sm">{selectedUser.role}</div>
                                </div>
                            </div>

                            <div className="chat-messages">
                                {messages.length === 0 ? (
                                    <div className="text-center text-muted" style={{ marginTop: '2rem' }}>
                                        <p>No messages yet.</p>
                                        <p className="text-sm">Say hello! 👋</p>
                                    </div>
                                ) : (
                                    messages.map((msg) => {
                                        const isSent = msg.fromUserId === currentUser.id;
                                        return (
                                            <div
                                                key={msg.id}
                                                className={`message ${isSent ? 'sent' : 'received'}`}
                                            >
                                                <div className="message-bubble">
                                                    {msg.content}
                                                </div>
                                                <div className="message-time">
                                                    {new Date(msg.createdAt).toLocaleTimeString([], {
                                                        hour: '2-digit',
                                                        minute: '2-digit',
                                                    })}
                                                </div>
                                            </div>
                                        );
                                    })
                                )}
                                <div ref={messagesEndRef} />
                            </div>

                            <form className="chat-input-form" onSubmit={handleSendMessage}>
                                <input
                                    type="text"
                                    className="chat-input"
                                    placeholder={`Message ${selectedUser.name}...`}
                                    value={messageText}
                                    onChange={(e) => setMessageText(e.target.value)}
                                />
                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    disabled={!messageText.trim()}
                                >
                                    Send
                                </button>
                            </form>
                        </>
                    ) : (
                        <div className="text-center text-muted" style={{ marginTop: '4rem' }}>
                            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>💬</div>
                            <p>Select a conversation to start messaging</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
