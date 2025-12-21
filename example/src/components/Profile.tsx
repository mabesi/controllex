/**
 * ControlleX Social - Profile Component
 * 
 * User profile page with stats and posts.
 * Can display the logged-in user's profile or another user's profile.
 */

import { useStore } from 'controllex/react';
import {
    authStore,
    postsStore,
    getPostsByAuthor,
    connectionsStore,
    getUserConnections,
    navigationStore,
    navigateTo,
} from '../stores';
import { Post } from './Post';
import { findUserById } from '../data';

export function Profile() {
    const currentUser = useStore(authStore, (s) => s.currentUser);
    const viewingUserId = useStore(navigationStore, (s) => s.viewingUserId);

    // Determine which user profile to show
    const profileUserId = viewingUserId || currentUser?.id;
    const profileUser = viewingUserId ? findUserById(viewingUserId) : currentUser;
    const isOwnProfile = !viewingUserId || viewingUserId === currentUser?.id;

    const userPosts = useStore(postsStore, (s) =>
        profileUserId ? getPostsByAuthor(s, profileUserId) : []
    );
    const connections = useStore(connectionsStore, (s) =>
        profileUserId ? getUserConnections(s, profileUserId) : []
    );

    if (!currentUser || !profileUser) return null;

    // Calculate total likes received on user's posts
    const postsState = postsStore.getState();
    const totalLikes = userPosts.reduce((sum, post) => {
        return sum + (postsState.likes[post.id]?.length ?? 0);
    }, 0);

    return (
        <div>
            {!isOwnProfile && (
                <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => navigateTo('profile')}
                    style={{ marginBottom: '1rem' }}
                >
                    ← Back to your profile
                </button>
            )}

            <div className="profile-header card">
                <div className="profile-avatar">{profileUser.avatar}</div>
                <h1 className="profile-name">{profileUser.name}</h1>
                <div className="profile-role">{profileUser.role}</div>
                <p className="profile-bio">{profileUser.bio}</p>

                <div className="profile-stats">
                    <div className="profile-stat">
                        <div className="profile-stat-value">{userPosts.length}</div>
                        <div className="profile-stat-label">Posts</div>
                    </div>
                    <div className="profile-stat">
                        <div className="profile-stat-value">{totalLikes}</div>
                        <div className="profile-stat-label">Likes</div>
                    </div>
                    <div className="profile-stat">
                        <div className="profile-stat-value">{connections.length}</div>
                        <div className="profile-stat-label">Connections</div>
                    </div>
                </div>
            </div>

            <h2 className="section-title" style={{ marginTop: '2rem' }}>
                📝 {isOwnProfile ? 'Your Posts' : `${profileUser.name.split(' ')[0]}'s Posts`}
            </h2>

            {userPosts.length === 0 ? (
                <div className="empty-state card">
                    <div className="empty-state-icon">✍️</div>
                    <p>{isOwnProfile ? "You haven't posted anything yet." : "This user hasn't posted anything yet."}</p>
                    {isOwnProfile && (
                        <p className="text-muted text-sm">
                            Share your knowledge about state management!
                        </p>
                    )}
                </div>
            ) : (
                userPosts
                    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                    .map((post) => <Post key={post.id} post={post} />)
            )}
        </div>
    );
}

