import React, { useState } from 'react';
import aiService from '../services/aiService';

const AIFeatures = ({ 
  content, 
  onTitleChange, 
  onContentChange, 
  onTagsChange, 
  onImageChange,
  disabled = false 
}) => {
  const [loading, setLoading] = useState({
    paraphrase: false,
    title: false,
    image: false,
    tags: false,
    improve: false,
    summary: false
  });

  const [error, setError] = useState('');

  const handleAIAction = async (action, callback) => {
    if (disabled || !content.trim()) {
      setError('Please add some content first');
      return;
    }

    setLoading(prev => ({ ...prev, [action]: true }));
    setError('');

    try {
      const result = await callback();
      return result;
    } catch (err) {
      setError(`AI service error: ${err.message}`);
      console.error('AI Action Error:', err);
    } finally {
      setLoading(prev => ({ ...prev, [action]: false }));
    }
  };

  const handleParaphrase = async () => {
    const result = await handleAIAction('paraphrase', () => aiService.paraphraseText(content));
    if (result) {
      onContentChange(result);
    }
  };

  const handleGenerateTitle = async () => {
    const result = await handleAIAction('title', () => aiService.generateTitle(content));
    if (result) {
      onTitleChange(result);
    }
  };

  const handleGenerateImage = async () => {
    const result = await handleAIAction('image', () => aiService.generateImage(content));
    if (result) {
      onImageChange(result);
    }
  };

  const handleGenerateTags = async () => {
    const result = await handleAIAction('tags', () => aiService.generateTags(content));
    if (result) {
      onTagsChange(result.join(', '));
    }
  };

  const handleImproveWriting = async () => {
    const result = await handleAIAction('improve', () => aiService.improveWriting(content));
    if (result) {
      onContentChange(result);
    }
  };

  const handleGenerateSummary = async () => {
    const result = await handleAIAction('summary', () => aiService.generateSummary(content));
    if (result) {
      // Add summary to the end of content
      const newContent = content + '\n\n---\n\n**Summary:**\n' + result;
      onContentChange(newContent);
    }
  };

  return (
    <div className="ai-panel animate-fade-in-up">
      <h3>🤖 AI Writing Assistant</h3>
      
      {error && (
        <div style={{ 
          background: 'rgba(239, 68, 68, 0.2)', 
          color: 'white', 
          padding: '12px', 
          borderRadius: '8px', 
          marginBottom: '16px',
          border: '1px solid rgba(239, 68, 68, 0.3)'
        }}>
          {error}
        </div>
      )}

      <div className="ai-buttons">
        <button
          onClick={handleParaphrase}
          disabled={loading.paraphrase || disabled}
          className="btn btn-ai"
          style={{ minWidth: '140px' }}
        >
          {loading.paraphrase ? (
            <div className="spinner" style={{ width: '16px', height: '16px', borderWidth: '2px' }}></div>
          ) : (
            <>
              <span>🔄</span>
              Paraphrase
            </>
          )}
        </button>

        <button
          onClick={handleGenerateTitle}
          disabled={loading.title || disabled}
          className="btn btn-ai"
          style={{ minWidth: '140px' }}
        >
          {loading.title ? (
            <div className="spinner" style={{ width: '16px', height: '16px', borderWidth: '2px' }}></div>
          ) : (
            <>
              <span>📝</span>
              Generate Title
            </>
          )}
        </button>

        <button
          onClick={handleGenerateImage}
          disabled={loading.image || disabled}
          className="btn btn-ai"
          style={{ minWidth: '140px' }}
        >
          {loading.image ? (
            <div className="spinner" style={{ width: '16px', height: '16px', borderWidth: '2px' }}></div>
          ) : (
            <>
              <span>🎨</span>
              Generate Image
            </>
          )}
        </button>

        <button
          onClick={handleGenerateTags}
          disabled={loading.tags || disabled}
          className="btn btn-ai"
          style={{ minWidth: '140px' }}
        >
          {loading.tags ? (
            <div className="spinner" style={{ width: '16px', height: '16px', borderWidth: '2px' }}></div>
          ) : (
            <>
              <span>🏷️</span>
              Generate Tags
            </>
          )}
        </button>

        <button
          onClick={handleImproveWriting}
          disabled={loading.improve || disabled}
          className="btn btn-ai"
          style={{ minWidth: '140px' }}
        >
          {loading.improve ? (
            <div className="spinner" style={{ width: '16px', height: '16px', borderWidth: '2px' }}></div>
          ) : (
            <>
              <span>✨</span>
              Improve Writing
            </>
          )}
        </button>

        <button
          onClick={handleGenerateSummary}
          disabled={loading.summary || disabled}
          className="btn btn-ai"
          style={{ minWidth: '140px' }}
        >
          {loading.summary ? (
            <div className="spinner" style={{ width: '16px', height: '16px', borderWidth: '2px' }}></div>
          ) : (
            <>
              <span>📋</span>
              Add Summary
            </>
          )}
        </button>
      </div>

      <div style={{ 
        marginTop: '16px', 
        fontSize: '14px', 
        opacity: 0.8,
        fontStyle: 'italic'
      }}>
        💡 AI features help enhance your writing with professional suggestions and creative ideas.
      </div>
    </div>
  );
};

export default AIFeatures;
