import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';

export default function AuthPage() {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useToast();

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const response = await api.post(`/auth/${mode}`, form);
      login(response.data);
      showToast(mode === 'login' ? 'Welcome back!' : 'Your account is ready!');
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Unable to authenticate');
      showToast(err.response?.data?.error || 'Unable to authenticate', 'error');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto max-w-md px-5 py-16">
      <div className="card border-stone-100">
        <p className="eyebrow mb-3">Your next experience</p>
        <h1 className="mb-2 text-4xl font-black tracking-tight">{mode === 'login' ? 'Welcome back.' : 'Join Gather.'}</h1>
        <p className="mb-8 text-stone-500">{mode === 'login' ? 'Sign in to book your next experience.' : 'Join Gather and discover something unforgettable.'}</p>
        <div className="mb-6 grid grid-cols-2 rounded-xl bg-stone-100 p-1">
          {['login', 'register'].map((item) => (
            <button key={item} onClick={() => setMode(item)} className={`rounded-lg py-2 font-semibold ${mode === item ? 'bg-white shadow' : ''}`}>
              {item === 'login' ? 'Log in' : 'Register'}
            </button>
          ))}
        </div>
        <form onSubmit={submit} className="space-y-5">
          {mode === 'register' && (
            <div><label className="label" htmlFor="name">Name</label><input id="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          )}
          <div><label className="label" htmlFor="email">Email</label><input id="email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
          <div><label className="label" htmlFor="password">Password</label><input id="password" type="password" required minLength="6" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>
          {error && <p role="alert" className="text-sm font-semibold text-red-600">{error}</p>}
          <button className="btn-accent w-full" disabled={busy}>{busy ? 'Please wait...' : mode === 'login' ? 'Log in' : 'Create account'}</button>
        </form>
      </div>
    </main>
  );
}

