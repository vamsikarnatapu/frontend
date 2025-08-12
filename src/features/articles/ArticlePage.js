import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getArticle, editArticle, removeArticle } from './articlesSlice';
import Comments from './Comments';

const ArticlePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentArticle, loading, error } = useSelector((state) => state.articles);
  const { user, token } = useSelector((state) => state.auth);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ title: '', body: '', tags: '', image: null });
  const [imagePreview, setImagePreview] = useState(null);

  useEffect(() => {
    dispatch(getArticle(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (currentArticle) {
      setEditForm({ 
        title: currentArticle.title, 
        body: currentArticle.body,
        tags: (currentArticle.tags || []).join(', '),
        image: null
      });
      setImagePreview(currentArticle.image || null);
    }
  }, [currentArticle]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setEditForm({ ...editForm, image: file });
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleEdit = async (e) => {
    e.preventDefault();
    const tags = editForm.tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0);
    
    try {
      await dispatch(editArticle({ id, ...editForm, tags, token })).unwrap();
      setIsEditing(false);
    } catch (err) {
      console.error('Failed to edit article:', err);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this article?')) {
      try {
        await dispatch(removeArticle({ id, token })).unwrap();
        navigate('/');
      } catch (err) {
        console.error('Failed to delete article:', err);
      }
    }
  };

  const isAuthor = user && currentArticle && (currentArticle.author?._id === user.id || currentArticle.author?.email === user.email);

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '48px' }}>
      <p style={{ fontSize: '18px', color: 'var(--medium-text-light)' }}>Loading story...</p>
    </div>
  );
  
  if (error) return (
    <div style={{ 
      background: '#fee', 
      color: '#c33', 
      padding: '16px', 
      borderRadius: '4px', 
      marginBottom: '24px',
      textAlign: 'center'
    }}>
      {error}
    </div>
  );
  
  if (!currentArticle) return (
    <div style={{ textAlign: 'center', padding: '48px' }}>
      <p style={{ fontSize: '18px', color: 'var(--medium-text-light)' }}>Story not found.</p>
    </div>
  );

  return (
    <article style={{ maxWidth: '800px', margin: '0 auto' }}>
      {/* Author Actions */}
      {isAuthor && (
        <div className="card" style={{
          marginBottom: '32px',
          padding: '24px',
          background: 'white',
          border: '1px solid var(--medium-border)',
          borderRadius: '8px'
        }}>
          <h4 style={{ marginBottom: '16px', fontSize: '18px' }}>Author Actions</h4>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="btn btn-secondary"
              style={{ fontSize: '14px', padding: '8px 16px' }}
            >
              {isEditing ? 'Cancel Edit' : 'Edit Story'}
            </button>
            <button
              onClick={handleDelete}
              className="btn btn-danger"
              style={{ fontSize: '14px', padding: '8px 16px' }}
            >
              Delete Story
            </button>
          </div>
        </div>
      )}

      {/* Article Content */}
      {isEditing ? (
        <div className="card" style={{ padding: '32px' }}>
          <form onSubmit={handleEdit}>
            <input
              type="text"
              value={editForm.title}
              onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
              style={{
                width: '100%',
                fontSize: '36px',
                fontWeight: '700',
                marginBottom: '20px',
                padding: '16px',
                border: '1px solid var(--medium-border)',
                borderRadius: '4px',
                background: 'white'
              }}
            />
            <input
              type="text"
              value={editForm.tags}
              onChange={(e) => setEditForm({ ...editForm, tags: e.target.value })}
              placeholder="Tags (comma-separated)"
              style={{
                width: '100%',
                fontSize: '16px',
                marginBottom: '20px',
                padding: '16px',
                border: '1px solid var(--medium-border)',
                borderRadius: '4px',
                background: 'white'
              }}
            />
            
            <div style={{ marginBottom: '20px' }}>
              <label style={{ 
                display: 'block', 
                marginBottom: '8px', 
                fontWeight: '500',
                color: 'var(--medium-text)'
              }}>
                Featured Image
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                style={{
                  width: '100%',
                  fontSize: '16px',
                  padding: '12px',
                  border: '1px solid var(--medium-border)',
                  borderRadius: '4px',
                  background: 'white'
                }}
              />
              {imagePreview && (
                <div style={{ marginTop: '12px' }}>
                  <img 
                    src={imagePreview} 
                    alt="Preview" 
                    style={{ 
                      maxWidth: '300px', 
                      maxHeight: '200px', 
                      borderRadius: '4px',
                      border: '1px solid var(--medium-border)'
                    }} 
                  />
                </div>
              )}
            </div>
            
            <textarea
              value={editForm.body}
              onChange={(e) => setEditForm({ ...editForm, body: e.target.value })}
              rows={20}
              style={{
                width: '100%',
                fontSize: '20px',
                lineHeight: '1.8',
                padding: '16px',
                border: '1px solid var(--medium-border)',
                borderRadius: '4px',
                background: 'white',
                resize: 'vertical'
              }}
            />
            <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
              <button
                type="submit"
                className="btn btn-primary"
                style={{ fontSize: '16px', padding: '12px 24px', fontWeight: '600' }}
              >
                Save Changes
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="btn btn-secondary"
                style={{ fontSize: '16px', padding: '12px 24px' }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="card" style={{ padding: '48px 32px' }}>
          <h1 style={{ 
            fontSize: '48px', 
            fontWeight: '700', 
            marginBottom: '24px',
            lineHeight: '1.2',
            color: 'var(--medium-text)'
          }}>
            {currentArticle.title}
          </h1>
          
          {/* Featured Image */}
          {currentArticle.image && (
            <div style={{ marginBottom: '32px' }}>
              <img 
                src={currentArticle.image} 
                alt="Featured" 
                style={{ 
                  width: '100%', 
                  maxHeight: '400px', 
                  objectFit: 'cover',
                  borderRadius: '8px'
                }} 
              />
            </div>
          )}
          
          {/* Tags Display */}
          {currentArticle.tags && currentArticle.tags.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '32px' }}>
              {currentArticle.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    background: 'var(--medium-bg-gray)',
                    color: 'var(--medium-text-light)',
                    padding: '6px 16px',
                    borderRadius: '20px',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
          
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '16px', 
            marginBottom: '40px',
            paddingBottom: '24px',
            borderBottom: '1px solid var(--medium-border)'
          }}>
            <div style={{ 
              width: '48px', 
              height: '48px', 
              borderRadius: '50%', 
              background: 'var(--medium-green)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              color: 'white',
              fontWeight: '600',
              fontSize: '18px'
            }}>
              {currentArticle.author?.name?.[0]?.toUpperCase() || currentArticle.author?.email?.[0]?.toUpperCase() || 'U'}
            </div>
            <div>
              <div style={{ 
                fontWeight: '600', 
                color: 'var(--medium-text)',
                fontSize: '16px'
              }}>
                {currentArticle.author?.name || currentArticle.author?.email || 'Unknown'}
              </div>
              <div style={{ 
                fontSize: '14px', 
                color: 'var(--medium-text-light)',
                marginTop: '4px'
              }}>
                {new Date(currentArticle.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
            </div>
          </div>
          
          <div style={{ 
            fontSize: '20px', 
            lineHeight: '1.8', 
            color: 'var(--medium-text)',
            whiteSpace: 'pre-line'
          }}>
            {currentArticle.body}
          </div>
        </div>
      )}
      
      {/* Comments Section */}
      <div style={{ marginTop: '48px' }}>
        <Comments articleId={id} />
      </div>
    </article>
  );
};

export default ArticlePage;
