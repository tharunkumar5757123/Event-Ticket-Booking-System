import { useEffect, useState } from 'react';
import api from '../services/api.js';
import { useToast } from '../context/ToastContext.jsx';

const empty = { eventCode: '', name: '', venue: '', imageUrl: '', category: 'concert', date: '', price: '', availableSeats: '' };

export default function AdminPage() {
  const [form, setForm] = useState(empty);
  const [events, setEvents] = useState([]);
  const [editing, setEditing] = useState(null);
  const { showToast } = useToast();

  async function load() {
    const response = await api.get('/events');
    setEvents(response.data);
  }
  useEffect(() => { load(); }, []);

  async function submit(event) {
    event.preventDefault();
    try {
      const payload = { ...form, price: Number(form.price), availableSeats: Number(form.availableSeats) };
      if (editing) await api.put(`/events/${editing}`, payload);
      else await api.post('/events', payload);
      showToast(editing ? 'Event updated' : 'Event created');
      setEditing(null);
      setForm(empty);
      load();
    } catch (error) {
      showToast(error.response?.data?.error || 'Unable to save event', 'error');
    }
  }

  function edit(event) {
    setEditing(event._id);
    setForm({
      eventCode: event.eventCode,
      name: event.name,
      venue: event.venue,
      imageUrl: event.imageUrl || '',
      category: event.category,
      date: new Date(event.date).toISOString().slice(0, 16),
      price: event.price,
      availableSeats: event.availableSeats
    });
  }

  async function remove(id) {
    try {
      await api.delete(`/events/${id}`);
      showToast('Event deleted');
      load();
    } catch (error) {
      showToast(error.response?.data?.error || 'Unable to delete event', 'error');
    }
  }

  async function addSeats(id) {
    const seats = prompt('How many seats to add?');
    if (!seats) return;
    try {
      await api.post(`/events/${id}/add-seats`, { seats: Number(seats) });
      showToast('Seats added');
      load();
    } catch (error) {
      showToast(error.response?.data?.error || 'Unable to add seats', 'error');
    }
  }

  return (
    <main className="mx-auto max-w-6xl px-5 py-12">
      <p className="eyebrow mb-3">Admin workspace</p>
      <h1 className="mb-8 text-5xl font-black tracking-tight">Event administration</h1>
      <form onSubmit={submit} className="card mb-10 grid gap-4 md:grid-cols-2">
        {[
          ['eventCode', 'Event code'],
          ['name', 'Event name'],
          ['venue', 'Venue'],
          ['imageUrl', 'Image URL'],
          ['date', 'Date and time'],
          ['price', 'Ticket price'],
          ['availableSeats', 'Available seats']
        ].map(([key, label]) => (
          <div key={key}>
            <label className="label" htmlFor={key}>{label}</label>
            <input id={key} type={key === 'date' ? 'datetime-local' : ['price', 'availableSeats'].includes(key) ? 'number' : key === 'imageUrl' ? 'url' : 'text'} required={key !== 'imageUrl'} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
          </div>
        ))}
        <div>
          <label className="label" htmlFor="category">Category</label>
          <select id="category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            {['concert', 'conference', 'sports', 'theatre'].map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>
        <button className="btn-accent md:col-span-2">{editing ? 'Update event' : 'Create event'}</button>
      </form>
      <div className="grid gap-4 md:grid-cols-2">
        {events.map((event) => (
          <article className="card" key={event._id}>
            <h2 className="text-xl font-black">{event.name}</h2>
            <p className="mt-2 text-stone-500">{event.availableSeats} seats · ${event.price}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button className="btn" onClick={() => edit(event)}>Edit</button>
              <button className="btn" onClick={() => addSeats(event._id)}>Add seats</button>
              <button className="rounded-xl bg-stone-200 px-5 py-3 font-semibold" onClick={() => remove(event._id)}>Delete</button>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

