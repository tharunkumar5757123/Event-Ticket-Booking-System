import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { auth, logout } = useAuth();
  const linkClass = ({ isActive }) => isActive
    ? 'font-bold text-ink'
    : 'font-semibold text-stone-500 transition hover:text-ink';
  return (
    <nav className="sticky top-0 z-50 border-b border-stone-200/70 bg-[#f7f7f5]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link to="/" className="flex items-center gap-2 text-xl font-black tracking-[-0.04em] text-ink">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-ink text-sm text-white">G</span>
          GATHER<span className="text-coral">.</span>
        </Link>
        <div className="hidden items-center gap-7 text-sm md:flex">
          <NavLink to="/" className={linkClass}>Discover</NavLink>
          {auth && <NavLink to="/bookings" className={linkClass}>My bookings</NavLink>}
          {auth?.role === 'admin' && <NavLink to="/admin" className={linkClass}>Admin</NavLink>}
        </div>
        <div className="flex items-center gap-3 text-sm">
          {auth ? (
            <>
              <span className="hidden rounded-full border border-stone-200 bg-white px-4 py-2 text-stone-600 md:inline">{auth.name}</span>
              <button className="rounded-xl px-3 py-2 font-bold text-stone-500 transition hover:bg-white hover:text-ink" onClick={logout}>Log out</button>
            </>
          ) : (
            <NavLink to="/auth" className="rounded-xl bg-ink px-5 py-2.5 font-bold text-white transition hover:-translate-y-0.5 hover:bg-violet">
              Sign in
            </NavLink>
          )}
        </div>
      </div>
    </nav>
  );
}

