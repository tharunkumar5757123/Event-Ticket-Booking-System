import { Link, NavLink } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { auth, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const linkClass = ({ isActive }) => isActive
    ? 'font-bold text-ink'
    : 'font-semibold text-stone-500 transition hover:text-ink';
  return (
    <nav className="sticky top-0 z-50 border-b border-stone-200/70 bg-[#f7f7f5]/92 backdrop-blur-xl">
      <div className="bg-ink px-5 py-2 text-center text-[11px] font-bold tracking-wide text-white">
        <span className="text-orange-300">NEW</span> Instant confirmation on every booking
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link to="/" className="flex items-center gap-2 text-xl font-black tracking-[-0.04em] text-ink">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-ink text-sm text-white">G</span>
          GATHER<span className="text-coral">.</span>
        </Link>
        <div className="hidden items-center gap-7 text-sm lg:flex">
          <NavLink to="/" className={linkClass}>Discover</NavLink>
          {auth && <NavLink to="/bookings" className={linkClass}>My bookings</NavLink>}
          {auth?.role === 'admin' && <NavLink to="/admin" className={linkClass}>Admin</NavLink>}
        </div>
        <div className="flex items-center gap-3 text-sm">
          {auth ? (
            <>
              <span className="hidden rounded-full border border-stone-200 bg-white px-4 py-2 text-stone-600 lg:inline">{auth.name}</span>
              <button className="rounded-xl px-3 py-2 font-bold text-stone-500 transition hover:bg-white hover:text-ink" onClick={logout}>Log out</button>
            </>
          ) : (
            <NavLink to="/auth" className="rounded-xl bg-ink px-5 py-2.5 font-bold text-white transition hover:-translate-y-0.5 hover:bg-violet">
              Sign in
            </NavLink>
          )}
          <button
            aria-label="Toggle menu"
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 bg-white text-xl lg:hidden"
            onClick={() => setOpen(!open)}
          >
            {open ? '×' : '☰'}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-stone-200 bg-white px-5 py-4 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            <NavLink to="/" onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 font-bold hover:bg-stone-100">Discover</NavLink>
            {auth && <NavLink to="/bookings" onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 font-bold hover:bg-stone-100">My bookings</NavLink>}
            {auth?.role === 'admin' && <NavLink to="/admin" onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 font-bold hover:bg-stone-100">Admin</NavLink>}
          </div>
        </div>
      )}
    </nav>
  );
}

