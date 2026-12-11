import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { auth, logout } = useAuth();
  const linkClass = ({ isActive }) => isActive ? 'font-semibold text-coral' : 'text-stone-600 hover:text-ink';
  return (
    <nav className="sticky top-0 z-50 border-b border-white/70 bg-cream/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link to="/" className="text-xl font-black tracking-[-0.04em]">GATHER<span className="text-coral">.</span></Link>
        <div className="flex items-center gap-3 text-sm sm:gap-6">
          <NavLink to="/" className={linkClass}>Events</NavLink>
          {auth && <NavLink to="/bookings" className={`${linkClass({ isActive: false })} hidden sm:inline`}>My bookings</NavLink>}
          {auth?.role === 'admin' && <NavLink to="/admin" className={linkClass}>Admin</NavLink>}
          {auth ? (
            <>
              <span className="hidden rounded-full bg-white px-4 py-2 text-stone-500 shadow-sm md:inline">{auth.name}</span>
              <button className="font-semibold" onClick={logout}>Log out</button>
            </>
          ) : <NavLink to="/auth" className="btn-accent py-2.5">Join</NavLink>}
        </div>
      </div>
    </nav>
  );
}

