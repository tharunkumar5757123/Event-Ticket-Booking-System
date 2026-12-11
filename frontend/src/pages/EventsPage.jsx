import { useEffect, useState } from 'react';
import api from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import EventCard from '../components/EventCard.jsx';

const categories = [
  { value: '', label: 'All events', icon: '✦' },
  { value: 'concert', label: 'Concerts', icon: '♫' },
  { value: 'conference', label: 'Conferences', icon: '◆' },
  { value: 'sports', label: 'Sports', icon: '●' },
  { value: 'theatre', label: 'Theatre', icon: '▲' }
];

function EventSkeleton() {
  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white">
      <div className="shimmer h-52 bg-stone-100"></div>
      <div className="p-5">
        <div className="h-5 w-3/4 rounded bg-stone-100"></div>
        <div className="mt-3 h-4 w-1/2 rounded bg-stone-100"></div>
        <div className="mt-6 h-12 rounded-xl bg-stone-100"></div>
      </div>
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

  async function load(nextFilters = filters) {
    setLoading(true);
    try {
      const response = await api.get('/events/search', { params: nextFilters });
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
      await api.post(`/events/${event._id}/book`, {
        tickets: Number(tickets[event._id] || 1)
      });
      showToast('Tickets booked successfully!');
      load();
    } catch (error) {
      showToast(error.response?.data?.error || 'Booking failed', 'error');
    }
  }

  function selectCategory(value) {
    const next = { ...filters, category: value };
    setFilters(next);
    load(next);
  }

  function clearFilters() {
    const next = { name: '', category: '', from: '', maxPrice: '' };
    setFilters(next);
    load(next);
  }

  return (
    <main className="min-h-screen bg-[#f7f7f5]">
      <section className="mx-auto max-w-7xl px-5 pb-10 pt-6 sm:pt-10">
        <div className="reveal relative overflow-hidden rounded-[2.25rem] bg-[#111827] shadow-[0_30px_80px_rgba(17,24,39,.18)]">
          <div className="grid min-h-[520px] lg:grid-cols-[1.08fr_.92fr]">
            <div className="relative z-10 flex flex-col justify-center px-7 py-14 sm:px-12 lg:px-16">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-coral"></span>
                <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-orange-300">Curated live experiences</span>
              </div>
              <h1 className="max-w-2xl text-5xl font-black leading-[.96] tracking-[-0.045em] text-white sm:text-6xl lg:text-7xl">
                Find your next <span className="text-coral">great story.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-stone-300 sm:text-lg">
                Discover unforgettable concerts, conferences, sports and theatre — all in one beautifully simple place.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#events" className="rounded-xl bg-coral px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_30px_rgba(255,92,69,.28)] transition hover:-translate-y-1 hover:bg-orange-600">
                  Explore events
                </a>
                <span className="flex items-center rounded-xl border border-white/15 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur">
                  <span className="mr-2 text-amber-300">★</span> 4.9 guest rating
                </span>
              </div>
            </div>

            <div className="relative min-h-[320px] lg:min-h-full">
              <img
                src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1400&q=90"
                alt="Live concert audience"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#111827] via-[#111827]/20 to-transparent lg:block"></div>
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/20 bg-white/15 p-4 text-white backdrop-blur-xl sm:left-auto sm:w-72">
                <p className="text-xs font-bold uppercase tracking-wider text-orange-200">This weekend</p>
                <p className="mt-1 text-lg font-black">Neon Skyline Live</p>
                <p className="mt-1 text-sm text-stone-200">Aurora Arena · From $79</p>
              </div>
            </div>
          </div>

          <div className="relative z-20 mx-5 -mb-8 translate-y-8 rounded-2xl border border-white/70 bg-white p-4 shadow-[0_20px_60px_rgba(17,24,39,.16)] sm:mx-8 lg:mx-12">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_auto]">
              <input aria-label="Search events" placeholder="Search event or venue" value={filters.name} onChange={(e) => setFilters({ ...filters, name: e.target.value })} />
              <select aria-label="Category" value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value })}>
                {categories.map((category) => <option key={category.value} value={category.value}>{category.label}</option>)}
              </select>
              <input aria-label="From date" type="date" value={filters.from} onChange={(e) => setFilters({ ...filters, from: e.target.value })} />
              <input aria-label="Maximum price" type="number" min="0" placeholder="Max price" value={filters.maxPrice} onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })} />
              <button className="rounded-xl bg-coral px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-600" onClick={() => load()}>
                Search
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="events" className="mx-auto max-w-7xl px-5 pb-20 pt-20">
        <div className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-coral">Make it memorable</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-ink sm:text-4xl">Upcoming experiences</h2>
            <p className="mt-2 text-stone-500">Handpicked events worth leaving home for.</p>
          </div>
          <p className="text-sm font-semibold text-stone-500">{events.length} events available</p>
        </div>

        <div className="mb-8 flex gap-3 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => selectCategory(category.value)}
              className={`whitespace-nowrap rounded-full border px-5 py-2.5 text-sm font-bold transition ${
                filters.category === category.value
                  ? 'border-ink bg-ink text-white'
                  : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300 hover:text-ink'
              }`}
            >
              <span className="mr-2">{category.icon}</span>{category.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => <EventSkeleton key={item} />)}
          </div>
        ) : (
          <>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {events.map((event, index) => (
                <EventCard
                  key={event._id}
                  event={event}
                  index={index}
                  ticketCount={tickets[event._id] || 1}
                  onTicketChange={(value) => setTickets({ ...tickets, [event._id]: value })}
                  onBook={() => book(event)}
                />
              ))}
            </div>
            {!events.length && (
              <div className="rounded-[2rem] border border-stone-200 bg-white px-6 py-16 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-3xl text-violet">⌕</div>
                <h3 className="mt-5 text-2xl font-black text-ink">No events found</h3>
                <p className="mt-2 text-stone-500">Try another date, category or search term.</p>
                <button className="mt-6 rounded-xl bg-ink px-5 py-3 text-sm font-bold text-white" onClick={clearFilters}>Clear filters</button>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}
