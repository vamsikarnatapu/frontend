import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getComments, addComment, removeComment } from './commentsSlice';

const Comments = ({ articleId }) => {
  const dispatch = useDispatch();
  const { comments, loading } = useSelector((state) => state.comments);
  const { user, token } = useSelector((state) => state.auth);
  const [commentText, setCommentText] = useState('');

  useEffect(() => {
    dispatch(getComments(articleId));
  }, [dispatch, articleId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    
    try {
      await dispatch(addComment({ articleId, text: commentText, token })).unwrap();
      setCommentText('');
    } catch (err) {
      console.error('Failed to add comment:', err);
    }
  };

  const handleDelete = async (commentId) => {
    if (window.confirm('Are you sure you want to delete this comment?')) {
      try {
        await dispatch(removeComment({ id: commentId, token })).unwrap();
      } catch (err) {
        console.error('Failed to delete comment:', err);
      }
    }
  };

  const isAuthor = (comment) => {
    return user && (comment.author?._id === user.id || comment.author?.email === user.email);
  };

  return (
    <div className="card" style={{ 
      padding: '32px',
      background: 'white',
      border: '1px solid var(--medium-border)',
      borderRadius: '8px'
    }}>
      <h3 style={{ 
        fontSize: '24px', 
        fontWeight: '600', 
        marginBottom: '24px',
        color: 'var(--medium-text)'
      }}>
        Responses ({comments.length})
      </h3>

      {/* Add Comment Form */}
      {user && (
        <div style={{ marginBottom: '32px' }}>
          <form onSubmit={handleSubmit}>
            <textarea
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="What are your thoughts?"
              rows={4}
              style={{
                width: '100%',
                fontSize: '16px',
                lineHeight: '1.6',
                padding: '16px',
                border: '1px solid var(--medium-border)',
                borderRadius: '4px',
                background: 'white',
                resize: 'vertical',
                marginBottom: '16px'
              }}
            />
            <button
              type="submit"
              disabled={!commentText.trim() || loading}
              className="btn btn-primary"
              style={{ 
                fontSize: '14px',
                padding: '8px 16px',
                fontWeight: '500'
              }}
            >
              {loading ? 'Posting...' : 'Post Response'}
            </button>
          </form>
        </div>
      )}

      {/* Comments List */}
      {loading && (
        <div style={{ textAlign: 'center', padding: '24px' }}>
          <p style={{ fontSize: '16px', color: 'var(--medium-text-light)' }}>
            Loading responses...
          </p>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {comments.map((comment) => (
          <div
            key={comment._id}
            style={{
              padding: '20px',
              background: 'var(--medium-bg-gray)',
              borderRadius: '8px',
              border: '1px solid var(--medium-border)',
              position: 'relative'
            }}
          >
            {/* Delete Button */}
            {isAuthor(comment) && (
              <button
                onClick={() => handleDelete(comment._id)}
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  background: 'none',
                  border: 'none',
                  color: 'var(--medium-text-light)',
                  cursor: 'pointer',
                  fontSize: '14px',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  transition: 'background 0.2s ease'
                }}
                onMouseOver={e => e.currentTarget.style.background = 'rgba(0,0,0,0.1)'}
                onMouseOut={e => e.currentTarget.style.background = 'transparent'}
              >
                ×
              </button>
            )}

            <div style={{ 
              display: 'flex', 
              alignItems: 'flex-start', 
              gap: '12px',
              marginBottom: '12px'
            }}>
              <div style={{ 
                width: '32px', 
                height: '32px', 
                borderRadius: '50%', 
                background: 'var(--medium-green)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'white',
                fontWeight: '600',
                fontSize: '14px',
                flexShrink: 0
              }}>
                {comment.author?.name?.[0]?.toUpperCase() || comment.author?.email?.[0]?.toUpperCase() || 'U'}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ 
                  fontWeight: '600', 
                  color: 'var(--medium-text)',
                  fontSize: '14px',
                  marginBottom: '4px'
                }}>
                  {comment.author?.name || comment.author?.email || 'Anonymous'}
                </div>
                <div style={{ 
                  fontSize: '12px', 
                  color: 'var(--medium-text-light)'
                }}>
                  {new Date(comment.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>
              </div>
            </div>

            <div style={{ 
              fontSize: '16px', 
              lineHeight: '1.6', 
              color: 'var(--medium-text)',
              whiteSpace: 'pre-line'
            }}>
              {comment.text}
            </div>
          </div>
        ))}
      </div>

      {comments.length === 0 && !loading && (
        <div style={{ 
          textAlign: 'center', 
          padding: '32px',
          color: 'var(--medium-text-light)'
        }}>
          <p style={{ fontSize: '16px', marginBottom: '8px' }}>
            No responses yet.
          </p>
          {!user && (
            <p style={{ fontSize: '14px' }}>
              Sign in to be the first to respond.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default Comments;
