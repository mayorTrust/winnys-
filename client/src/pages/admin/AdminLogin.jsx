import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Lock, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { WinnysLogo } from '../../assets/icons/WinnysLogo';
import { Button } from '../../components/buttons/Button';

export function AdminLogin() {
  useDocumentTitle({ title: 'Administrator Login' });
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(email.trim(), password);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.message || 'Authentication failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-winnys-ivory px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-winnys-border bg-white p-8 sm:p-10 shadow-card">
        <div className="text-center">
          <div className="flex justify-center">
            <WinnysLogo showSubtitle />
          </div>
          <h1 className="mt-6 font-display text-2xl font-bold text-winnys-charcoal">
            Administrator Sign In
          </h1>
          <p className="mt-1.5 text-sm text-winnys-muted">
            Restricted access for authorized WINNYS personnel.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-winnys-red/30 bg-winnys-red-soft p-3 text-sm text-winnys-red">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label htmlFor="admin-email" className="label-winnys">Email Address</label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@winnys.ng"
              className="input-winnys"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="label-winnys">Password</label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter administrator password"
              className="input-winnys"
            />
          </div>

          <Button type="submit" size="lg" disabled={submitting} className="mt-2 w-full">
            <Lock className="h-4 w-4" />
            <span>{submitting ? 'Signing In...' : 'Sign In to Dashboard'}</span>
          </Button>
        </form>
      </div>
    </div>
  );
}
