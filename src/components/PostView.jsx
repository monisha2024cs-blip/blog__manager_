import React from 'react';
import { ArrowLeft, Pencil, Trash2, Clock, Tag, Calendar } from 'lucide-react';
import { useBlog } from '../context/BlogContext';

export default function PostView() {
  const { selectedPost, deletePost, setCurrentView, setSelectedPost } = useBlog();

  if (!selectedPost) return null;

  const handleEdit = () => setCurrentView('edit');
  const handleDelete = () => {
    deletePost(selectedPost.id);
    setCurrentView('posts');
  };

  const paragraphs = selectedPost.content.split('\n\n').filter(Boolean);

  return (
    <div style={styles.container}>
      {/* Top bar */}
      <div style={styles.topBar}>
        <button style={styles.backBtn} onClick={() => setCurrentView('posts')}>
          <ArrowLeft size={16} /> Back to Posts
        </button>
        <div style={styles.topActions}>
          <button style={styles.editBtn} onClick={handleEdit}>
            <Pencil size={15} /> Edit
          </button>
          <button style={styles.deleteBtn} onClick={handleDelete}>
            <Trash2 size={15} /> Delete
          </button>
        </div>
      </div>

      {/* Article */}
      <article style={styles.article}>
        {/* Hero header */}
        <div style={styles.heroHeader}>
          <div style={styles.heroBadges}>
            <span style={{
              ...styles.statusBadge,
              background: selectedPost.status === 'published' ? 'rgba(0,212,204,0.15)' : 'rgba(245,166,35,0.15)',
              color: selectedPost.status === 'published' ? '#00d4cc' : '#f5a623',
              border: `1px solid ${selectedPost.status === 'published' ? 'rgba(0,212,204,0.3)' : 'rgba(245,166,35,0.3)'}`
            }}>
              {selectedPost.status === 'published' ? '● Published' : '○ Draft'}
            </span>
            <span style={styles.categoryBadge}>{selectedPost.category}</span>
          </div>

          <h1 style={styles.title}>{selectedPost.title}</h1>

          <div style={styles.metaRow}>
            <span style={styles.metaItem}>
              <Calendar size={13} /> {selectedPost.createdAt}
            </span>
            <span style={styles.metaDot}>·</span>
            <span style={styles.metaItem}>
              <Clock size={13} /> {selectedPost.readTime}
            </span>
            <span style={styles.metaDot}>·</span>
            <span style={styles.metaItem}>Updated {selectedPost.updatedAt}</span>
          </div>

          {/* Tags */}
          <div style={styles.tagRow}>
            <Tag size={13} color="#6b6890" />
            {selectedPost.tags.map(t => (
              <span key={t} style={styles.tag}>{t}</span>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div style={styles.divider} />

        {/* Content */}
        <div style={styles.content}>
          {paragraphs.map((para, i) => (
            <p key={i} style={i === 0 ? styles.leadParagraph : styles.paragraph}>{para}</p>
          ))}
        </div>

        {/* Bottom author card */}
        <div style={styles.authorCard}>
          <div style={styles.authorAvatar}>JD</div>
          <div>
            <div style={styles.authorName}>Jane Doe</div>
            <div style={styles.authorBio}>Freelance writer & content strategist.</div>
          </div>
        </div>
      </article>
    </div>
  );
}

const styles = {
  container: { maxWidth: 760, margin: '0 auto' },
  topBar: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28
  },
  backBtn: {
    display: 'flex', alignItems: 'center', gap: 6,
    padding: '8px 14px', borderRadius: 8,
    border: '1px solid #2e2b45', background: 'transparent',
    color: '#a09cc0', fontSize: 13, cursor: 'pointer'
  },
  topActions: { display: 'flex', gap: 8 },
  editBtn: {
    display: 'flex', alignItems: 'center', gap: 6,
    padding: '8px 16px', borderRadius: 8,
    border: '1px solid #7c5cbf', background: 'transparent',
    color: '#9b59d6', fontSize: 13, fontWeight: 600, cursor: 'pointer'
  },
  deleteBtn: {
    display: 'flex', alignItems: 'center', gap: 6,
    padding: '8px 16px', borderRadius: 8,
    border: '1px solid rgba(255,77,109,0.3)', background: 'rgba(255,77,109,0.1)',
    color: '#ff4d6d', fontSize: 13, fontWeight: 600, cursor: 'pointer'
  },
  article: {
    background: '#201e2e', borderRadius: 16, padding: '36px 40px',
    border: '1px solid #2e2b45'
  },
  heroHeader: { marginBottom: 28 },
  heroBadges: { display: 'flex', gap: 8, marginBottom: 16 },
  statusBadge: { padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600 },
  categoryBadge: {
    padding: '4px 12px', borderRadius: 20, fontSize: 12,
    background: 'rgba(124,92,191,0.15)', color: '#9b59d6',
    border: '1px solid rgba(124,92,191,0.25)'
  },
  title: {
    fontSize: 32, fontWeight: 800, color: '#f0eeff',
    lineHeight: 1.3, marginBottom: 16,
    fontFamily: 'Playfair Display, serif'
  },
  metaRow: { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  metaItem: {
    display: 'flex', alignItems: 'center', gap: 5,
    fontSize: 13, color: '#6b6890'
  },
  metaDot: { color: '#2e2b45', fontSize: 16 },
  tagRow: {
    display: 'flex', alignItems: 'center', gap: 6,
    flexWrap: 'wrap', marginTop: 14
  },
  tag: {
    padding: '3px 10px', borderRadius: 20, fontSize: 12,
    background: 'rgba(124,92,191,0.12)', color: '#9b59d6'
  },
  divider: { height: 1, background: '#2e2b45', margin: '24px 0' },
  content: { marginBottom: 40 },
  leadParagraph: {
    fontSize: 18, lineHeight: 1.8, color: '#d0cce8',
    marginBottom: 20, fontWeight: 400
  },
  paragraph: {
    fontSize: 16, lineHeight: 1.8, color: '#a09cc0',
    marginBottom: 18
  },
  authorCard: {
    display: 'flex', alignItems: 'center', gap: 14,
    padding: '18px 20px', borderRadius: 12,
    background: '#2a2840', border: '1px solid #2e2b45'
  },
  authorAvatar: {
    width: 44, height: 44, borderRadius: '50%',
    background: 'linear-gradient(135deg, #7c5cbf, #e040a8)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 14, fontWeight: 700, color: '#fff', flexShrink: 0
  },
  authorName: { fontSize: 14, fontWeight: 600, color: '#f0eeff' },
  authorBio: { fontSize: 12, color: '#6b6890', marginTop: 2 }
};
