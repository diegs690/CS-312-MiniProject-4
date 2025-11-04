import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Signup() {
  const [form, setForm] = useState({
    user_id: '',
    password: '',
    name: '',
    age: '',
    occupation: '',
    city: ''
  });
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const nav = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...form,
        age: form.age ? Number(form.age) : undefined
      };
      await signup(payload);
      if (!localStorage.getItem('token')) throw new Error('Token not stored');
      nav('/');
    } catch (err) {
      const msg = err?.response?.data?.error || err.message || 'Signup failed';
      alert(`Signup error: ${msg}`);
      console.error('[Signup]', err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card stack">
      <h2>Sign up</h2>
      <form className="stack" onSubmit={onSubmit}>
        <input className="input" placeholder="User ID"
               value={form.user_id}
               onChange={(e)=>setForm({...form, user_id:e.target.value})}
               required />
        <input className="input" type="password" placeholder="Password"
               value={form.password}
               onChange={(e)=>setForm({...form, password:e.target.value})}
               required />
        <input className="input" placeholder="Name"
               value={form.name}
               onChange={(e)=>setForm({...form, name:e.target.value})} />
        <div className="row">
          <input className="input" placeholder="Age"
                 value={form.age}
                 onChange={(e)=>setForm({...form, age:e.target.value})} />
          <input className="input" placeholder="Occupation"
                 value={form.occupation}
                 onChange={(e)=>setForm({...form, occupation:e.target.value})} />
          <input className="input" placeholder="City"
                 value={form.city}
                 onChange={(e)=>setForm({...form, city:e.target.value})} />
        </div>
        <button className="btn" type="submit" disabled={loading}>
          {loading ? 'Creating…' : 'Create account'}
        </button>
      </form>
      <div className="meta">
        Already have an account? <Link to="/signin">Sign in</Link>
      </div>
    </div>
  );
}
