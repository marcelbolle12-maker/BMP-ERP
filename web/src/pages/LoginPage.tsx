import { FormEvent, useState } from 'react';

type Props = {
  onLogin: (email: string, password: string) => Promise<void>;
  error?: string;
};

export function LoginPage({ onLogin, error }: Props) {
  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('admin123');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onLogin(email, password);
    } finally {
      setLoading(false);
    }
  };

  // Minimal sign-in form; credentials are seeded in the backend for demo purposes.
  return (
    <div style={{ display: 'grid', placeItems: 'center', minHeight: '100vh', background: '#0f172a' }}>
      <div className="panel" style={{ width: 380 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div className="pill" style={{ background: '#e0f2fe', color: '#0369a1', display: 'inline-block' }}>
              BMP ERP
            </div>
            <h2 style={{ margin: '8px 0 4px' }}>Sign in</h2>
            <div className="muted">Access the ERP modules</div>
          </div>
        </div>
        <form className="stack" onSubmit={handleSubmit}>
          <div>
            <label className="muted">Email</label>
            <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
          </div>
          <div>
            <label className="muted">Password</label>
            <input
              className="input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              required
            />
          </div>
          {error ? (
            <div style={{ color: '#dc2626', fontWeight: 600, fontSize: 14, background: '#fef2f2', padding: 10, borderRadius: 10 }}>
              {error}
            </div>
          ) : null}
          <button type="submit" className="btn primary" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
        <div className="muted" style={{ fontSize: 12 }}>
          Uses JWT auth; credentials are seeded via backend.
        </div>
      </div>
    </div>
  );
}
