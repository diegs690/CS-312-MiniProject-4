import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Signin() {
  const [form, setForm] = useState({ user_id: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const nav = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form);
      if (!localStorage.getItem('token')) throw new Error('Token not stored');
      nav('/');
    } catch (err) {
      const msg = err?.response?.data?.error || err.message || 'Signin failed';
      alert(`Signin error: ${msg}`);
      console.error('[Signin]', err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card stack">
      <h2>Sign in</h2>
      <form className="stack" onSubmit={onSubmit}>
        <input className="input" placeholder="User ID"
               value={form.user_id}
               onChange={(e)=>setForm({...form, user_id:e.target.value})}
               required />
        <input className="input" type="password" placeholder="Password"
               value={form.password}
               onChange={(e)=>setForm({...form, password:e.target.value})}
               required />
        <button className="btn" type="submit" disabled={loading}>
          {loading ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
      <div className="meta">
        Don’t have an account? <Link to="/signup">Create one</Link>
      </div>
    </div>
  );
}
