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

  if (loading) return (
    <main className="mx-auto max-w-6xl animate-pulse px-5 py-12">
      <div className="h-5 w-32 rounded bg-stone-200"></div>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="h-[460px] rounded-[2.5rem] bg-stone-200"></div>
        <div className="h-[420px] rounded-[2rem] bg-stone-200"></div>
      </div>
    </main>
  );
  if (!event) return <main className="mx-auto max-w-6xl px-5 py-16"><p>Event not found.</p><Link to="/" className="btn mt-6">Back to events</Link></main>;

  return (
    <main className="mx-auto max-w-6xl px-5 py-12">
      <Link to="/" className="mb-6 inline-block font-semibold text-stone-500 hover:text-ink">← Back to events</Link>
      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <section
          className="reveal relative overflow-hidden rounded-[2.5rem] bg-ink px-8 py-14 text-white shadow-soft sm:px-14 sm:py-20"
          style={event.imageUrl ? { backgroundImage: `url("${event.imageUrl}")`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}
        >
          {event.imageUrl && <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/35"></div>}
          <div className="float-slow absolute -right-20 -top-20 h-72 w-72 rounded-full bg-violet/40 blur-3xl"></div>
          <div className="relative">
            <p className="eyebrow mb-5 text-orange-300">{event.category}</p>
            <h1 className="text-5xl font-black leading-tight tracking-tight sm:text-7xl">{event.name}</h1>
            <p className="mt-6 max-w-xl text-lg text-stone-300">At {event.venue}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm backdrop-blur">Premium experience</span>
              <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm backdrop-blur">Instant confirmation</span>
            </div>
          </div>
        </section>
        <aside className="reveal reveal-delay-2 card h-fit lg:sticky lg:top-28">
          <p className="eyebrow mb-3">Ticket details</p>
          <p className="text-4xl font-black">${event.price}<span className="text-base font-normal text-stone-500"> / ticket</span></p>
          <div className="mt-6 space-y-3 border-y border-stone-100 py-5 text-sm">
            <p><span className="font-semibold">When:</span> {new Date(event.date).toLocaleString()}</p>
            <p><span className="font-semibold">Venue:</span> {event.venue}</p>
            <p><span className="font-semibold">Available:</span> {event.availableSeats} seats</p>
          </div>
          <label className="label mt-6" htmlFor="ticket-count">Number of tickets</label>
          <div className="flex items-center rounded-2xl border border-stone-200 bg-stone-50 p-1">
            <button aria-label="Decrease tickets" className="h-11 w-11 rounded-xl text-xl font-bold hover:bg-white" onClick={() => setTickets((value) => Math.max(1, value - 1))}>−</button>
            <input id="ticket-count" className="border-0 bg-transparent text-center" type="number" min="1" max={event.availableSeats} value={tickets} onChange={(e) => setTickets(Math.min(event.availableSeats, Math.max(1, Number(e.target.value))))} />
            <button aria-label="Increase tickets" className="h-11 w-11 rounded-xl text-xl font-bold hover:bg-white" onClick={() => setTickets((value) => Math.min(event.availableSeats, value + 1))}>+</button>
          </div>
          <button className="btn-accent mt-4 w-full" disabled={event.availableSeats < 1} onClick={book}>
            {event.availableSeats < 1 ? 'Sold out' : `Book · $${event.price * tickets}`}
          </button>
        </aside>
      </div>
    </main>
  );
}
