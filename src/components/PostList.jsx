import React, { useState } from 'react';
import { Search, Eye, Pencil, Trash2, Plus, Filter, Tag } from 'lucide-react';
import { useBlog } from '../context/BlogContext';

export default function PostList() {
  const {
    filteredPosts, deletePost,
    setCurrentView, setSelectedPost,
    searchQuery, setSearchQuery,
    filterStatus, setFilterStatus
  } = useBlog();

  const [confirmDelete, setConfirmDelete] = useState(null);

  const handleView = (post) => { setSelectedPost(post); setCurrentView('view'); };
  const handleEdit = (post) => { setSelectedPost(post); setCurrentView('edit'); };
  const handleDelete = (id) => {
    deletePost(id);
    setConfirmDelete(null);
  };

  return (
    <div>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>All Posts</h1>
          <p style={styles.sub}>{filteredPosts.length} post{filteredPosts.length !== 1 ? 's' : ''} found</p>
        </div>
        <button style={styles.newBtn} onClick={() => setCurrentView('new')}>
          <Plus size={16} /> New Post
        </button>
      </div>

      {/* Filters */}
      <div style={styles.filterBar}>
        <div style={styles.searchWrap}>
          <Search size={16} color="#6b6890" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
          <input
            style={styles.searchInput}
            placeholder="Search posts, categories, tags..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>
        <div style={styles.filterBtns}>
          <Filter size={15} color="#6b6890" />
          {['all', 'published', 'draft'].map(s => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              style={{
                ...styles.filterBtn,
                ...(filterStatus === s ? styles.filterBtnActive : {})
              }}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Posts Grid */}
      {filteredPosts.length === 0 ? (
        <div style={styles.empty}>
          <div style={styles.emptyIcon}>📝</div>
          <div style={styles.emptyTitle}>No posts found</div>
          <div style={styles.emptySub}>Try adjusting your search or filter, or create a new post.</div>
          <button style={styles.newBtn} onClick={() => setCurrentView('new')}>
            <Plus size={15} /> Create Post
          </button>
        </div>
      ) : (
        <div style={styles.grid}>
          {filteredPosts.map(post => (
            <div key={post.id} style={styles.card}>
              {/* Top meta */}
              <div style={styles.cardTop}>
                <span style={{
                  ...styles.statusBadge,
                  background: post.status === 'published' ? 'rgba(0,212,204,0.15)' : 'rgba(245,166,35,0.15)',
                  color: post.status === 'published' ? '#00d4cc' : '#f5a623',
                  border: `1px solid ${post.status === 'published' ? 'rgba(0,212,204,0.3)' : 'rgba(245,166,35,0.3)'}`
                }}>
                  {post.status === 'published' ? '● Published' : '○ Draft'}
                </span>
                <span style={styles.category}>{post.category}</span>
              </div>

              {/* Title */}
              <h3 style={styles.cardTitle} onClick={() => handleView(post)}>
                {post.title}
              </h3>

              {/* Excerpt */}
              <p style={styles.excerpt}>{post.excerpt}</p>

              {/* Tags */}
              <div style={styles.tags}>
                <Tag size={12} color="#6b6890" />
                {post.tags.map(t => (
                  <span key={t} style={styles.tag}>{t}</span>
                ))}
              </div>

              {/* Footer */}
              <div style={styles.cardFooter}>
                <div style={styles.cardMeta}>
                  <span>{post.updatedAt}</span>
                  <span>·</span>
                  <span>{post.readTime}</span>
                </div>
                <div style={styles.actions}>
                  <button style={styles.iconBtn} title="View" onClick={() => handleView(post)}>
                    <Eye size={15} />
                  </button>
                  <button style={{ ...styles.iconBtn, color: '#9b59d6' }} title="Edit" onClick={() => handleEdit(post)}>
                    <Pencil size={15} />
                  </button>
                  <button
                    style={{ ...styles.iconBtn, color: '#ff4d6d' }}
                    title="Delete"
                    onClick={() => setConfirmDelete(post.id)}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Confirm Delete Modal */}
      {confirmDelete && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <div style={styles.modalIcon}>🗑️</div>
            <h3 style={styles.modalTitle}>Delete Post?</h3>
            <p style={styles.modalText}>This action cannot be undone.</p>
            <div style={styles.modalBtns}>
              <button style={styles.cancelBtn} onClick={() => setConfirmDelete(null)}>Cancel</button>
              <button style={styles.deleteBtn} onClick={() => handleDelete(confirmDelete)}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 },
  title: { fontSize: 26, fontWeight: 700, color: '#f0eeff', fontFamily: 'Playfair Display, serif' },
  sub: { fontSize: 13, color: '#6b6890', marginTop: 4 },
  newBtn: {
    display: 'flex', alignItems: 'center', gap: 8,
    padding: '10px 20px', borderRadius: 10,
    background: 'linear-gradient(135deg, #7c5cbf, #e040a8)',
    border: 'none', color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer'
  },
  filterBar: { display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' },
  searchWrap: { position: 'relative', flex: 1, minWidth: 220 },
  searchInput: {
    width: '100%', padding: '10px 12px 10px 38px',
    background: '#201e2e', border: '1px solid #2e2b45',
    borderRadius: 10, color: '#f0eeff', fontSize: 14, outline: 'none'
  },
  filterBtns: { display: 'flex', alignItems: 'center', gap: 6 },
  filterBtn: {
    padding: '8px 16px', borderRadius: 8, border: '1px solid #2e2b45',
    background: 'transparent', color: '#a09cc0', fontSize: 13, cursor: 'pointer'
  },
  filterBtnActive: {
    background: 'rgba(124,92,191,0.2)', color: '#f0eeff', border: '1px solid #7c5cbf'
  },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 },
  card: {
    background: '#201e2e', borderRadius: 14, padding: '20px',
    border: '1px solid #2e2b45', display: 'flex', flexDirection: 'column', gap: 10,
    transition: 'border-color 0.2s, transform 0.2s',
  },
  cardTop: { display: 'flex', gap: 8, alignItems: 'center' },
  statusBadge: { padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600 },
  category: { fontSize: 11, color: '#6b6890', marginLeft: 'auto' },
  cardTitle: {
    fontSize: 16, fontWeight: 700, color: '#f0eeff',
    lineHeight: 1.4, cursor: 'pointer',
    display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden'
  },
  excerpt: {
    fontSize: 13, color: '#a09cc0', lineHeight: 1.6,
    display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden'
  },
  tags: { display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' },
  tag: {
    padding: '2px 8px', borderRadius: 20, fontSize: 11,
    background: 'rgba(124,92,191,0.12)', color: '#9b59d6'
  },
  cardFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
  cardMeta: { display: 'flex', gap: 6, fontSize: 11, color: '#6b6890' },
  actions: { display: 'flex', gap: 4 },
  iconBtn: {
    width: 30, height: 30, borderRadius: 8, border: '1px solid #2e2b45',
    background: 'transparent', color: '#a09cc0', display: 'flex', alignItems: 'center',
    justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s'
  },
  empty: {
    textAlign: 'center', padding: '60px 20px',
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12
  },
  emptyIcon: { fontSize: 48 },
  emptyTitle: { fontSize: 18, fontWeight: 600, color: '#f0eeff' },
  emptySub: { fontSize: 13, color: '#6b6890', maxWidth: 300 },
  overlay: {
    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200
  },
  modal: {
    background: '#201e2e', border: '1px solid #2e2b45', borderRadius: 16,
    padding: 32, textAlign: 'center', minWidth: 300
  },
  modalIcon: { fontSize: 40, marginBottom: 12 },
  modalTitle: { fontSize: 18, fontWeight: 700, color: '#f0eeff', marginBottom: 8 },
  modalText: { fontSize: 13, color: '#6b6890', marginBottom: 20 },
  modalBtns: { display: 'flex', gap: 10, justifyContent: 'center' },
  cancelBtn: {
    padding: '10px 24px', borderRadius: 10, border: '1px solid #2e2b45',
    background: 'transparent', color: '#a09cc0', fontSize: 14, cursor: 'pointer'
  },
  deleteBtn: {
    padding: '10px 24px', borderRadius: 10, border: 'none',
    background: '#ff4d6d', color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer'
  }
};
