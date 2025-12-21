/**
 * ControlleX Social - Type Definitions
 * 
 * Core types for the mini social network example.
 */

export type Language = 'en' | 'pt';

export interface User {
    id: string;
    username: string;
    password: string;
    name: string;
    avatar: string;
    bio: string;
    role: string;
    language: Language;
}

export interface Post {
    id: string;
    authorId: string;
    content: string;
    createdAt: string;
    topic: 'basics' | 'controllex' | 'react' | 'persistence' | 'patterns' | 'tips';
    language: Language;
}

export interface Comment {
    id: string;
    postId: string;
    authorId: string;
    content: string;
    createdAt: string;
}

export interface ConnectionRequest {
    id: string;
    fromUserId: string;
    toUserId: string;
    status: 'pending' | 'accepted' | 'rejected';
    createdAt: string;
}

export interface Message {
    id: string;
    fromUserId: string;
    toUserId: string;
    content: string;
    createdAt: string;
    read: boolean;
}

export interface Conversation {
    participantIds: [string, string];
    messages: Message[];
}
