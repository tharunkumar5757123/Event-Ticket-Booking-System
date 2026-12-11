import { useEffect, useState } from 'react';
import api from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [filters, setFilters] = useState({ name: '', category: '' });
  const [tickets, setTickets] = useState({});
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const { auth } = useAuth();

  async function load() {
    setLoading(true);
    try {
      const response = await api.get('/events/search', { params: filters });
      setEvents(response.data);
    } catch {
      setMessage('Unable to load events');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function book(event) {
    if (!auth) return setMessage('Please log in to book tickets');
    try {
      await api.post(`/events/${event._id}/book`, { tickets: Number(tickets[event._id] || 1) });
      setMessage('Tickets booked successfully!');
      load();
    } catch (error) {
      setMessage(error.response?.data?.error || 'Booking failed');
    }
  }

  return (
    <main className="mx-auto max-w-6xl px-5 py-12">
      <section className="mb-12 rounded-3xl bg-ink px-8 py-14 text-white">
        <p className="mb-3 font-semibold uppercase tracking-widest text-coral">Live experiences await</p>
        <h1 className="max-w-3xl text-5xl font-black leading-tight sm:text-6xl">Make plans worth remembering.</h1>
      </section>
      <div className="mb-8 grid gap-3 rounded-2xl bg-white p-4 shadow-sm md:grid-cols-3">
        <input aria-label="Search events" placeholder="Search by name..." value={filters.name} onChange={(e) => setFilters({ ...filters, name: e.target.value })} />
        <select aria-label="Category" value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value })}>
          <option value="">All categories</option>
          {['concert', 'conference', 'sports', 'theatre'].map((item) => <option key={item}>{item}</option>)}
        </select>
        <button className="btn" onClick={load}>Search events</button>
      </div>
      {message && <p role="status" className="mb-6 rounded-xl bg-white p-4 font-semibold">{message}</p>}
      {loading ? <p>Loading events...</p> : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <article className="card flex flex-col" key={event._id}>
              <div className="mb-5 flex items-start justify-between">
                <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold uppercase text-orange-700">{event.category}</span>
                <span className="font-black">${event.price}</span>
              </div>
              <h2 className="text-2xl font-black">{event.name}</h2>
              <p className="mt-2 text-stone-500">{event.venue}</p>
              <p className="mt-1 text-sm text-stone-500">{new Date(event.date).toLocaleString()}</p>
              <p className="mt-5 font-semibold">{event.availableSeats} seats available</p>
              <div className="mt-auto flex gap-3 pt-6">
                <input aria-label={`Tickets for ${event.name}`} type="number" min="1" max={event.availableSeats} value={tickets[event._id] || 1} onChange={(e) => setTickets({ ...tickets, [event._id]: e.target.value })} />
                <button className="btn" disabled={event.availableSeats < 1} onClick={() => book(event)}>Book</button>
              </div>
            </article>
          ))}
          {!events.length && <p className="text-stone-500">No upcoming events match your search.</p>}
        </div>
      )}
    </main>
  );
}

