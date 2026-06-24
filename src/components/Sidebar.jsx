import React from 'react';
import { LayoutDashboard, FileText, PenSquare, BookOpen, Sparkles } from 'lucide-react';
import { useBlog } from '../context/BlogContext';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'posts', label: 'All Posts', icon: FileText },
  { id: 'new', label: 'New Post', icon: PenSquare },
];

export default function Sidebar() {
  const { currentView, setCurrentView, setSelectedPost, posts } = useBlog();

  const drafts = posts.filter(p => p.status === 'draft').length;
  const published = posts.filter(p => p.status === 'published').length;

  const handleNav = (id) => {
    setCurrentView(id);
    if (id !== 'edit' && id !== 'view') setSelectedPost(null);
  };

  return (
    <aside style={styles.sidebar}>
      {/* Logo */}
      <div style={styles.logo}>
        <div style={styles.logoIcon}><BookOpen size={20} color="#fff" /></div>
        <div>
          <div style={styles.logoText}>BlogCraft</div>
          <div style={styles.logoSub}>Content Manager</div>
        </div>
      </div>

      {/* Nav */}
      <nav style={styles.nav}>
        <div style={styles.navLabel}>NAVIGATION</div>
        {navItems.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => handleNav(id)}
            style={{
              ...styles.navItem,
              ...(currentView === id ? styles.navItemActive : {})
            }}
          >
            <Icon size={18} />
            <span>{label}</span>
            {currentView === id && <div style={styles.activeIndicator} />}
          </button>
        ))}
      </nav>

      {/* Stats */}
      <div style={styles.statsBox}>
        <div style={styles.statsTitle}>
          <Sparkles size={14} color="#9b59d6" />
          <span>Quick Stats</span>
        </div>
        <div style={styles.statRow}>
          <span style={styles.statLabel}>Total Posts</span>
          <span style={styles.statValue}>{posts.length}</span>
        </div>
        <div style={styles.statRow}>
          <span style={styles.statLabel}>Published</span>
          <span style={{ ...styles.statValue, color: '#00d4cc' }}>{published}</span>
        </div>
        <div style={styles.statRow}>
          <span style={styles.statLabel}>Drafts</span>
          <span style={{ ...styles.statValue, color: '#f5a623' }}>{drafts}</span>
        </div>
      </div>

      {/* User */}
      <div style={styles.userBox}>
        <div style={styles.avatar}>JD</div>
        <div>
          <div style={styles.userName}>Jane Doe</div>
          <div style={styles.userRole}>Freelance Writer</div>
        </div>
      </div>
    </aside>
  );
}

const styles = {
  sidebar: {
    position: 'fixed', top: 0, left: 0, bottom: 0, width: 260,
    background: '#1a1828',
    borderRight: '1px solid #2e2b45',
    display: 'flex', flexDirection: 'column',
    padding: '24px 16px',
    zIndex: 100,
    gap: 8
  },
  logo: {
    display: 'flex', alignItems: 'center', gap: 12,
    padding: '0 8px 24px',
    borderBottom: '1px solid #2e2b45',
    marginBottom: 8
  },
  logoIcon: {
    width: 40, height: 40, borderRadius: 10,
    background: 'linear-gradient(135deg, #7c5cbf, #e040a8)',
    display: 'flex', alignItems: 'center', justifyContent: 'center'
  },
  logoText: { fontSize: 18, fontWeight: 700, color: '#f0eeff', letterSpacing: '-0.3px' },
  logoSub: { fontSize: 11, color: '#6b6890', marginTop: 1 },
  nav: { display: 'flex', flexDirection: 'column', gap: 4, flex: 1 },
  navLabel: {
    fontSize: 10, fontWeight: 600, color: '#6b6890',
    letterSpacing: 1, padding: '8px 12px 4px'
  },
  navItem: {
    display: 'flex', alignItems: 'center', gap: 10,
    padding: '10px 12px', borderRadius: 10,
    border: 'none', background: 'transparent',
    color: '#a09cc0', fontSize: 14, fontWeight: 500,
    cursor: 'pointer', transition: 'all 0.2s',
    position: 'relative', textAlign: 'left',
  },
  navItemActive: {
    background: 'linear-gradient(135deg, rgba(124,92,191,0.25), rgba(224,64,168,0.1))',
    color: '#f0eeff',
    border: '1px solid rgba(124,92,191,0.3)'
  },
  activeIndicator: {
    position: 'absolute', right: 10,
    width: 6, height: 6, borderRadius: '50%',
    background: 'linear-gradient(135deg, #7c5cbf, #e040a8)'
  },
  statsBox: {
    background: '#201e2e', borderRadius: 12,
    padding: '14px 16px', margin: '8px 0',
    border: '1px solid #2e2b45'
  },
  statsTitle: {
    display: 'flex', alignItems: 'center', gap: 6,
    fontSize: 11, fontWeight: 600, color: '#a09cc0',
    letterSpacing: 0.5, marginBottom: 10
  },
  statRow: {
    display: 'flex', justifyContent: 'space-between',
    alignItems: 'center', padding: '4px 0'
  },
  statLabel: { fontSize: 12, color: '#6b6890' },
  statValue: { fontSize: 13, fontWeight: 600, color: '#f0eeff' },
  userBox: {
    display: 'flex', alignItems: 'center', gap: 10,
    padding: '12px', borderRadius: 10,
    background: '#201e2e', border: '1px solid #2e2b45',
    marginTop: 'auto'
  },
  avatar: {
    width: 36, height: 36, borderRadius: '50%',
    background: 'linear-gradient(135deg, #7c5cbf, #e040a8)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 13, fontWeight: 700, color: '#fff', flexShrink: 0
  },
  userName: { fontSize: 13, fontWeight: 600, color: '#f0eeff' },
  userRole: { fontSize: 11, color: '#6b6890' }
};
