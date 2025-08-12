import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from './features/auth/authSlice';
import ArticleFeed from './features/articles/ArticleFeed';
import ArticlePage from './features/articles/ArticlePage';
import CreateEditArticle from './features/articles/CreateEditArticle';
import ProfilePage from './features/profile/ProfilePage';
import AuthForm from './features/auth/AuthForm';
import './App.css';

// Navbar Component
const Navbar = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <nav style={{
      background: 'rgba(255, 255, 255, 0.95)',
      borderBottom: '1px solid var(--glass-border)',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      backdropFilter: 'blur(10px)',
      boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
    }}>
      <div className="container" style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        height: '64px'
      }}>
        <Link to="/" style={{ 
          textDecoration: 'none',
          fontSize: '24px',
          fontWeight: '700',
          background: 'var(--gradient-primary)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          fontFamily: 'Charter, Georgia, serif'
        }}>
          Medium Clone
        </Link>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {user ? (
            <>
              <Link to="/" className="btn btn-secondary" style={{ textDecoration: 'none' }}>
                🏠 Home
              </Link>
              <Link to="/profile" className="btn btn-secondary" style={{ textDecoration: 'none' }}>
                👤 Profile
              </Link>
              <button onClick={handleLogout} className="btn btn-secondary">
                🚪 Logout
              </button>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px',
                padding: '8px 12px',
                background: 'var(--gradient-primary)',
                borderRadius: '20px',
                fontSize: '14px',
                color: 'white',
                fontWeight: '600',
                boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)'
              }}>
                <div style={{ 
                  width: '24px', 
                  height: '24px', 
                  borderRadius: '50%', 
                  background: 'rgba(255, 255, 255, 0.2)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  color: 'white',
                  fontWeight: '600',
                  fontSize: '12px'
                }}>
                  {user.name?.[0]?.toUpperCase() || user.email?.[0]?.toUpperCase()}
                </div>
                <span>{user.name || user.email}</span>
              </div>
            </>
          ) : (
            <>
              <Link to="/auth" className="btn btn-secondary" style={{ textDecoration: 'none' }}>
                🔑 Sign In
              </Link>
              <Link to="/auth" className="btn btn-primary" style={{ textDecoration: 'none' }}>
                ✨ Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  if (!user) {
    navigate('/auth');
    return null;
  }

  return children;
};

// Main App Component
const App = () => {
  return (
    <Router>
      <div style={{ 
        minHeight: '100vh',
        background: 'var(--gradient-primary)',
        position: 'relative'
      }}>
        {/* Background Pattern */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          pointerEvents: 'none'
        }} />
        
        <Navbar />
        <main style={{ 
          padding: '32px 0',
          minHeight: 'calc(100vh - 64px)',
          position: 'relative',
          zIndex: 1
        }}>
          <div className="container">
            <Routes>
              <Route path="/" element={<ArticleFeed />} />
              <Route path="/article/:id" element={<ArticlePage />} />
              <Route path="/editor" element={
                <ProtectedRoute>
                  <CreateEditArticle />
                </ProtectedRoute>
              } />
              <Route path="/profile" element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              } />
              <Route path="/auth" element={<AuthForm />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
};

export default App;
