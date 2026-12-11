import { useEffect, useState } from 'react';
import api from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { Link } from 'react-router-dom';

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [filters, setFilters] = useState({ name: '', category: '' });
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
    <main className="mx-auto max-w-6xl px-5 py-12">
      <section className="relative mb-12 overflow-hidden rounded-[2.5rem] bg-ink px-8 py-14 text-white shadow-soft sm:px-14 sm:py-20">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-violet/40 blur-3xl"></div>
        <div className="absolute -bottom-28 left-1/3 h-72 w-72 rounded-full bg-coral/20 blur-3xl"></div>
        <div className="relative max-w-3xl">
          <p className="eyebrow mb-5 text-orange-300">Live experiences await</p>
          <h1 className="text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl">Make plans worth <span className="text-coral">remembering.</span></h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-300">Discover remarkable concerts, conferences, sports and theatre — then secure your place in one tap.</p>
        </div>
      </section>
      <div className="mb-10 grid gap-3 rounded-[2rem] bg-white p-4 shadow-soft md:grid-cols-[1fr_1fr_auto]">
        <input aria-label="Search events" placeholder="Search by name..." value={filters.name} onChange={(e) => setFilters({ ...filters, name: e.target.value })} />
        <select aria-label="Category" value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value })}>
          <option value="">All categories</option>
          {['concert', 'conference', 'sports', 'theatre'].map((item) => <option key={item}>{item}</option>)}
        </select>
        <button className="btn-accent" onClick={load}>Explore</button>
      </div>
      {loading ? <p>Loading events...</p> : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <article className="card group flex flex-col transition duration-300 hover:-translate-y-1 hover:shadow-soft" key={event._id}>
              <div className="mb-5 flex items-start justify-between">
                <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold uppercase text-orange-700">{event.category}</span>
                <span className="font-black">${event.price}</span>
              </div>
              <Link to={`/events/${event._id}`} className="text-2xl font-black tracking-tight hover:text-violet">{event.name}</Link>
              <p className="mt-2 text-stone-500">{event.venue}</p>
              <p className="mt-1 text-sm text-stone-500">{new Date(event.date).toLocaleString()}</p>
              <p className="mt-5 font-semibold">{event.availableSeats} seats available</p>
              <div className="mt-auto flex gap-3 pt-6">
                <input aria-label={`Tickets for ${event.name}`} type="number" min="1" max={event.availableSeats} value={tickets[event._id] || 1} onChange={(e) => setTickets({ ...tickets, [event._id]: e.target.value })} />
                <button className="btn-accent" disabled={event.availableSeats < 1} onClick={() => book(event)}>Book</button>
              </div>
            </article>
          ))}
          {!events.length && <p className="text-stone-500">No upcoming events match your search.</p>}
        </div>
      )}
    </main>
  );
}

