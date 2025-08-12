import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getAllTags, getArticlesByTag, getArticles } from './articlesSlice';

const Tags = () => {
  const dispatch = useDispatch();
  const { tags, loading } = useSelector((state) => state.articles);

  useEffect(() => {
    dispatch(getAllTags());
  }, [dispatch]);

  const handleTagClick = (tag) => {
    if (tag === 'all') {
      dispatch(getArticles());
    } else {
      dispatch(getArticlesByTag(tag));
    }
  };

  if (loading) return (
    <div style={{ 
      textAlign: 'center', 
      padding: '24px',
      color: 'rgba(255, 255, 255, 0.8)'
    }}>
      <div className="spinner" style={{ margin: '0 auto 16px' }}></div>
      Loading topics...
    </div>
  );

  return (
    <div className="glass-container animate-fade-in-up" style={{ 
      padding: '24px', 
      marginBottom: '32px'
    }}>
      <h3 style={{ 
        fontSize: '20px', 
        fontWeight: '600', 
        marginBottom: '20px',
        color: 'white',
        textShadow: '0 1px 2px rgba(0,0,0,0.3)'
      }}>
        🎯 Discover topics
      </h3>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
        <button
          onClick={() => handleTagClick('all')}
          className="btn btn-primary"
          style={{
            padding: '10px 20px',
            borderRadius: '20px',
            fontSize: '14px',
            fontWeight: '600',
            boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)'
          }}
        >
          🌟 All Stories
        </button>
        
        {tags.map((tag, index) => (
          <button
            key={tag}
            onClick={() => handleTagClick(tag)}
            className="btn btn-secondary"
            style={{
              padding: '10px 20px',
              borderRadius: '20px',
              fontSize: '14px',
              fontWeight: '600',
              background: 'rgba(255, 255, 255, 0.2)',
              border: '2px solid rgba(255, 255, 255, 0.3)',
              color: 'white',
              backdropFilter: 'blur(10px)',
              animationDelay: `${index * 0.1}s`
            }}
            onMouseOver={e => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.5)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseOut={e => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            #{tag}
          </button>
        ))}
      </div>
      
      {tags.length === 0 && (
        <p style={{ 
          color: 'rgba(255, 255, 255, 0.8)', 
          fontSize: '14px', 
          marginTop: '16px',
          textAlign: 'center',
          fontStyle: 'italic'
        }}>
          No topics available yet. Create stories with tags to see them here.
        </p>
      )}
    </div>
  );
};

export default Tags;
