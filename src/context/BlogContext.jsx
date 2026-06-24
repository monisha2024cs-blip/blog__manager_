import React, { createContext, useContext, useState } from 'react';

const BlogContext = createContext();

const initialPosts = [
  {
    id: 1,
    title: "Getting Started with React Hooks",
    content: "React Hooks revolutionized the way we write React components. With useState, useEffect, and custom hooks, functional components can now handle everything class components could and more.\n\nHooks allow you to reuse stateful logic without changing your component hierarchy. You can extract component logic into reusable functions.\n\nThe most commonly used hooks are useState for local state management and useEffect for side effects like data fetching.",
    status: "published",
    category: "Technology",
    tags: ["React", "JavaScript", "Web Dev"],
    createdAt: "2024-12-01",
    updatedAt: "2024-12-05",
    readTime: "5 min read",
    excerpt: "React Hooks revolutionized the way we write React components."
  },
  {
    id: 2,
    title: "The Art of Minimalist Writing",
    content: "Minimalist writing is about stripping away the unnecessary and leaving only what matters. Every word must earn its place on the page.\n\nThis style of writing forces clarity of thought. When you can't hide behind verbose language, your ideas must stand on their own merit.\n\nThe best minimalist writers understand that brevity is not about removing meaning — it's about distilling it.",
    status: "draft",
    category: "Writing",
    tags: ["Writing", "Creativity", "Tips"],
    createdAt: "2024-12-10",
    updatedAt: "2024-12-12",
    readTime: "3 min read",
    excerpt: "Minimalist writing is about stripping away the unnecessary and leaving only what matters."
  },
  {
    id: 3,
    title: "Building Your Personal Brand Online",
    content: "Your personal brand is what people say about you when you're not in the room. In the digital age, it's also what they find when they search your name.\n\nConsistency is key. Your profile picture, bio, tone of voice, and content themes should all tell the same story.\n\nAuthenticity beats perfection every time. Share your journey, including the setbacks, not just the highlights.",
    status: "published",
    category: "Marketing",
    tags: ["Branding", "Social Media", "Career"],
    createdAt: "2024-11-20",
    updatedAt: "2024-11-25",
    readTime: "7 min read",
    excerpt: "Your personal brand is what people say about you when you're not in the room."
  },
  {
    id: 4,
    title: "Deep Work: Reclaiming Focus",
    content: "Cal Newport's concept of 'deep work' describes the ability to focus without distraction on a cognitively demanding task. It's a skill that's becoming increasingly rare and increasingly valuable.\n\nThe constant pull of notifications, emails, and social media has fragmented our attention spans. True deep work requires scheduled, distraction-free blocks of time.\n\nStart small — try 90-minute focused sessions with phone off and notifications silenced.",
    status: "draft",
    category: "Productivity",
    tags: ["Focus", "Productivity", "Mindset"],
    createdAt: "2024-12-15",
    updatedAt: "2024-12-15",
    readTime: "6 min read",
    excerpt: "Deep work describes the ability to focus without distraction on cognitively demanding tasks."
  }
];

export function BlogProvider({ children }) {
  const [posts, setPosts] = useState(initialPosts);
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedPost, setSelectedPost] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const addPost = (post) => {
    const newPost = {
      ...post,
      id: Date.now(),
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      readTime: `${Math.ceil(post.content.split(' ').length / 200)} min read`,
      excerpt: post.content.slice(0, 120) + '...'
    };
    setPosts(prev => [newPost, ...prev]);
    return newPost;
  };

  const updatePost = (id, updates) => {
    setPosts(prev => prev.map(p =>
      p.id === id
        ? {
            ...p, ...updates,
            updatedAt: new Date().toISOString().split('T')[0],
            readTime: `${Math.ceil((updates.content || p.content).split(' ').length / 200)} min read`,
            excerpt: (updates.content || p.content).slice(0, 120) + '...'
          }
        : p
    ));
  };

  const deletePost = (id) => {
    setPosts(prev => prev.filter(p => p.id !== id));
    if (currentView === 'view' || currentView === 'edit') {
      setCurrentView('posts');
    }
  };

  const filteredPosts = posts.filter(post => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesStatus = filterStatus === 'all' || post.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <BlogContext.Provider value={{
      posts, filteredPosts, addPost, updatePost, deletePost,
      currentView, setCurrentView,
      selectedPost, setSelectedPost,
      searchQuery, setSearchQuery,
      filterStatus, setFilterStatus
    }}>
      {children}
    </BlogContext.Provider>
  );
}

export const useBlog = () => useContext(BlogContext);
