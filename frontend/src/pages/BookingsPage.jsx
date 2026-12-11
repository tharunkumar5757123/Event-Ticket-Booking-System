import { useEffect, useState } from 'react';
import api from '../services/api.js';
import { useToast } from '../context/ToastContext.jsx';

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const { showToast } = useToast();

  async function load() {
    const response = await api.get('/bookings/me');
    setBookings(response.data);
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
      {message && <p role="status" className="mb-5 rounded-xl bg-white p-4">{message}</p>}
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
        {!bookings.length && <p className="text-stone-500">No bookings yet.</p>}
      </div>
    </main>
  );
}

