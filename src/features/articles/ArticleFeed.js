import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getArticles, addArticle, editArticle, removeArticle } from './articlesSlice';
import { Link } from 'react-router-dom';
import Tags from './Tags';
import AIFeatures from '../../components/AIFeatures';

const ArticleFeed = () => {
  const dispatch = useDispatch();
  const { articles, loading, error } = useSelector((state) => state.articles);
  const { user, token } = useSelector((state) => state.auth);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', body: '', tags: '', image: null });
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({ title: '', body: '', tags: '', image: null });
  const [imagePreview, setImagePreview] = useState(null);
  const [editImagePreview, setEditImagePreview] = useState(null);

  useEffect(() => {
    dispatch(getArticles());
  }, [dispatch]);

  const handleImageChange = (e, isEdit = false) => {
    const file = e.target.files[0];
    if (file) {
      if (isEdit) {
        setEditData({ ...editData, image: file });
        setEditImagePreview(URL.createObjectURL(file));
      } else {
        setFormData({ ...formData, image: file });
        setImagePreview(URL.createObjectURL(file));
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      alert('Please login to create an article');
      return;
    }
    
    const tags = formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0);
    
    try {
      await dispatch(addArticle({ ...formData, tags, token })).unwrap();
      setFormData({ title: '', body: '', tags: '', image: null });
      setImagePreview(null);
      setShowForm(false);
    } catch (err) {
      console.error('Failed to create article:', err);
    }
  };

  const handleEdit = async (e, articleId) => {
    e.preventDefault();
    const tags = editData.tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0);
    
    try {
      await dispatch(editArticle({ id: articleId, ...editData, tags, token })).unwrap();
      setEditingId(null);
      setEditData({ title: '', body: '', tags: '', image: null });
      setEditImagePreview(null);
    } catch (err) {
      console.error('Failed to edit article:', err);
    }
  };

  const handleDelete = async (articleId) => {
    if (window.confirm('Are you sure you want to delete this article?')) {
      try {
        await dispatch(removeArticle({ id: articleId, token })).unwrap();
      } catch (err) {
        console.error('Failed to delete article:', err);
      }
    }
  };

  const startEditing = (article) => {
    setEditingId(article._id);
    setEditData({ 
      title: article.title, 
      body: article.body, 
      tags: (article.tags || []).join(', '),
      image: null
    });
    setEditImagePreview(article.image || null);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleEditChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const isAuthor = (article) => {
    return user && (article.author?._id === user.id || article.author?.email === user.email);
  };

  return (
    <div className="animate-fade-in-up">
      <div style={{ 
        textAlign: 'center', 
        marginBottom: '48px',
        padding: '48px 0'
      }}>
        <h1 style={{ 
          fontSize: '48px', 
          fontWeight: '700', 
          marginBottom: '16px',
          color: 'white',
          textShadow: '0 2px 4px rgba(0,0,0,0.3)'
        }}>
          Stay curious.
        </h1>
        <p style={{ 
          fontSize: '20px', 
          color: 'rgba(255, 255, 255, 0.9)',
          maxWidth: '600px',
          margin: '0 auto',
          textShadow: '0 1px 2px rgba(0,0,0,0.3)'
        }}>
          Discover stories, thinking, and expertise from writers on any topic.
        </p>
      </div>
      
      {/* Tags Filter */}
      <div className="animate-slide-in-left">
        <Tags />
      </div>
      
      {/* Write Article Section */}
      {user && (
        <div className="card animate-fade-in-up" style={{ 
          background: 'rgba(255, 255, 255, 0.95)',
          border: '1px solid var(--glass-border)',
          borderRadius: '20px',
          marginBottom: '32px',
          backdropFilter: 'blur(10px)'
        }}>
          {!showForm ? (
            <div style={{ textAlign: 'center', padding: '32px' }}>
              <button 
                onClick={() => setShowForm(true)}
                className="btn btn-primary animate-bounce"
                style={{ 
                  fontSize: '18px', 
                  padding: '16px 32px',
                  fontWeight: '600'
                }}
              >
                ✍️ Write a story
              </button>
            </div>
          ) : (
            <div style={{ padding: '32px' }}>
              <h3 style={{ marginBottom: '24px', fontSize: '24px', color: 'var(--medium-text)' }}>
                Create New Story
              </h3>
              
              {/* AI Features Panel */}
              <AIFeatures
                content={formData.body}
                onTitleChange={(title) => setFormData({ ...formData, title })}
                onContentChange={(body) => setFormData({ ...formData, body })}
                onTagsChange={(tags) => setFormData({ ...formData, tags })}
                onImageChange={(imageUrl) => setImagePreview(imageUrl)}
                disabled={!formData.body.trim()}
              />
              
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '20px' }}>
                  <input
                    type="text"
                    name="title"
                    placeholder="Title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    style={{ 
                      width: '100%', 
                      fontSize: '24px',
                      fontWeight: '700',
                      padding: '16px',
                      border: '2px solid var(--medium-border)',
                      borderRadius: '12px',
                      background: 'rgba(255, 255, 255, 0.9)',
                      backdropFilter: 'blur(10px)'
                    }}
                  />
                </div>
                
                <div style={{ marginBottom: '20px' }}>
                  <input
                    type="text"
                    name="tags"
                    placeholder="Add tags (comma-separated)"
                    value={formData.tags}
                    onChange={handleChange}
                    style={{ 
                      width: '100%', 
                      fontSize: '16px',
                      padding: '16px',
                      border: '2px solid var(--medium-border)',
                      borderRadius: '12px',
                      background: 'rgba(255, 255, 255, 0.9)',
                      backdropFilter: 'blur(10px)'
                    }}
                  />
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label style={{ 
                    display: 'block', 
                    marginBottom: '8px', 
                    fontWeight: '600',
                    color: 'var(--medium-text)'
                  }}>
                    Featured Image (optional)
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageChange(e, false)}
                    style={{ 
                      width: '100%', 
                      padding: '12px',
                      border: '2px solid var(--medium-border)',
                      borderRadius: '12px',
                      background: 'rgba(255, 255, 255, 0.9)',
                      backdropFilter: 'blur(10px)'
                    }}
                  />
                  {imagePreview && (
                    <div style={{ marginTop: '12px' }}>
                      <img 
                        src={imagePreview} 
                        alt="Preview" 
                        style={{ 
                          maxWidth: '200px', 
                          maxHeight: '200px', 
                          borderRadius: '12px',
                          border: '2px solid var(--medium-border)',
                          boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
                        }} 
                      />
                    </div>
                  )}
                </div>
                
                <div style={{ marginBottom: '24px' }}>
                  <textarea
                    name="body"
                    placeholder="Tell your story..."
                    value={formData.body}
                    onChange={handleChange}
                    required
                    rows={8}
                    style={{ 
                      width: '100%', 
                      fontSize: '18px',
                      lineHeight: '1.8',
                      padding: '16px',
                      border: '2px solid var(--medium-border)',
                      borderRadius: '12px',
                      background: 'rgba(255, 255, 255, 0.9)',
                      backdropFilter: 'blur(10px)',
                      resize: 'vertical'
                    }}
                  />
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <button 
                    type="submit" 
                    disabled={loading}
                    className="btn btn-success"
                    style={{ 
                      fontSize: '16px',
                      padding: '12px 24px',
                      fontWeight: '600'
                    }}
                  >
                    {loading ? (
                      <>
                        <div className="spinner" style={{ width: '16px', height: '16px', borderWidth: '2px' }}></div>
                        Publishing...
                      </>
                    ) : (
                      'Publish'
                    )}
                  </button>
                  <button 
                    type="button" 
                    onClick={() => {
                      setShowForm(false);
                      setFormData({ title: '', body: '', tags: '', image: null });
                      setImagePreview(null);
                    }}
                    className="btn btn-secondary"
                    style={{ 
                      fontSize: '16px',
                      padding: '12px 24px'
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      )}

      {/* Articles List */}
      {loading && (
        <div style={{ textAlign: 'center', padding: '48px' }}>
          <div className="spinner" style={{ margin: '0 auto 16px' }}></div>
          <p style={{ fontSize: '18px', color: 'rgba(255, 255, 255, 0.8)' }}>Loading stories...</p>
        </div>
      )}
      
      {error && (
        <div style={{ 
          background: 'rgba(239, 68, 68, 0.2)', 
          color: 'white', 
          padding: '16px', 
          borderRadius: '12px', 
          marginBottom: '24px',
          textAlign: 'center',
          border: '1px solid rgba(239, 68, 68, 0.3)'
        }}>
          {error}
        </div>
      )}
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        {articles.map((article, index) => (
          <article
            key={article._id}
            className="card animate-fade-in-up"
            style={{
              background: 'rgba(255, 255, 255, 0.95)',
              border: '1px solid var(--glass-border)',
              borderRadius: '20px',
              padding: '32px',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              position: 'relative',
              overflow: 'hidden',
              backdropFilter: 'blur(10px)',
              animationDelay: `${index * 0.1}s`
            }}
          >
            {/* Author Actions */}
            {isAuthor(article) && (
              <div style={{ 
                position: 'absolute', 
                top: '16px', 
                right: '16px', 
                display: 'flex', 
                gap: '8px' 
              }}>
                <button
                  onClick={() => startEditing(article)}
                  className="btn btn-secondary"
                  style={{ fontSize: '12px', padding: '6px 12px' }}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(article._id)}
                  className="btn btn-danger"
                  style={{ fontSize: '12px', padding: '6px 12px' }}
                >
                  Delete
                </button>
              </div>
            )}

            {editingId === article._id ? (
              <form onSubmit={(e) => handleEdit(e, article._id)}>
                <input
                  type="text"
                  name="title"
                  value={editData.title}
                  onChange={handleEditChange}
                  style={{
                    width: '100%',
                    fontSize: '28px',
                    fontWeight: '700',
                    marginBottom: '16px',
                    padding: '12px',
                    border: '2px solid var(--medium-border)',
                    borderRadius: '12px',
                    background: 'rgba(255, 255, 255, 0.9)'
                  }}
                />
                <input
                  type="text"
                  name="tags"
                  value={editData.tags}
                  onChange={handleEditChange}
                  placeholder="Tags (comma-separated)"
                  style={{
                    width: '100%',
                    fontSize: '14px',
                    marginBottom: '16px',
                    padding: '12px',
                    border: '2px solid var(--medium-border)',
                    borderRadius: '12px',
                    background: 'rgba(255, 255, 255, 0.9)'
                  }}
                />
                
                <div style={{ marginBottom: '16px' }}>
                  <label style={{ 
                    display: 'block', 
                    marginBottom: '8px', 
                    fontWeight: '600',
                    color: 'var(--medium-text)'
                  }}>
                    Featured Image
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageChange(e, true)}
                    style={{ 
                      width: '100%', 
                      padding: '8px',
                      border: '2px solid var(--medium-border)',
                      borderRadius: '12px',
                      background: 'rgba(255, 255, 255, 0.9)'
                    }}
                  />
                  {editImagePreview && (
                    <div style={{ marginTop: '8px' }}>
                      <img 
                        src={editImagePreview} 
                        alt="Preview" 
                        style={{ 
                          maxWidth: '150px', 
                          maxHeight: '150px', 
                          borderRadius: '12px',
                          border: '2px solid var(--medium-border)'
                        }} 
                      />
                    </div>
                  )}
                </div>
                
                <textarea
                  name="body"
                  value={editData.body}
                  onChange={handleEditChange}
                  rows={6}
                  style={{
                    width: '100%',
                    fontSize: '18px',
                    lineHeight: '1.8',
                    padding: '12px',
                    border: '2px solid var(--medium-border)',
                    borderRadius: '12px',
                    marginBottom: '16px',
                    resize: 'vertical',
                    background: 'rgba(255, 255, 255, 0.9)'
                  }}
                />
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    type="submit"
                    className="btn btn-success"
                    style={{ fontSize: '14px', padding: '8px 16px' }}
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(null);
                      setEditData({ title: '', body: '', tags: '', image: null });
                      setEditImagePreview(null);
                    }}
                    className="btn btn-secondary"
                    style={{ fontSize: '14px', padding: '8px 16px' }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <>
                <Link 
                  to={`/article/${article._id}`} 
                  style={{ 
                    fontSize: '28px', 
                    fontWeight: '700', 
                    color: 'var(--medium-text)', 
                    textDecoration: 'none',
                    display: 'block',
                    marginBottom: '12px'
                  }}
                >
                  {article.title}
                </Link>
                
                {/* Featured Image */}
                {article.image && (
                  <div style={{ marginBottom: '16px' }}>
                    <img 
                      src={article.image} 
                      alt="Featured" 
                      style={{ 
                        width: '100%', 
                        maxHeight: '300px', 
                        objectFit: 'cover',
                        borderRadius: '12px',
                        boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
                      }} 
                    />
                  </div>
                )}
                
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '12px', 
                  marginBottom: '16px',
                  fontSize: '14px',
                  color: 'var(--medium-text-light)'
                }}>
                  <div style={{ 
                    width: '32px', 
                    height: '32px', 
                    borderRadius: '50%', 
                    background: 'var(--gradient-primary)', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: '600',
                    fontSize: '14px'
                  }}>
                    {article.author?.name?.[0]?.toUpperCase() || article.author?.email?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <span>{article.author?.name || article.author?.email || 'Unknown'}</span>
                  <span>•</span>
                  <span>{new Date(article.createdAt).toLocaleDateString()}</span>
                </div>
                
                {/* Tags Display */}
                {article.tags && article.tags.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        className="tag"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
                
                <p style={{ 
                  fontSize: '18px', 
                  lineHeight: '1.8', 
                  color: 'var(--medium-text-light)', 
                  marginBottom: '16px' 
                }}>
                  {article.body.slice(0, 200)}{article.body.length > 200 ? '...' : ''}
                </p>
                
                <Link 
                  to={`/article/${article._id}`} 
                  className="btn btn-primary"
                  style={{ 
                    fontSize: '16px',
                    textDecoration: 'none'
                  }}
                >
                  Read more →
                </Link>
              </>
            )}
          </article>
        ))}
      </div>
      
      {articles.length === 0 && !loading && (
        <div style={{ textAlign: 'center', padding: '48px' }}>
          <p style={{ fontSize: '18px', color: 'rgba(255, 255, 255, 0.8)' }}>
            No stories yet. Be the first to write one!
          </p>
        </div>
      )}
    </div>
  );
};

export default ArticleFeed;
