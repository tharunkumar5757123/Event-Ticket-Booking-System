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
  const [showPassword, setShowPassword] = useState(false);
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
      const message = err.response?.data?.error
        || (err.code === 'ERR_NETWORK'
          ? 'Cannot reach the API server. Make sure the backend is running.'
          : 'Unable to authenticate');
      setError(message);
      showToast(message, 'error');
    } finally {
      setBusy(false);
    }
  }

  const passwordStrength = form.password.length >= 10 ? 'Strong' : form.password.length >= 6 ? 'Good' : 'Too short';

  return (
    <main className="mx-auto max-w-6xl px-5 py-8 sm:py-12">
      <div className="reveal grid overflow-hidden rounded-[2.5rem] border border-white bg-white shadow-soft lg:grid-cols-[1.05fr_0.95fr]">
        <section className="relative hidden overflow-hidden bg-ink p-14 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="float-slow absolute -right-28 -top-28 h-96 w-96 rounded-full bg-violet/40 blur-3xl"></div>
          <div className="float-slow absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-coral/25 blur-3xl" style={{ animationDelay: '-3s' }}></div>
          <div className="relative">
            <p className="eyebrow text-orange-300">Gather membership</p>
            <h2 className="mt-5 text-5xl font-black leading-[1.05] tracking-tight">Your next great story starts here.</h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-stone-300">Save favorite experiences, book in seconds, and keep every ticket in one beautiful place.</p>
          </div>
          <div className="relative grid grid-cols-3 gap-3">
            {[
              ['12K+', 'happy guests'],
              ['240+', 'live events'],
              ['4.9', 'guest rating']
            ].map(([value, label]) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
                <p className="text-xl font-black">{value}</p>
                <p className="mt-1 text-xs text-stone-300">{label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="p-6 sm:p-10 lg:p-14">
          <p className="eyebrow mb-3">{mode === 'login' ? 'Welcome back' : 'Start your journey'}</p>
          <h1 className="text-4xl font-black tracking-tight sm:text-5xl">{mode === 'login' ? 'Sign in.' : 'Create account.'}</h1>
          <p className="mt-3 text-stone-500">{mode === 'login' ? 'Pick up where you left off.' : 'Join Gather in less than a minute.'}</p>

          <div className="my-8 grid grid-cols-2 rounded-2xl bg-stone-100 p-1">
            {['login', 'register'].map((item) => (
              <button
                type="button"
                key={item}
                onClick={() => { setMode(item); setError(''); }}
                className={`rounded-xl py-3 font-bold transition ${mode === item ? 'bg-white text-ink shadow-sm' : 'text-stone-500 hover:text-ink'}`}
              >
                {item === 'login' ? 'Log in' : 'Register'}    //Register AND Log in are both buttons that allow users to switch between the login and registration modes on the authentication page. The button's appearance changes based on the current mode, providing visual feedback to the user about which mode is active.
              </button>
            ))}
          </div>

          <form onSubmit={submit} className="space-y-5">
            {mode === 'register' && (
              <div>
                <label className="label" htmlFor="name">Full name</label>
                <input id="name" autoComplete="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
            )}
            <div>
              <label className="label" htmlFor="email">Email address</label>
              <input id="email" type="email" autoComplete="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <div>
              <label className="label" htmlFor="password">Password</label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  required
                  minLength="6"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="pr-20"
                />
                <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-stone-500" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? 'HIDE' : 'SHOW'}
                </button>
              </div>
              {mode === 'register' && form.password && (
                <div className="mt-2 flex items-center gap-2">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-stone-100">
                    <div className={`h-full rounded-full ${form.password.length >= 10 ? 'w-full bg-emerald-500' : form.password.length >= 6 ? 'w-2/3 bg-amber-400' : 'w-1/3 bg-red-400'}`}></div>
                  </div>
                  <span className="text-xs font-semibold text-stone-500">{passwordStrength}</span>
                </div>
              )}
            </div>
            {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">{error}</p>}
            <button className="btn-accent w-full py-4" disabled={busy}>
              {busy ? 'Please wait...' : mode === 'login' ? 'Sign in to Gather' : 'Create my account'}
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-stone-500">
            {mode === 'login' ? 'New to Gather?' : 'Already have an account?'}{' '}
            <button type="button" className="font-bold text-violet hover:text-coral" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
              {mode === 'login' ? 'Create an account' : 'Sign in'}
            </button>
          </p>
        </section>
      </div>
    </main>
  );
}

