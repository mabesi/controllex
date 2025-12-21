/**
 * ControlleX Social - Main Application
 * 
 * This is a demo application showcasing ControlleX state management.
 * It demonstrates:
 * - Store creation with createStore
 * - React integration with useStore
 * - Persistence with the persist plugin
 * - Multiple stores for different domains
 * - Actions pattern for state updates
 * 
 * All posts contain educational content about state management!
 */

import { useStore } from 'controllex/react';
import { authStore, navigationStore, navigateTo } from './stores';
import type { View } from './stores';
import { Login, Header, Feed, Profile, Connections, Messages } from './components';
import './index.css';

function App() {
  const isAuthenticated = useStore(authStore, (s) => s.isAuthenticated);
  const currentView = useStore(navigationStore, (s) => s.currentView);

  // Handle successful login
  const handleLoginSuccess = () => {
    navigateTo('feed');
  };

  // If not authenticated, show login
  if (!isAuthenticated) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  // Render current view
  const renderView = () => {
    switch (currentView) {
      case 'feed':
        return <Feed />;
      case 'profile':
        return <Profile />;
      case 'connections':
        return <Connections />;
      case 'messages':
        return <Messages />;
      default:
        return <Feed />;
    }
  };

  return (
    <div className="app">
      <Header currentView={currentView} onNavigate={(view) => navigateTo(view as View)} />
      <main className="app-main">{renderView()}</main>
    </div>
  );
}

export default App;

