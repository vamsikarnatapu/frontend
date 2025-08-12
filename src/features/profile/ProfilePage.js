import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getUserArticles } from '../articles/articlesSlice';
import { Link } from 'react-router-dom';

const ProfilePage = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { articles, loading } = useSelector((state) => state.articles);

  useEffect(() => {
    if (user) {
      dispatch(getUserArticles(user.name || user.email));
    }
  }, [dispatch, user]);

  if (!user) {
    return (
      <div style={{ textAlign: 'center', padding: '48px' }}>
        <p style={{ fontSize: '18px', color: 'var(--medium-text-light)' }}>
          Please log in to view your profile.
        </p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      {/* Profile Header */}
      <div className="card" style={{ 
        padding: '48px 32px',
        textAlign: 'center',
        background: 'white',
        border: '1px solid var(--medium-border)',
        borderRadius: '8px',
        marginBottom: '32px'
      }}>
        <div style={{ 
          width: '80px', 
          height: '80px', 
          borderRadius: '50%', 
          background: 'var(--medium-green)', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          margin: '0 auto 24px',
          color: 'white',
          fontWeight: '700',
          fontSize: '32px'
        }}>
          {user.name?.[0]?.toUpperCase() || user.email?.[0]?.toUpperCase()}
        </div>
        
        <h1 style={{ 
          fontSize: '32px', 
          fontWeight: '700', 
          marginBottom: '8px',
          color: 'var(--medium-text)'
        }}>
          {user.name || 'Anonymous Writer'}
        </h1>
        
        <p style={{ 
          fontSize: '16px', 
          color: 'var(--medium-text-light)',
          marginBottom: '24px'
        }}>
          {user.email}
        </p>
        
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '32px',
          fontSize: '14px',
          color: 'var(--medium-text-light)'
        }}>
          <div>
            <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--medium-text)' }}>
              {articles.length}
            </div>
            <div>Stories</div>
          </div>
          <div>
            <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--medium-text)' }}>
              {new Date().getFullYear()}
            </div>
            <div>Member since</div>
          </div>
        </div>
      </div>

      {/* User's Articles */}
      <div>
        <h2 style={{ 
          fontSize: '24px', 
          fontWeight: '600', 
          marginBottom: '24px',
          color: 'var(--medium-text)'
        }}>
          Your Stories
        </h2>
        
        {loading && (
          <div style={{ textAlign: 'center', padding: '48px' }}>
            <p style={{ fontSize: '18px', color: 'var(--medium-text-light)' }}>
              Loading your stories...
            </p>
          </div>
        )}
        
        {!loading && articles.length === 0 && (
          <div className="card" style={{ 
            padding: '48px 32px',
            textAlign: 'center',
            background: 'white',
            border: '1px solid var(--medium-border)',
            borderRadius: '8px'
          }}>
            <h3 style={{ 
              fontSize: '20px', 
              fontWeight: '600', 
              marginBottom: '16px',
              color: 'var(--medium-text)'
            }}>
              Start writing your first story
            </h3>
            <p style={{ 
              fontSize: '16px', 
              color: 'var(--medium-text-light)',
              marginBottom: '24px'
            }}>
              Share your thoughts, experiences, and expertise with the world.
            </p>
            <Link to="/" className="btn btn-primary" style={{ textDecoration: 'none' }}>
              Write a Story
            </Link>
          </div>
        )}
        
        {!loading && articles.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {articles.map((article) => (
              <article
                key={article._id}
                className="card"
                style={{
                  background: 'white',
                  border: '1px solid var(--medium-border)',
                  borderRadius: '8px',
                  padding: '24px',
                  transition: 'box-shadow 0.2s ease, transform 0.2s ease'
                }}
              >
                <Link 
                  to={`/article/${article._id}`} 
                  style={{ 
                    fontSize: '24px', 
                    fontWeight: '700', 
                    color: 'var(--medium-text)', 
                    textDecoration: 'none',
                    display: 'block',
                    marginBottom: '12px'
                  }}
                >
                  {article.title}
                </Link>
                
                {/* Tags Display */}
                {article.tags && article.tags.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          background: 'var(--medium-bg-gray)',
                          color: 'var(--medium-text-light)',
                          padding: '4px 12px',
                          borderRadius: '16px',
                          fontSize: '12px',
                          fontWeight: '500'
                        }}
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
                
                <p style={{ 
                  fontSize: '16px', 
                  lineHeight: '1.6', 
                  color: 'var(--medium-text-light)', 
                  marginBottom: '12px' 
                }}>
                  {article.body.slice(0, 150)}{article.body.length > 150 ? '...' : ''}
                </p>
                
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  fontSize: '14px',
                  color: 'var(--medium-text-light)'
                }}>
                  <span>
                    {new Date(article.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </span>
                  <Link 
                    to={`/article/${article._id}`} 
                    style={{ 
                      color: 'var(--medium-green)', 
                      fontWeight: '500',
                      textDecoration: 'none'
                    }}
                  >
                    Read more →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
