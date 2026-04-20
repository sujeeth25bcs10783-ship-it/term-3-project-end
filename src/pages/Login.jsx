import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import LoadingSpinner from '../components/LoadingSpinner';

const Login = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login, signup } = useAuth();

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isSignUp) await signup(email, password, displayName);
      else await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [email, password, displayName, isSignUp, login, signup, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[var(--color-app-bg)]">
      <div className="w-full max-w-[380px] animate-fade-in">
        
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded bg-[var(--color-primary)] flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">M</div>
          <h1 className="text-2xl font-bold text-[var(--color-text-main)] tracking-tight mb-1">Welcome to MindVault</h1>
          <p className="text-sm text-[var(--color-text-secondary)]">Sign in to your account to continue</p>
        </div>

        <div className="premium-card p-6 sm:p-8">
          {error && (
            <div className="mb-6 p-3 rounded-lg bg-[var(--color-danger)]/10 border border-[var(--color-danger)]/20 text-[var(--color-danger)] text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <div>
                <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1.5 uppercase tracking-wider">Display Name</label>
                <input
                  type="text" value={displayName} onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full px-4 py-2.5 text-sm" placeholder="John Doe"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1.5 uppercase tracking-wider">Email Address</label>
              <input
                type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                required className="w-full px-4 py-2.5 text-sm" placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1.5 uppercase tracking-wider">Password</label>
              <input
                type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                required minLength={6} className="w-full px-4 py-2.5 text-sm" placeholder="••••••••"
              />
            </div>

            <button
              type="submit" disabled={loading}
              className="w-full mt-6 py-2.5 rounded-lg bg-[var(--color-text-main)] text-[var(--color-app-bg)] text-sm font-semibold hover:bg-gray-200 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? <LoadingSpinner size="sm" /> : isSignUp ? 'Create Account' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button 
              type="button" onClick={() => { setIsSignUp(!isSignUp); setError(''); }}
              className="text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-text-main)] transition-colors"
            >
              {isSignUp ? 'Already have an account? Sign In' : 'Need an account? Sign Up'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
