import { useEffect, useState } from 'react';
import api from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { Link } from 'react-router-dom';

const categoryThemes = {
  concert: { icon: '♫', from: 'from-violet', to: 'to-fuchsia-500', label: 'Concert' },
  conference: { icon: '✦', from: 'from-blue-500', to: 'to-cyan-400', label: 'Conference' },
  sports: { icon: '●', from: 'from-orange-500', to: 'to-rose-500', label: 'Sports' },
  theatre: { icon: '◆', from: 'from-emerald-500', to: 'to-teal-400', label: 'Theatre' }
};

function EventSkeleton() {
  return (
    <div className="card">
      <div className="shimmer h-40 rounded-3xl bg-stone-100"></div>
      <div className="mt-5 h-4 w-20 rounded-full bg-stone-100"></div>
      <div className="mt-4 h-7 w-3/4 rounded-lg bg-stone-100"></div>
      <div className="mt-3 h-4 w-1/2 rounded-lg bg-stone-100"></div>
      <div className="shimmer mt-8 h-12 rounded-2xl bg-stone-100"></div>
    </div>
  );
}

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [filters, setFilters] = useState({ name: '', category: '', from: '', maxPrice: '' });
  const [tickets, setTickets] = useState({});
  const [loading, setLoading] = useState(true);
  const { auth } = useAuth();
  const { showToast } = useToast();

  async function load() {
    setLoading(true);
    try {
      const response = await api.get('/events/search', { params: filters });
      setEvents(response.data);
    } catch {
      showToast('Unable to load events', 'error');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function book(event) {
    if (!auth) return showToast('Please log in to book tickets', 'error');
    try {
      await api.post(`/events/${event._id}/book`, { tickets: Number(tickets[event._id] || 1) });
      showToast('Tickets booked successfully!');
      load();
    } catch (error) {
      showToast(error.response?.data?.error || 'Booking failed', 'error');
    }
  }

  return (
    <main className="mx-auto max-w-7xl px-5 py-8 sm:py-12">
      <section className="reveal relative mb-12 overflow-hidden rounded-[2.5rem] bg-ink px-8 py-14 text-white shadow-soft sm:px-14 sm:py-20">
        <div className="float-slow absolute -right-24 -top-24 h-80 w-80 rounded-full bg-violet/40 blur-3xl"></div>
        <div className="float-slow absolute -bottom-28 left-1/3 h-72 w-72 rounded-full bg-coral/20 blur-3xl" style={{ animationDelay: '-3s' }}></div>
        <div className="relative max-w-3xl">
          <p className="reveal reveal-delay-1 eyebrow mb-5 text-orange-300">Live experiences await</p>
          <h1 className="reveal reveal-delay-2 text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl">Make plans worth <span className="text-coral">remembering.</span></h1>
          <p className="reveal reveal-delay-3 mt-6 max-w-xl text-lg leading-relaxed text-stone-300">Discover remarkable concerts, conferences, sports and theatre — then secure your place in one tap.</p>
        </div>
      </section>
      <div className="reveal reveal-delay-2 glass mb-12 rounded-[2rem] p-4 shadow-soft">
        <div className="mb-3 flex items-center justify-between px-2">
          <div>
            <p className="eyebrow">Find your moment</p>
            <h2 className="mt-1 text-xl font-black">Explore upcoming events</h2>
          </div>
          <span className="hidden text-sm text-stone-500 sm:block">{events.length} experiences found</span>
        </div>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto]">
          <input aria-label="Search events" placeholder="Search event or venue..." value={filters.name} onChange={(e) => setFilters({ ...filters, name: e.target.value })} />
          <select aria-label="Category" value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value })}>
            <option value="">All categories</option>
            {Object.keys(categoryThemes).map((item) => <option key={item} value={item}>{categoryThemes[item].label}</option>)}
          </select>
          <input aria-label="From date" type="date" value={filters.from} onChange={(e) => setFilters({ ...filters, from: e.target.value })} />
          <input aria-label="Maximum price" type="number" min="0" placeholder="Max price" value={filters.maxPrice} onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })} />
          <button className="btn-accent" onClick={load}>Search</button>
        </div>
      </div>
      {loading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => <EventSkeleton key={item} />)}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event, index) => {
            const theme = categoryThemes[event.category] || categoryThemes.concert;
            const date = new Date(event.date);
            return (
            <article className="reveal card group flex flex-col overflow-hidden p-0 hover:-translate-y-2 hover:shadow-soft" style={{ animationDelay: `${index * 90}ms` }} key={event._id}>
              <div className={`gradient-flow relative h-44 overflow-hidden bg-gradient-to-br ${theme.from} ${theme.to}`}>
                {event.imageUrl && (
                  <img
                    src={event.imageUrl}
                    alt={event.name}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent"></div>
                <div className="float-slow absolute -right-10 -top-10 h-40 w-40 rounded-full border-[30px] border-white/10"></div>
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                  <span className="text-5xl font-black opacity-90">{theme.icon}</span>
                  <span className="rounded-full bg-black/20 px-3 py-1 text-xs font-bold uppercase backdrop-blur-md">{theme.label}</span>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm font-bold text-coral">{date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                  <span className="text-xl font-black">${event.price}</span>
                </div>
                <Link to={`/events/${event._id}`} className="text-2xl font-black tracking-tight hover:text-violet">{event.name}</Link>
                <p className="mt-2 text-sm text-stone-500">{event.venue}</p>
                <p className="mt-1 text-sm text-stone-400">{date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</p>
                <div className="mt-5 flex items-center justify-between">
                  <p className="text-sm font-semibold">{event.availableSeats} seats</p>
                  {event.availableSeats < 20 && <span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-bold text-rose-600">Selling fast</span>}
                </div>
                <div className="mt-auto flex gap-3 pt-6">
                  <input aria-label={`Tickets for ${event.name}`} type="number" min="1" max={event.availableSeats} value={tickets[event._id] || 1} onChange={(e) => setTickets({ ...tickets, [event._id]: e.target.value })} />
                  <button className="btn-accent" disabled={event.availableSeats < 1} onClick={() => book(event)}>Book</button>
                </div>
              </div>
            </article>
            );
          })}
          {!events.length && (
            <div className="card col-span-full py-16 text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet/10 text-3xl text-violet">⌕</div>
              <h3 className="text-2xl font-black">No events found</h3>
              <p className="mt-2 text-stone-500">Try a broader search or clear your filters.</p>
              <button className="btn mt-6" onClick={() => { setFilters({ name: '', category: '', from: '', maxPrice: '' }); }}>Clear filters</button>
            </div>
          )}
        </div>
      )}
    </main>
  );
}

