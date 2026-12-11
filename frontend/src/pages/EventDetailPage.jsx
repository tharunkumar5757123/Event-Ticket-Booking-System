import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';

export default function EventDetailPage() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [tickets, setTickets] = useState(1);
  const [loading, setLoading] = useState(true);
  const { auth } = useAuth();
  const { showToast } = useToast();

  useEffect(() => {
    api.get(`/events/${id}`)
      .then((response) => setEvent(response.data))
      .catch(() => showToast('Unable to load event details', 'error'))
      .finally(() => setLoading(false));
  }, [id, showToast]);

  async function book() {
    if (!auth) return showToast('Please log in to book tickets', 'error');
    try {
      await api.post(`/events/${id}/book`, { tickets });
      showToast(`${tickets} ticket${tickets === 1 ? '' : 's'} booked!`);
      const response = await api.get(`/events/${id}`);
      setEvent(response.data);
    } catch (error) {
      showToast(error.response?.data?.error || 'Booking failed', 'error');
    }
  }

  if (loading) return <main className="mx-auto max-w-6xl px-5 py-16">Loading event...</main>;
  if (!event) return <main className="mx-auto max-w-6xl px-5 py-16"><p>Event not found.</p><Link to="/" className="btn mt-6">Back to events</Link></main>;

  return (
    <main className="mx-auto max-w-6xl px-5 py-12">
      <Link to="/" className="mb-6 inline-block font-semibold text-stone-500 hover:text-ink">← Back to events</Link>
      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <section className="relative overflow-hidden rounded-[2.5rem] bg-ink px-8 py-14 text-white shadow-soft sm:px-14 sm:py-20">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-violet/40 blur-3xl"></div>
          <div className="relative">
            <p className="eyebrow mb-5 text-orange-300">{event.category}</p>
            <h1 className="text-5xl font-black leading-tight tracking-tight sm:text-7xl">{event.name}</h1>
            <p className="mt-6 max-w-xl text-lg text-stone-300">{event.venue}</p>
          </div>
        </section>
        <aside className="card h-fit lg:sticky lg:top-28">
          <p className="eyebrow mb-3">Ticket details</p>
          <p className="text-4xl font-black">${event.price}<span className="text-base font-normal text-stone-500"> / ticket</span></p>
          <div className="mt-6 space-y-3 border-y border-stone-100 py-5 text-sm">
            <p><span className="font-semibold">When:</span> {new Date(event.date).toLocaleString()}</p>
            <p><span className="font-semibold">Venue:</span> {event.venue}</p>
            <p><span className="font-semibold">Available:</span> {event.availableSeats} seats</p>
          </div>
          <label className="label mt-6" htmlFor="ticket-count">Number of tickets</label>
          <input id="ticket-count" type="number" min="1" max={event.availableSeats} value={tickets} onChange={(e) => setTickets(Number(e.target.value))} />
          <button className="btn-accent mt-4 w-full" disabled={event.availableSeats < 1} onClick={book}>
            {event.availableSeats < 1 ? 'Sold out' : `Book · $${event.price * tickets}`}
          </button>
        </aside>
      </div>
    </main>
  );
}
