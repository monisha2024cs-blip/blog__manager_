import React, { useState, useEffect } from 'react';
import { Save, Send, ArrowLeft, X, Plus } from 'lucide-react';
import { useBlog } from '../context/BlogContext';

const CATEGORIES = ['Technology', 'Writing', 'Marketing', 'Productivity', 'Lifestyle', 'Business', 'Health', 'Travel'];

export default function PostEditor() {
  const { selectedPost, addPost, updatePost, setCurrentView, setSelectedPost } = useBlog();
  const isEdit = !!selectedPost;

  const [form, setForm] = useState({
    title: '', content: '', category: 'Technology', tags: [], status: 'draft'
  });
  const [tagInput, setTagInput] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (selectedPost) {
      setForm({
        title: selectedPost.title,
        content: selectedPost.content,
        category: selectedPost.category,
        tags: selectedPost.tags,
        status: selectedPost.status
      });
    }
  }, [selectedPost]);

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const addTag = () => {
    const t = tagInput.trim();
    if (t && !form.tags.includes(t)) {
      set('tags', [...form.tags, t]);
    }
    setTagInput('');
  };

  const removeTag = (tag) => set('tags', form.tags.filter(t => t !== tag));

  const handleSave = (status) => {
    const data = { ...form, status };
    if (isEdit) {
      updatePost(selectedPost.id, data);
    } else {
      const newPost = addPost(data);
      setSelectedPost(newPost);
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const wordCount = form.content.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div>
      {/* Header */}
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={() => setCurrentView(isEdit ? 'posts' : 'dashboard')}>
          <ArrowLeft size={16} /> Back
        </button>
        <h1 style={styles.title}>{isEdit ? 'Edit Post' : 'New Post'}</h1>
        <div style={styles.headerActions}>
          {saved && <span style={styles.savedBadge}>✓ Saved!</span>}
          <button style={styles.draftBtn} onClick={() => handleSave('draft')}>
            <Save size={15} /> Save Draft
          </button>
          <button style={styles.publishBtn} onClick={() => handleSave('published')}>
            <Send size={15} /> Publish
          </button>
        </div>
      </div>

      <div style={styles.layout}>
        {/* Main editor */}
        <div style={styles.editorPane}>
          <div style={styles.card}>
            <input
              style={styles.titleInput}
              placeholder="Your post title..."
              value={form.title}
              onChange={e => set('title', e.target.value)}
            />
            <div style={styles.divider} />
            <textarea
              style={styles.contentArea}
              placeholder="Start writing your story here..."
              value={form.content}
              onChange={e => set('content', e.target.value)}
            />
            <div style={styles.wordCount}>{wordCount} words · ~{Math.max(1, Math.ceil(wordCount / 200))} min read</div>
          </div>
        </div>

        {/* Sidebar settings */}
        <div style={styles.settingsPane}>
          {/* Status */}
          <div style={styles.settingCard}>
            <div style={styles.settingTitle}>Status</div>
            <div style={styles.statusToggle}>
              {['draft', 'published'].map(s => (
                <button
                  key={s}
                  onClick={() => set('status', s)}
                  style={{
                    ...styles.statusBtn,
                    ...(form.status === s ? (s === 'published' ? styles.statusPublishedActive : styles.statusDraftActive) : {})
                  }}
                >
                  {s === 'draft' ? '○ Draft' : '● Publish'}
                </button>
              ))}
            </div>
          </div>

          {/* Category */}
          <div style={styles.settingCard}>
            <div style={styles.settingTitle}>Category</div>
            <select
              style={styles.select}
              value={form.category}
              onChange={e => set('category', e.target.value)}
            >
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Tags */}
          <div style={styles.settingCard}>
            <div style={styles.settingTitle}>Tags</div>
            <div style={styles.tagInputRow}>
              <input
                style={styles.tagInput}
                placeholder="Add tag..."
                value={tagInput}
                onChange={e => setTagInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addTag())}
              />
              <button style={styles.addTagBtn} onClick={addTag}><Plus size={15} /></button>
            </div>
            <div style={styles.tagList}>
              {form.tags.map(t => (
                <span key={t} style={styles.tagPill}>
                  {t}
                  <button style={styles.removeTag} onClick={() => removeTag(t)}>
                    <X size={11} />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Preview snippet */}
          {form.title && (
            <div style={styles.settingCard}>
              <div style={styles.settingTitle}>Preview</div>
              <div style={styles.preview}>
                <div style={styles.previewTitle}>{form.title}</div>
                <div style={styles.previewExcerpt}>
                  {form.content.slice(0, 100)}{form.content.length > 100 ? '...' : ''}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  header: {
    display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24, flexWrap: 'wrap'
  },
  backBtn: {
    display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px',
    borderRadius: 8, border: '1px solid #2e2b45', background: 'transparent',
    color: '#a09cc0', fontSize: 13, cursor: 'pointer'
  },
  title: { fontSize: 22, fontWeight: 700, color: '#f0eeff', flex: 1, fontFamily: 'Playfair Display, serif' },
  headerActions: { display: 'flex', alignItems: 'center', gap: 10 },
  savedBadge: {
    padding: '6px 14px', background: 'rgba(0,212,204,0.15)', color: '#00d4cc',
    borderRadius: 8, fontSize: 13, fontWeight: 600, border: '1px solid rgba(0,212,204,0.3)'
  },
  draftBtn: {
    display: 'flex', alignItems: 'center', gap: 6,
    padding: '9px 18px', borderRadius: 9, border: '1px solid #7c5cbf',
    background: 'transparent', color: '#9b59d6', fontSize: 13, fontWeight: 600, cursor: 'pointer'
  },
  publishBtn: {
    display: 'flex', alignItems: 'center', gap: 6,
    padding: '9px 18px', borderRadius: 9, border: 'none',
    background: 'linear-gradient(135deg, #7c5cbf, #e040a8)',
    color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer'
  },
  layout: { display: 'grid', gridTemplateColumns: '1fr 260px', gap: 20 },
  editorPane: {},
  card: { background: '#201e2e', borderRadius: 14, padding: '24px', border: '1px solid #2e2b45' },
  titleInput: {
    width: '100%', background: 'transparent', border: 'none', outline: 'none',
    fontSize: 22, fontWeight: 700, color: '#f0eeff', marginBottom: 12,
    fontFamily: 'Playfair Display, serif', placeholder: '#6b6890'
  },
  divider: { height: 1, background: '#2e2b45', margin: '12px 0' },
  contentArea: {
    width: '100%', minHeight: 400, background: 'transparent', border: 'none',
    outline: 'none', fontSize: 15, color: '#d0cce8', lineHeight: 1.8, resize: 'vertical'
  },
  wordCount: { marginTop: 12, fontSize: 12, color: '#6b6890', textAlign: 'right' },
  settingsPane: { display: 'flex', flexDirection: 'column', gap: 14 },
  settingCard: {
    background: '#201e2e', borderRadius: 12, padding: '16px',
    border: '1px solid #2e2b45'
  },
  settingTitle: { fontSize: 12, fontWeight: 600, color: '#6b6890', letterSpacing: 0.5, marginBottom: 12 },
  statusToggle: { display: 'flex', gap: 8 },
  statusBtn: {
    flex: 1, padding: '8px', borderRadius: 8, border: '1px solid #2e2b45',
    background: 'transparent', color: '#a09cc0', fontSize: 12, fontWeight: 600, cursor: 'pointer'
  },
  statusDraftActive: { background: 'rgba(245,166,35,0.15)', color: '#f5a623', border: '1px solid rgba(245,166,35,0.3)' },
  statusPublishedActive: { background: 'rgba(0,212,204,0.15)', color: '#00d4cc', border: '1px solid rgba(0,212,204,0.3)' },
  select: {
    width: '100%', padding: '9px 12px', borderRadius: 8,
    background: '#2a2840', border: '1px solid #2e2b45',
    color: '#f0eeff', fontSize: 13, outline: 'none'
  },
  tagInputRow: { display: 'flex', gap: 6, marginBottom: 8 },
  tagInput: {
    flex: 1, padding: '8px 12px', borderRadius: 8, border: '1px solid #2e2b45',
    background: '#2a2840', color: '#f0eeff', fontSize: 13, outline: 'none'
  },
  addTagBtn: {
    width: 34, height: 34, borderRadius: 8,
    background: 'rgba(124,92,191,0.2)', border: '1px solid #7c5cbf',
    color: '#9b59d6', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
  },
  tagList: { display: 'flex', flexWrap: 'wrap', gap: 6 },
  tagPill: {
    display: 'flex', alignItems: 'center', gap: 4,
    padding: '3px 8px', borderRadius: 20, fontSize: 11,
    background: 'rgba(124,92,191,0.15)', color: '#9b59d6'
  },
  removeTag: {
    background: 'none', border: 'none', color: '#6b6890',
    cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center'
  },
  preview: { background: '#2a2840', borderRadius: 8, padding: 12 },
  previewTitle: { fontSize: 13, fontWeight: 600, color: '#f0eeff', marginBottom: 6 },
  previewExcerpt: { fontSize: 11, color: '#6b6890', lineHeight: 1.5 }
};
