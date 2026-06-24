import React from 'react';
import { BlogProvider, useBlog } from './context/BlogContext';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import PostList from './components/PostList';
import PostEditor from './components/PostEditor';
import PostView from './components/PostView';
import './index.css';

function AppContent() {
  const { currentView } = useBlog();

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard />;
      case 'posts':     return <PostList />;
      case 'new':       return <PostEditor />;
      case 'edit':      return <PostEditor />;
      case 'view':      return <PostView />;
      default:          return <Dashboard />;
    }
  };

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        {renderView()}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BlogProvider>
      <AppContent />
    </BlogProvider>
  );
}
