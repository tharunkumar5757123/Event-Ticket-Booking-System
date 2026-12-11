import { useEffect, useState } from 'react';
import api from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { Link } from 'react-router-dom';
import EventCard from '../components/EventCard.jsx';

const categories = [
  { value: '', label: 'All events', icon: '✦' },
  { value: 'concert', label: 'Concerts', icon: '♫' },
  { value: 'conference', label: 'Conferences', icon: '◆' },
  { value: 'sports', label: 'Sports', icon: '●' },
  { value: 'theatre', label: 'Theatre', icon: '▲' }
];

const moods = [
  {
    title: 'Feel the energy',
    subtitle: 'Concerts & festivals',
    category: 'concert',
    image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=900&q=85'
  },
  {
    title: 'Learn something new',
    subtitle: 'Conferences & talks',
    category: 'conference',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=85'
  },
  {
    title: 'Cheer from the crowd',
    subtitle: 'Sports & live games',
    category: 'sports',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=900&q=85'
  }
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
  const featuredEvent = events[0];
  const remainingEvents = events.slice(1);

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
        <div className="reveal relative rounded-[2.25rem] bg-[#111827] shadow-[0_30px_80px_rgba(17,24,39,.18)]">
          <div className="grid min-h-[520px] overflow-hidden rounded-[2.25rem] lg:grid-cols-[1.08fr_.92fr]">
            <div className="relative z-10 flex flex-col justify-center px-7 py-10 sm:px-12 sm:py-12 lg:px-16 lg:py-14">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-coral"></span>
                <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-orange-300">Curated live experiences</span>
              </div>
              <h1 className="max-w-2xl text-4xl font-black leading-[.96] tracking-[-0.045em] text-white sm:text-5xl lg:text-7xl">
                Find your next <span className="text-coral">great story.</span>
              </h1>
              <div className="mt-5 flex gap-2 rounded-xl border border-white/15 bg-white/10 p-2 backdrop-blur lg:hidden">
                <input
                  aria-label="Search events"
                  placeholder="Search events..."
                  value={filters.name}
                  onChange={(e) => setFilters({ ...filters, name: e.target.value })}
                  className="border-0 bg-transparent text-white placeholder:text-stone-300"
                />
                <button className="shrink-0 rounded-lg bg-coral px-4 text-sm font-bold text-white" onClick={() => load()}>
                  Search
                </button>
              </div>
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

          <div className="relative z-20 mx-5 -mb-8 hidden translate-y-8 rounded-2xl border border-white/70 bg-white p-4 shadow-[0_20px_60px_rgba(17,24,39,.16)] sm:mx-8 lg:block lg:mx-12">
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

      <section className="mx-auto max-w-7xl px-5 pb-8 pt-16">
        <div className="grid grid-cols-2 gap-3 rounded-[1.75rem] border border-stone-200 bg-white p-5 shadow-sm sm:grid-cols-4">
          {[
            ['12K+', 'happy guests'],
            ['240+', 'events hosted'],
            ['4.9/5', 'guest rating'],
            ['24/7', 'booking support']
          ].map(([value, label]) => (
            <div key={label} className="text-center">
              <p className="text-xl font-black text-ink sm:text-2xl">{value}</p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-stone-400 sm:text-xs">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="events" className="mx-auto max-w-7xl px-5 pb-20 pt-12">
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
            {featuredEvent && (
              <article className="reveal mb-8 grid overflow-hidden rounded-[2rem] border border-stone-200 bg-white shadow-[0_18px_60px_rgba(17,24,39,.08)] lg:grid-cols-[1.15fr_.85fr]">
                <Link to={`/events/${featuredEvent._id}`} className="relative min-h-[360px] overflow-hidden">
                  {featuredEvent.imageUrl && (
                    <img
                      src={featuredEvent.imageUrl}
                      alt={featuredEvent.name}
                      className="absolute inset-0 h-full w-full object-cover transition duration-700 hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>
                  <span className="absolute left-6 top-6 rounded-full bg-coral px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-white">
                    Featured
                  </span>
                  <div className="absolute bottom-6 left-6 text-white">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-200">Don’t miss this</p>
                    <p className="mt-2 text-2xl font-black">Live at {featuredEvent.venue}</p>
                  </div>
                </Link>
                <div className="flex flex-col justify-center p-7 sm:p-10">
                  <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-coral">
                    {new Date(featuredEvent.date).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
                  </p>
                  <h3 className="mt-4 text-3xl font-black leading-tight tracking-tight text-ink sm:text-4xl">
                    {featuredEvent.name}
                  </h3>
                  <p className="mt-3 text-stone-500">{featuredEvent.venue}</p>
                  <div className="mt-7 flex items-end justify-between border-y border-stone-100 py-5">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-stone-400">From</p>
                      <p className="mt-1 text-3xl font-black text-ink">${featuredEvent.price}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold uppercase tracking-wider text-stone-400">Available</p>
                      <p className="mt-1 font-bold text-emerald-600">{featuredEvent.availableSeats} seats</p>
                    </div>
                  </div>
                  <div className="mt-7 flex gap-3">
                    <input
                      aria-label={`Tickets for ${featuredEvent.name}`}
                      type="number"
                      min="1"
                      max={featuredEvent.availableSeats}
                      value={tickets[featuredEvent._id] || 1}
                      onChange={(e) => setTickets({ ...tickets, [featuredEvent._id]: e.target.value })}
                      className="w-20 text-center"
                    />
                    <button
                      className="flex-1 rounded-xl bg-ink px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-violet disabled:opacity-40"
                      disabled={featuredEvent.availableSeats < 1}
                      onClick={() => book(featuredEvent)}
                    >
                      Book tickets
                    </button>
                  </div>
                  <Link to={`/events/${featuredEvent._id}`} className="mt-5 text-center text-sm font-bold text-stone-500 transition hover:text-violet">
                    View event details →
                  </Link>
                </div>
              </article>
            )}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {remainingEvents.map((event, index) => (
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

      <section className="mx-auto max-w-7xl px-5 pb-20">
        <div className="mb-8">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-coral">Choose your mood</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-ink sm:text-4xl">What are you in the mood for?</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {moods.map((mood) => (
            <button
              key={mood.category}
              onClick={() => selectCategory(mood.category)}
              className="group relative h-72 overflow-hidden rounded-[2rem] text-left shadow-sm"
            >
              <img src={mood.image} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-7 text-white">
                <p className="text-xs font-bold uppercase tracking-wider text-orange-200">{mood.subtitle}</p>
                <h3 className="mt-2 text-2xl font-black">{mood.title}</h3>
                <span className="mt-4 inline-flex items-center text-sm font-bold">Explore <span className="ml-2 transition group-hover:translate-x-1">→</span></span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20">
        <div className="overflow-hidden rounded-[2.25rem] bg-[#111827] px-7 py-12 text-white sm:px-12 lg:px-16">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-orange-300">Simple by design</p>
              <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">From discovery to door in three steps.</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ['01', 'Discover', 'Find an experience that feels right.'],
                ['02', 'Choose', 'Select your seats and ticket count.'],
                ['03', 'Go', 'Get instant confirmation and enjoy.']
              ].map(([number, title, copy]) => (
                <div key={number} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <span className="text-sm font-black text-coral">{number}</span>
                  <h3 className="mt-3 text-lg font-black">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-stone-300">{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#111827] text-white">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:py-16">
          <div className="grid gap-12 border-b border-white/10 pb-12 lg:grid-cols-[1.25fr_.75fr]">
            <div>
              <p className="text-2xl font-black tracking-tight">GATHER<span className="text-coral">.</span></p>
              <h2 className="mt-5 max-w-xl text-3xl font-black leading-tight tracking-tight sm:text-4xl">
                Never miss an experience worth remembering.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-6 text-stone-400">
                Weekly event highlights, new releases and members-only offers — delivered with no clutter.
              </p>
              <form
                className="mt-7 flex max-w-lg flex-col gap-3 sm:flex-row"
                onSubmit={(e) => {
                  e.preventDefault();
                  showToast('You are on the list!');
                  e.currentTarget.reset();
                }}
              >
                <input
                  aria-label="Email for newsletter"
                  type="email"
                  required
                  placeholder="Your email address"
                  className="border-white/10 bg-white/10 text-white placeholder:text-stone-400 focus:border-coral focus:ring-coral/20"
                />
                <button className="shrink-0 rounded-2xl bg-coral px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-orange-600">
                  Join the list
                </button>
              </form>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-orange-300">Explore</h3>
                <div className="mt-5 flex flex-col gap-3 text-sm text-stone-300">
                  <a href="#events" className="transition hover:text-white">Upcoming events</a>
                  <button onClick={() => selectCategory('concert')} className="text-left transition hover:text-white">Concerts</button>
                  <button onClick={() => selectCategory('conference')} className="text-left transition hover:text-white">Conferences</button>
                  <button onClick={() => selectCategory('sports')} className="text-left transition hover:text-white">Sports</button>
                </div>
              </div>
              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-orange-300">Gather</h3>
                <div className="mt-5 flex flex-col gap-3 text-sm text-stone-300">
                  <a href="#events" className="transition hover:text-white">About us</a>
                  <a href="#events" className="transition hover:text-white">How it works</a>
                  <a href="#events" className="transition hover:text-white">For organizers</a>
                  <a href="#events" className="transition hover:text-white">Careers</a>
                </div>
              </div>
              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-orange-300">Support</h3>
                <div className="mt-5 flex flex-col gap-3 text-sm text-stone-300">
                  <a href="mailto:support@gather.local" className="transition hover:text-white">Help center</a>
                  <a href="mailto:support@gather.local" className="transition hover:text-white">Contact us</a>
                  <a href="#events" className="transition hover:text-white">Refund policy</a>
                  <a href="#events" className="transition hover:text-white">Accessibility</a>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6 pt-8 text-sm text-stone-400 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Gather. Live experiences, beautifully booked.</p>
            <div className="flex flex-wrap items-center gap-5">
              <a href="#events" className="transition hover:text-white">Privacy</a>
              <a href="#events" className="transition hover:text-white">Terms</a>
              <a href="#events" className="transition hover:text-white">Cookies</a>
              <a href="mailto:support@gather.local" className="font-bold text-white transition hover:text-coral">support@gather.local</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
