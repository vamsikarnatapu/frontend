import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { signup, login } from './authSlice';
import { useNavigate } from 'react-router-dom';

const AuthForm = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        await dispatch(login(formData)).unwrap();
      } else {
        await dispatch(signup(formData)).unwrap();
      }
      navigate('/');
    } catch (err) {
      console.error('Auth error:', err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div style={{
      maxWidth: '400px',
      margin: '0 auto',
      padding: '48px 0'
    }}>
      <div className="card animate-fade-in-up" style={{
        padding: '48px 40px',
        textAlign: 'center',
        border: 'none',
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
        borderRadius: '20px'
      }}>
        <h1 style={{
          fontSize: '32px',
          marginBottom: '8px',
          color: 'var(--medium-text)',
          background: 'var(--gradient-primary)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          {isLogin ? 'Welcome back.' : 'Join Medium.'}
        </h1>
        
        <p style={{
          fontSize: '16px',
          color: 'var(--medium-text-light)',
          marginBottom: '32px'
        }}>
          {isLogin ? 'Sign in to your account' : 'Start writing and sharing your stories'}
        </p>

        {error && (
          <div style={{
            background: 'rgba(239, 68, 68, 0.1)',
            color: '#dc2626',
            padding: '12px 16px',
            borderRadius: '12px',
            marginBottom: '24px',
            fontSize: '14px',
            border: '1px solid rgba(239, 68, 68, 0.2)'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div style={{ marginBottom: '20px' }}>
              <input
                type="text"
                name="name"
                placeholder="Full name"
                value={formData.name}
                onChange={handleChange}
                required={!isLogin}
                style={{
                  width: '100%',
                  fontSize: '16px',
                  padding: '16px',
                  border: '2px solid var(--medium-border)',
                  borderRadius: '12px',
                  background: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(10px)',
                  transition: 'all 0.3s ease'
                }}
              />
            </div>
          )}
          
          <div style={{ marginBottom: '20px' }}>
            <input
              type="email"
              name="email"
              placeholder="Email address"
              value={formData.email}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                fontSize: '16px',
                padding: '16px',
                border: '2px solid var(--medium-border)',
                borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.3s ease'
              }}
            />
          </div>
          
          <div style={{ marginBottom: '32px' }}>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                fontSize: '16px',
                padding: '16px',
                border: '2px solid var(--medium-border)',
                borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.3s ease'
              }}
            />
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary"
            style={{
              width: '100%',
              fontSize: '16px',
              padding: '16px',
              fontWeight: '600',
              marginBottom: '24px',
              borderRadius: '12px'
            }}
          >
            {loading ? (
              <>
                <div className="spinner" style={{ width: '16px', height: '16px', borderWidth: '2px' }}></div>
                {isLogin ? 'Signing In...' : 'Creating Account...'}
              </>
            ) : (
              isLogin ? 'Sign In' : 'Sign Up'
            )}
          </button>
        </form>

        <div style={{
          borderTop: '1px solid var(--medium-border)',
          paddingTop: '24px',
          fontSize: '14px',
          color: 'var(--medium-text-light)'
        }}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setFormData({ name: '', email: '', password: '' });
            }}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--vibrant-purple)',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '600',
              textDecoration: 'underline',
              transition: 'color 0.3s ease'
            }}
          >
            {isLogin ? 'Sign up' : 'Sign in'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;
