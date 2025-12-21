/**
 * ControlleX Social - Feed Component
 * 
 * Main feed page with posts and create post form.
 */

import React, { useState } from 'react';
import { useStore } from 'controllex/react';
import { authStore, postsStore, getSortedPosts, createPost } from '../stores';
import type { Post as PostType, Language } from '../types';
import { Post } from './Post';

type TopicFilter = 'all' | PostType['topic'];
type LanguageFilter = 'all' | Language;

export function Feed() {
    const currentUser = useStore(authStore, (s) => s.currentUser);
    const posts = useStore(postsStore, getSortedPosts);
    const [newPostContent, setNewPostContent] = useState('');
    const [selectedTopic, setSelectedTopic] = useState<PostType['topic']>('tips');
    const [filterTopic, setFilterTopic] = useState<TopicFilter>('all');
    const [filterLanguage, setFilterLanguage] = useState<LanguageFilter>('all');

    if (!currentUser) return null;

    const handleCreatePost = (e: React.FormEvent) => {
        e.preventDefault();
        if (newPostContent.trim()) {
            createPost(currentUser.id, newPostContent.trim(), selectedTopic, currentUser.language);
            setNewPostContent('');
        }
    };

    const filteredPosts = posts
        .filter((p) => filterTopic === 'all' || p.topic === filterTopic)
        .filter((p) => filterLanguage === 'all' || p.language === filterLanguage);

    const placeholderText = currentUser.language === 'pt'
        ? `O que você está pensando, ${currentUser.name.split(' ')[0]}? Compartilhe seu conhecimento!`
        : `What's on your mind, ${currentUser.name.split(' ')[0]}? Share your knowledge about state management!`;

    return (
        <div>
            {/* Create Post Form */}
            <div className="create-post card">
                <form onSubmit={handleCreatePost}>
                    <textarea
                        className="create-post-input"
                        placeholder={placeholderText}
                        value={newPostContent}
                        onChange={(e) => setNewPostContent(e.target.value)}
                    />
                    <div className="create-post-actions">
                        <select
                            className="topic-select"
                            value={selectedTopic}
                            onChange={(e) => setSelectedTopic(e.target.value as PostType['topic'])}
                        >
                            <option value="basics">📚 Basics</option>
                            <option value="controllex">⚡ ControlleX</option>
                            <option value="react">⚛️ React</option>
                            <option value="persistence">💾 Persistence</option>
                            <option value="patterns">🏗️ Patterns</option>
                            <option value="tips">💡 Tips</option>
                        </select>
                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={!newPostContent.trim()}
                        >
                            {currentUser.language === 'pt' ? 'Publicar' : 'Post'}
                        </button>
                    </div>
                </form>
            </div>

            {/* Language Filter Flags */}
            <div className="language-filter">
                <button
                    className={`language-btn ${filterLanguage === 'all' ? 'active' : ''}`}
                    onClick={() => setFilterLanguage('all')}
                    title="All languages"
                >
                    🌐 All
                </button>
                <button
                    className={`language-btn ${filterLanguage === 'en' ? 'active' : ''}`}
                    onClick={() => setFilterLanguage('en')}
                    title="English posts"
                >
                    🇺🇸 EN
                </button>
                <button
                    className={`language-btn ${filterLanguage === 'pt' ? 'active' : ''}`}
                    onClick={() => setFilterLanguage('pt')}
                    title="Portuguese posts"
                >
                    🇧🇷 PT
                </button>
            </div>

            {/* Topic Filter Tabs */}
            <div className="tabs">
                <button
                    className={`tab ${filterTopic === 'all' ? 'active' : ''}`}
                    onClick={() => setFilterTopic('all')}
                >
                    All
                </button>
                <button
                    className={`tab ${filterTopic === 'basics' ? 'active' : ''}`}
                    onClick={() => setFilterTopic('basics')}
                >
                    📚 Basics
                </button>
                <button
                    className={`tab ${filterTopic === 'controllex' ? 'active' : ''}`}
                    onClick={() => setFilterTopic('controllex')}
                >
                    ⚡ ControlleX
                </button>
                <button
                    className={`tab ${filterTopic === 'react' ? 'active' : ''}`}
                    onClick={() => setFilterTopic('react')}
                >
                    ⚛️ React
                </button>
                <button
                    className={`tab ${filterTopic === 'persistence' ? 'active' : ''}`}
                    onClick={() => setFilterTopic('persistence')}
                >
                    💾 Persist
                </button>
                <button
                    className={`tab ${filterTopic === 'patterns' ? 'active' : ''}`}
                    onClick={() => setFilterTopic('patterns')}
                >
                    🏗️ Patterns
                </button>
                <button
                    className={`tab ${filterTopic === 'tips' ? 'active' : ''}`}
                    onClick={() => setFilterTopic('tips')}
                >
                    💡 Tips
                </button>
            </div>

            {/* Posts List */}
            {filteredPosts.length === 0 ? (
                <div className="empty-state card">
                    <div className="empty-state-icon">📭</div>
                    <p>{currentUser.language === 'pt' ? 'Nenhum post ainda nesta categoria.' : 'No posts yet in this category.'}</p>
                    <p className="text-muted text-sm">
                        {currentUser.language === 'pt' ? 'Seja o primeiro a compartilhar algo!' : 'Be the first to share something!'}
                    </p>
                </div>
            ) : (
                filteredPosts.map((post) => <Post key={post.id} post={post} />)
            )}
        </div>
    );
}

