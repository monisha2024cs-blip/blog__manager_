import React from 'react';
import { FileText, BookOpen, PenSquare, TrendingUp, Clock, Eye } from 'lucide-react';
import { useBlog } from '../context/BlogContext';

export default function Dashboard() {
  const { posts, setCurrentView, setSelectedPost } = useBlog();

  const published = posts.filter(p => p.status === 'published');
  const drafts = posts.filter(p => p.status === 'draft');
  const recentPosts = [...posts].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)).slice(0, 3);

  const stats = [
    { label: 'Total Posts', value: posts.length, icon: FileText, color: '#7c5cbf', bg: 'rgba(124,92,191,0.15)' },
    { label: 'Published', value: published.length, icon: BookOpen, color: '#00d4cc', bg: 'rgba(0,212,204,0.12)' },
    { label: 'Drafts', value: drafts.length, icon: PenSquare, color: '#f5a623', bg: 'rgba(245,166,35,0.12)' },
    { label: 'Avg. Read Time', value: '5 min', icon: TrendingUp, color: '#e040a8', bg: 'rgba(224,64,168,0.12)' },
  ];

  const handleView = (post) => {
    setSelectedPost(post);
    setCurrentView('view');
  };

  const handleEdit = (post) => {
    setSelectedPost(post);
    setCurrentView('edit');
  };

  return (
    <div>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Welcome back, Jane 👋</h1>
          <p style={styles.subtitle}>Here's what's happening with your blog today.</p>
        </div>
        <button style={styles.newBtn} onClick={() => setCurrentView('new')}>
          <PenSquare size={16} />
          New Post
        </button>
      </div>

      {/* Stats Grid */}
      <div style={styles.statsGrid}>
        {stats.map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} style={styles.statCard}>
            <div style={{ ...styles.statIcon, background: bg }}>
              <Icon size={20} color={color} />
            </div>
            <div>
              <div style={styles.statValue}>{value}</div>
              <div style={styles.statLabel}>{label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Two column: recent + status */}
      <div style={styles.twoCol}>
        {/* Recent Posts */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <span style={styles.cardTitle}>Recent Posts</span>
            <button style={styles.seeAll} onClick={() => setCurrentView('posts')}>See all →</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {recentPosts.map(post => (
              <div key={post.id} style={styles.recentItem}>
                <div style={styles.recentMeta}>
                  <span style={{
                    ...styles.badge,
                    background: post.status === 'published' ? 'rgba(0,212,204,0.15)' : 'rgba(245,166,35,0.15)',
                    color: post.status === 'published' ? '#00d4cc' : '#f5a623'
                  }}>{post.status}</span>
                  <span style={styles.recentCategory}>{post.category}</span>
                </div>
                <div style={styles.recentTitle}>{post.title}</div>
                <div style={styles.recentFooter}>
                  <span style={styles.recentDate}>
                    <Clock size={12} /> {post.updatedAt}
                  </span>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button style={styles.actionBtn} onClick={() => handleView(post)}>
                      <Eye size={13} /> View
                    </button>
                    <button style={{ ...styles.actionBtn, color: '#9b59d6' }} onClick={() => handleEdit(post)}>
                      Edit
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right side */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Status breakdown */}
          <div style={styles.card}>
            <div style={styles.cardTitle}>Post Breakdown</div>
            <div style={{ marginTop: 16 }}>
              <div style={styles.progressRow}>
                <span style={styles.progressLabel}>Published</span>
                <span style={{ ...styles.progressPct, color: '#00d4cc' }}>
                  {posts.length ? Math.round((published.length / posts.length) * 100) : 0}%
                </span>
              </div>
              <div style={styles.progressBar}>
                <div style={{
                  ...styles.progressFill,
                  width: `${posts.length ? (published.length / posts.length) * 100 : 0}%`,
                  background: 'linear-gradient(90deg, #00d4cc, #7c5cbf)'
                }} />
              </div>
              <div style={styles.progressRow}>
                <span style={styles.progressLabel}>Drafts</span>
                <span style={{ ...styles.progressPct, color: '#f5a623' }}>
                  {posts.length ? Math.round((drafts.length / posts.length) * 100) : 0}%
                </span>
              </div>
              <div style={styles.progressBar}>
                <div style={{
                  ...styles.progressFill,
                  width: `${posts.length ? (drafts.length / posts.length) * 100 : 0}%`,
                  background: 'linear-gradient(90deg, #f5a623, #e040a8)'
                }} />
              </div>
            </div>
          </div>

          {/* Categories */}
          <div style={styles.card}>
            <div style={styles.cardTitle}>Categories</div>
            <div style={{ marginTop: 12, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {[...new Set(posts.map(p => p.category))].map(cat => (
                <span key={cat} style={styles.catTag}>{cat}</span>
              ))}
            </div>
          </div>

          {/* Quick Action */}
          <div style={styles.quickAction} onClick={() => setCurrentView('new')}>
            <PenSquare size={24} color="#fff" />
            <div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>Start Writing</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 2 }}>Create a new blog post</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 },
  title: { fontSize: 26, fontWeight: 700, color: '#f0eeff', fontFamily: 'Playfair Display, serif' },
  subtitle: { fontSize: 14, color: '#6b6890', marginTop: 4 },
  newBtn: {
    display: 'flex', alignItems: 'center', gap: 8,
    padding: '10px 20px', borderRadius: 10,
    background: 'linear-gradient(135deg, #7c5cbf, #e040a8)',
    border: 'none', color: '#fff', fontSize: 14, fontWeight: 600,
    cursor: 'pointer', transition: 'opacity 0.2s',
  },
  statsGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
    gap: 16, marginBottom: 24
  },
  statCard: {
    background: '#201e2e', borderRadius: 12, padding: '20px',
    display: 'flex', alignItems: 'center', gap: 14,
    border: '1px solid #2e2b45'
  },
  statIcon: { width: 48, height: 48, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' },
  statValue: { fontSize: 24, fontWeight: 700, color: '#f0eeff' },
  statLabel: { fontSize: 12, color: '#6b6890', marginTop: 2 },
  twoCol: { display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 20 },
  card: {
    background: '#201e2e', borderRadius: 14, padding: '20px',
    border: '1px solid #2e2b45'
  },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  cardTitle: { fontSize: 15, fontWeight: 600, color: '#f0eeff' },
  seeAll: { background: 'none', border: 'none', color: '#7c5cbf', fontSize: 13, cursor: 'pointer', fontWeight: 500 },
  recentItem: {
    padding: '12px 14px', borderRadius: 10,
    background: '#2a2840', border: '1px solid #2e2b45'
  },
  recentMeta: { display: 'flex', gap: 8, marginBottom: 6 },
  badge: { padding: '2px 8px', borderRadius: 20, fontSize: 11, fontWeight: 600 },
  recentCategory: { fontSize: 11, color: '#6b6890', padding: '2px 0' },
  recentTitle: { fontSize: 13, fontWeight: 600, color: '#f0eeff', marginBottom: 8, lineHeight: 1.4 },
  recentFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  recentDate: { display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: '#6b6890' },
  actionBtn: {
    display: 'flex', alignItems: 'center', gap: 4,
    background: 'none', border: '1px solid #2e2b45',
    borderRadius: 6, padding: '4px 10px', fontSize: 12,
    color: '#a09cc0', cursor: 'pointer'
  },
  progressRow: { display: 'flex', justifyContent: 'space-between', marginBottom: 6, marginTop: 8 },
  progressLabel: { fontSize: 13, color: '#a09cc0' },
  progressPct: { fontSize: 13, fontWeight: 600 },
  progressBar: { height: 6, background: '#2e2b45', borderRadius: 3, marginBottom: 4 },
  progressFill: { height: '100%', borderRadius: 3, transition: 'width 0.5s ease' },
  catTag: {
    padding: '5px 12px', borderRadius: 20,
    background: 'rgba(124,92,191,0.15)', color: '#9b59d6',
    fontSize: 12, fontWeight: 500, border: '1px solid rgba(124,92,191,0.25)'
  },
  quickAction: {
    display: 'flex', alignItems: 'center', gap: 14,
    padding: '18px 20px', borderRadius: 14, cursor: 'pointer',
    background: 'linear-gradient(135deg, #7c5cbf, #e040a8)',
    border: 'none', color: '#fff'
  }
};
