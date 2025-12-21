/**
 * ControlleX Social - Stores Index
 * 
 * Central export point for all stores.
 */

// Auth
export { authStore, login, logout, switchUser } from './authStore';
export type { AuthState } from './authStore';

// Posts
export {
    postsStore,
    getSortedPosts,
    getPostsByAuthor,
    getLikeCount,
    hasUserLiked,
    getPostComments,
    createPost,
    toggleLike,
    addComment,
    deletePost,
} from './postsStore';
export type { PostsState } from './postsStore';

// Connections
export {
    connectionsStore,
    areConnected,
    getUserConnections,
    getPendingRequests,
    getSentRequests,
    hasPendingRequest,
    sendConnectionRequest,
    acceptConnectionRequest,
    rejectConnectionRequest,
    removeConnection,
} from './connectionsStore';
export type { ConnectionsState } from './connectionsStore';

// Messages
export {
    messagesStore,
    getConversationKey,
    getConversation,
    getUserConversations,
    getUnreadCount,
    getOtherParticipant,
    getLastMessage,
    sendMessage,
    markConversationAsRead,
    getTotalUnread,
} from './messagesStore';
export type { MessagesState } from './messagesStore';

// Theme
export {
    themeStore,
    toggleTheme,
    setTheme,
} from './themeStore';
export type { ThemeState, Theme } from './themeStore';

// Navigation
export {
    navigationStore,
    navigateTo,
    viewUserProfile,
} from './navigationStore';
export type { NavigationState, View } from './navigationStore';
