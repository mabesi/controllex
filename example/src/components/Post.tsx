/**
 * ControlleX Social - Post Component
 * 
 * Displays a single post with like/comment functionality.
 */

import React, { useState } from 'react';
import { useStore } from 'controllex/react';
import {
    authStore,
    postsStore,
    getLikeCount,
    hasUserLiked,
    getPostComments,
    toggleLike,
    addComment,
    viewUserProfile,
} from '../stores';
import type { Post as PostType, Comment as CommentType } from '../types';
import { findUserById } from '../data';

interface PostProps {
    post: PostType;
}

function formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
}

function formatContent(content: string): React.ReactNode {
    // Simple markdown-like formatting
    const parts = content.split(/(```[\s\S]*?```|`[^`]+`|\*\*[^*]+\*\*)/g);

    return parts.map((part, i) => {
        if (part.startsWith('```') && part.endsWith('```')) {
            const code = part.slice(3, -3).replace(/^[a-z]+\n/, '');
            return <pre key={i}><code>{code}</code></pre>;
        }
        if (part.startsWith('`') && part.endsWith('`')) {
            return <code key={i}>{part.slice(1, -1)}</code>;
        }
        if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={i}>{part.slice(2, -2)}</strong>;
        }
        return part;
    });
}

const topicLabels: Record<string, string> = {
    basics: '📚 Basics',
    controllex: '⚡ ControlleX',
    react: '⚛️ React',
    persistence: '💾 Persistence',
    patterns: '🏗️ Patterns',
    tips: '💡 Tips',
};

export function Post({ post }: PostProps) {
    const currentUser = useStore(authStore, (s) => s.currentUser);
    const likeCount = useStore(postsStore, (s) => getLikeCount(s, post.id));
    const isLiked = useStore(postsStore, (s) =>
        currentUser ? hasUserLiked(s, post.id, currentUser.id) : false
    );
    const comments = useStore(postsStore, (s) => getPostComments(s, post.id));

    const [showComments, setShowComments] = useState(false);
    const [commentText, setCommentText] = useState('');

    const author = findUserById(post.authorId);

    if (!author || !currentUser) return null;

    const handleLike = () => {
        toggleLike(post.id, currentUser.id);
    };

    const handleComment = (e: React.FormEvent) => {
        e.preventDefault();
        if (commentText.trim()) {
            addComment(post.id, currentUser.id, commentText.trim());
            setCommentText('');
        }
    };

    const handleViewProfile = () => {
        viewUserProfile(post.authorId);
    };

    return (
        <article className="post card fade-in">
            <div className="post-header">
                <span
                    className="post-avatar clickable"
                    onClick={handleViewProfile}
                    title={`View ${author.name}'s profile`}
                >
                    {author.avatar}
                </span>
                <div className="post-meta">
                    <div>
                        <span
                            className="post-author clickable"
                            onClick={handleViewProfile}
                            title={`View ${author.name}'s profile`}
                        >
                            {author.name}
                        </span>
                        <span className="post-author-role">• {author.role}</span>
                        <span className="post-topic">{topicLabels[post.topic]}</span>
                    </div>
                    <div className="post-time">{formatDate(post.createdAt)}</div>
                </div>
            </div>

            <div className="post-content">{formatContent(post.content)}</div>

            <div className="post-actions">
                <button
                    className={`post-action-btn ${isLiked ? 'liked' : ''}`}
                    onClick={handleLike}
                >
                    {isLiked ? '❤️' : '🤍'} {likeCount > 0 && likeCount}
                </button>
                <button
                    className="post-action-btn"
                    onClick={() => setShowComments(!showComments)}
                >
                    💬 {comments.length > 0 && comments.length}
                </button>
            </div>

            {showComments && (
                <div className="comments-section">
                    {comments.map((comment) => (
                        <CommentItem key={comment.id} comment={comment} />
                    ))}

                    <form className="comment-form" onSubmit={handleComment}>
                        <input
                            type="text"
                            className="comment-input"
                            placeholder="Write a comment..."
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                        />
                        <button
                            type="submit"
                            className="btn btn-primary btn-sm"
                            disabled={!commentText.trim()}
                        >
                            Post
                        </button>
                    </form>
                </div>
            )}
        </article>
    );
}

function CommentItem({ comment }: { comment: CommentType }) {
    const author = findUserById(comment.authorId);
    if (!author) return null;

    return (
        <div className="comment">
            <span className="comment-avatar">{author.avatar}</span>
            <div className="comment-content">
                <span className="comment-author">{author.name}</span>
                <p className="comment-text">{comment.content}</p>
            </div>
        </div>
    );
}
