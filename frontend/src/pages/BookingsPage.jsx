import { useEffect, useState } from 'react';
import api from '../services/api.js';
import { useToast } from '../context/ToastContext.jsx';

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  async function load() {
    try {
      const response = await api.get('/bookings/me');
      setBookings(response.data);
    } catch (error) {
      showToast(error.response?.data?.error || 'Unable to load bookings', 'error');
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => { load(); }, []);

  async function cancel(id) {
    try {
      await api.post(`/bookings/${id}/cancel`);
      showToast('Booking cancelled');
      load();
    } catch (error) {
      showToast(error.response?.data?.error || 'Cancellation failed', 'error');
    }
  }

  return (
    <main className="mx-auto max-w-5xl px-5 py-12">
      <p className="eyebrow mb-3">Your experiences</p>
      <h1 className="mb-8 text-5xl font-black tracking-tight">My bookings</h1>
      {loading && <p className="mb-5 text-stone-500">Loading bookings...</p>}
      <div className="space-y-4">
        {bookings.map((booking) => (
          <article className="card flex flex-col justify-between gap-5 sm:flex-row" key={booking._id}>
            <div>
              <h2 className="text-xl font-black">{booking.event?.name || 'Event unavailable'}</h2>
              <p className="mt-1 text-stone-500">{booking.tickets} ticket(s) · ${booking.totalPrice}</p>
              <p className="mt-2 text-sm font-semibold capitalize">{booking.status}</p>
            </div>
            {booking.status === 'confirmed' && (
              <button className="btn-accent" onClick={() => cancel(booking._id)}>Cancel booking</button>
            )}
          </article>
        ))}
        {!loading && !bookings.length && <p className="text-stone-500">No bookings yet.</p>}
      </div>
    </main>
  );
}

