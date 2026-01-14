/**
 * ControlleX Social - Posts Store
 * 
 * Manages posts, comments, and likes.
 * Demonstrates complex state with nested data structures.
 */

import { createStore, persist } from 'controllex';
import type { Post, Comment } from '../types';
import { seedPosts } from '../data';

/**
 * PostsState - Manages feed content and interactions
 */
export interface PostsState {
    posts: Post[];
    comments: Record<string, Comment[]>; // postId -> comments
    likes: Record<string, string[]>;      // postId -> userIds who liked
}

/**
 * Initial state with seed posts and comments
 */
const initialState: PostsState = {
    posts: seedPosts,
    comments: {
        // Carol's question about useStore (post-6)
        'post-6': [
            {
                id: 'comment-seed-1',
                postId: 'post-6',
                authorId: 'user-bob',
                content: 'Great question! The short answer: always use a selector for better performance. useStore(store) returns everything and causes unnecessary re-renders.',
                createdAt: '2025-11-12T10:30:00Z',
            },
            {
                id: 'comment-seed-2',
                postId: 'post-6',
                authorId: 'user-alice',
                content: 'I just wrote a detailed post answering this! Check it out 👆',
                createdAt: '2025-11-12T11:15:00Z',
            },
        ],
        // Carol's learning progress post (post-14)
        'post-14': [
            {
                id: 'comment-seed-3',
                postId: 'post-14',
                authorId: 'user-alice',
                content: 'Amazing progress Carol! 🎉 Keep going, you\'re doing great!',
                createdAt: '2025-12-10T12:00:00Z',
            },
            {
                id: 'comment-seed-4',
                postId: 'post-14',
                authorId: 'user-bob',
                content: 'My journey was similar! Day 10 was when everything clicked for me. 💡',
                createdAt: '2025-12-10T14:30:00Z',
            },
        ],
        // Pedro's question about useStore (post-19)
        'post-19': [
            {
                id: 'comment-seed-5',
                postId: 'post-19',
                authorId: 'user-marina',
                content: 'Boa pergunta! O Lucas acabou de responder em detalhe 👆',
                createdAt: '2025-11-13T12:00:00Z',
            },
            {
                id: 'comment-seed-6',
                postId: 'post-19',
                authorId: 'user-lucas',
                content: 'Fiz um post completo explicando isso! Dá uma olhada 😉',
                createdAt: '2025-11-13T11:45:00Z',
            },
        ],
        // Pedro's learning progress post (post-22)
        'post-22': [
            {
                id: 'comment-seed-7',
                postId: 'post-22',
                authorId: 'user-marina',
                content: 'Parabéns Pedro! 🎉 Continue assim, você está mandando bem!',
                createdAt: '2025-12-12T12:00:00Z',
            },
            {
                id: 'comment-seed-8',
                postId: 'post-22',
                authorId: 'user-lucas',
                content: 'Minha jornada foi parecida! No dia 10 tudo fez sentido pra mim. 💡',
                createdAt: '2025-12-12T14:30:00Z',
            },
        ],
    },
    likes: {
        // English posts likes
        'post-1': ['user-bob', 'user-carol'],
        'post-3': ['user-bob', 'user-carol'],
        'post-5': ['user-alice', 'user-carol'],
        'post-6': ['user-alice', 'user-bob'],
        'post-7': ['user-bob', 'user-carol'],
        'post-8': ['user-bob'],
        'post-14': ['user-alice', 'user-bob'],
        // Portuguese posts likes
        'post-16': ['user-lucas', 'user-pedro'],
        'post-17': ['user-lucas', 'user-pedro'],
        'post-18': ['user-marina', 'user-pedro'],
        'post-19': ['user-marina', 'user-lucas'],
        'post-20': ['user-marina', 'user-pedro'],
        'post-21': ['user-lucas'],
        'post-22': ['user-marina', 'user-lucas'],
    },
};

/**
 * Create and persist the posts store
 */
const store = createStore<PostsState>({ initialState });

export const postsStore = persist(store, {
    key: 'controllex-social-posts',
    version: 1,
});

// =====================================
// Selectors - Functions to derive data
// =====================================

/**
 * Get all posts sorted by date (newest first)
 */
export function getSortedPosts(state: PostsState): Post[] {
    return [...state.posts].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
}

/**
 * Get posts by specific author
 */
export function getPostsByAuthor(state: PostsState, authorId: string): Post[] {
    return state.posts.filter(p => p.authorId === authorId);
}

/**
 * Get like count for a post
 */
export function getLikeCount(state: PostsState, postId: string): number {
    return state.likes[postId]?.length ?? 0;
}

/**
 * Check if user has liked a post
 */
export function hasUserLiked(state: PostsState, postId: string, userId: string): boolean {
    return state.likes[postId]?.includes(userId) ?? false;
}

/**
 * Get comments for a post
 */
export function getPostComments(state: PostsState, postId: string): Comment[] {
    return state.comments[postId] ?? [];
}

// =====================================
// Actions - Functions that update state
// =====================================

/**
 * Create a new post
 */
export function createPost(authorId: string, content: string, topic: Post['topic'] = 'tips', language: Post['language'] = 'en'): void {
    const newPost: Post = {
        id: `post-${Date.now()}`,
        authorId,
        content,
        topic,
        language,
        createdAt: new Date().toISOString(),
    };

    postsStore.setState(state => ({
        ...state,
        posts: [newPost, ...state.posts],
    }));
}

/**
 * Toggle like on a post
 * 
 * If user already liked, removes the like.
 * If not, adds the like.
 */
export function toggleLike(postId: string, userId: string): void {
    postsStore.setState(state => {
        const currentLikes = state.likes[postId] ?? [];
        const hasLiked = currentLikes.includes(userId);

        return {
            ...state,
            likes: {
                ...state.likes,
                [postId]: hasLiked
                    ? currentLikes.filter(id => id !== userId)
                    : [...currentLikes, userId],
            },
        };
    });
}

/**
 * Add a comment to a post
 */
export function addComment(postId: string, authorId: string, content: string): void {
    const newComment: Comment = {
        id: `comment-${Date.now()}`,
        postId,
        authorId,
        content,
        createdAt: new Date().toISOString(),
    };

    postsStore.setState(state => ({
        ...state,
        comments: {
            ...state.comments,
            [postId]: [...(state.comments[postId] ?? []), newComment],
        },
    }));
}

/**
 * Delete a post (only by author)
 */
export function deletePost(postId: string, userId: string): boolean {
    const state = postsStore.getState();
    const post = state.posts.find(p => p.id === postId);

    if (!post || post.authorId !== userId) {
        return false;
    }

    postsStore.setState(state => ({
        ...state,
        posts: state.posts.filter(p => p.id !== postId),
        comments: {
            ...state.comments,
            [postId]: undefined as unknown as Comment[],
        },
        likes: {
            ...state.likes,
            [postId]: undefined as unknown as string[],
        },
    }));

    return true;
}
