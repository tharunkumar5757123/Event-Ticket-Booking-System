import { Link } from 'react-router-dom';

const categoryStyles = {
  concert: 'bg-violet-100 text-violet-700',
  conference: 'bg-blue-100 text-blue-700',
  sports: 'bg-orange-100 text-orange-700',
  theatre: 'bg-emerald-100 text-emerald-700'
};

export default function EventCard({ event, ticketCount, onTicketChange, onBook, index = 0 }) {
  const date = new Date(event.date);
  const isSoldOut = event.availableSeats < 1;

  return (
    <article
      className="reveal group overflow-hidden rounded-[1.75rem] border border-stone-200/70 bg-white shadow-[0_12px_40px_rgba(16,24,40,.06)] transition-all duration-500 hover:-translate-y-2 hover:border-stone-300 hover:shadow-[0_24px_70px_rgba(16,24,40,.12)]"
      style={{ animationDelay: `${index * 90}ms` }}
    >
      <Link to={`/events/${event._id}`} className="relative block h-52 overflow-hidden bg-stone-100">
        {event.imageUrl && (
          <img
            src={event.imageUrl}
            alt={event.name}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10"></div>
        <div className="absolute left-5 top-5 rounded-2xl bg-white px-3 py-2 text-center shadow-lg">
          <span className="block text-[10px] font-extrabold uppercase tracking-[0.16em] text-coral">
            {date.toLocaleDateString(undefined, { month: 'short' })}
          </span>
          <span className="block text-xl font-black leading-none text-ink">{date.getDate()}</span>
        </div>
        <span className={`absolute bottom-4 left-5 rounded-full px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider ${categoryStyles[event.category] || categoryStyles.concert}`}>
          {event.category}
        </span>
      </Link>

      <div className="p-5">
        <div className="mb-3 flex items-start justify-between gap-4">
          <div>
            <Link to={`/events/${event._id}`} className="text-xl font-black leading-tight tracking-tight text-ink transition hover:text-violet">
              {event.name}
            </Link>
            <p className="mt-2 text-sm text-stone-500">{event.venue}</p>
          </div>
          <p className="shrink-0 text-xl font-black text-ink">${event.price}</p>
        </div>

        <div className="flex items-center gap-4 border-y border-stone-100 py-3 text-xs font-semibold text-stone-500">
          <span>{date.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</span>
          <span className="h-1 w-1 rounded-full bg-stone-300"></span>
          <span>{date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</span>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-stone-400">Availability</p>
            <p className={`mt-1 text-sm font-bold ${event.availableSeats < 20 ? 'text-coral' : 'text-emerald-600'}`}>
              {isSoldOut ? 'Sold out' : `${event.availableSeats} seats left`}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <input
              aria-label={`Tickets for ${event.name}`}
              type="number"
              min="1"
              max={event.availableSeats}
              value={ticketCount}
              disabled={isSoldOut}
              onChange={(e) => onTicketChange(e.target.value)}
              className="h-11 w-16 rounded-xl border-stone-200 px-2 text-center"
            />
            <button
              className="h-11 rounded-xl bg-ink px-5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-violet disabled:cursor-not-allowed disabled:opacity-40"
              disabled={isSoldOut}
              onClick={onBook}
            >
              {isSoldOut ? 'Sold out' : 'Book'}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
