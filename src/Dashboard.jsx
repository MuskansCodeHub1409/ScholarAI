import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext.jsx';
import './Auth.css';

export default function Dashboard() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const features = [
    'Smart Scholarships Matching',
    'Smart Deadline Tracker',
    'AI Document Readiness Checker',
    'Multilingual AI Chatbot',
    'Eligibility Checker'
  ];

  async function handleLogout() {
    try {
      await logout();
      navigate('/login', { replace: true });
    } catch {
      setError('Logout failed. Please try again.');
    }
  }

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="auth-page">
      <div
        className="auth-card"
        style={{ width: '100%', maxWidth: '850px' }}
      >
        <h1>🎓 ScholarAI Dashboard</h1>

        <h2>
          Welcome, {currentUser.displayName || 'Student'}!
        </h2>

        <p>{currentUser.email}</p>

        <p>
          Your scholarship journey starts here.
        </p>
        <button
        onClick={() => navigate('/student-profile')}
        style={{
            width: '100%',
            padding: '15px',
            marginTop: '20px',
            borderRadius: '12px',
            background: 'linear-gradient(90deg, #7c3aed, #9333ea)',
            color: 'white',
            border: 'none',
            fontWeight: '600',
            cursor: 'pointer'
        }}
        >
        Complete Your Profile
        </button>
        <div style={{
          display: 'grid',
          gridTemplateColumns:
            'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '16px',
          margin: '25px 0'
        }}>
          {features.map((feature) => (
            <button
              key={feature}
             
onClick={() => navigate(
  feature === 'Smart Scholarships Matching'
    ? '/scholarships'
    : feature === 'Smart Deadline Tracker'
    ? '/deadline-tracker'
    : feature === 'AI Document Readiness Checker'
    ? '/document-readiness'
    : feature === 'Multilingual AI Chatbot'
    ? '/chatbot'
   : feature === 'Eligibility Checker'
? '/eligibility-checker'
: '/#features'
)}

              style={{
                padding: '22px',
                borderRadius: '12px',
                background: '#252052',
                border: '1px solid #8b5cf6',
                color: 'white',
                cursor: 'pointer'
              }}
            >
              {feature}
            </button>
          ))}
        </div>

        {error && <p role="alert">{error}</p>}

        <button
  onClick={() => navigate('/')}
  style={{
    background: '#4338ca',
    color: '#ffffff',
    padding: '12px 24px',
    borderRadius: '10px',
    border: 'none',
    fontWeight: 'bold',
    cursor: 'pointer',
    margin: '10px'
  }}
>
  Back to Homepage
</button>

<button
  onClick={handleLogout}
  style={{
    background: '#b91c1c',
    color: '#ffffff',
    padding: '12px 24px',
    borderRadius: '10px',
    border: 'none',
    fontWeight: 'bold',
    cursor: 'pointer',
    margin: '10px'
  }}
>
  Logout
</button>
      </div>
    </div>
  );
}