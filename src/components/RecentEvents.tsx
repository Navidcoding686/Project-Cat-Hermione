import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface Event {
  _id: string;
  title: string;
  description: string;
  eventType: string;
  thumbnail: string;
  location: string;
  eventDate: string;
}

const RecentEvents = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/featured-events`, {
    cache: "no-store",
  });
  const events: Event[] = await res.json();

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h2 className="mb-8 text-center text-3xl font-semibold text-stone-900">
        Recent Upcoming Events
      </h2>

      {events.length === 0 && (
        <p className="text-center text-stone-500">No upcoming events yet.</p>
      )}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <article
            key={event._id}
            className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm"
          >
            <div className="relative h-52">
              <Image
                src={event.thumbnail}
                alt={event.title}
                width={800}
                height={400}
                className="h-full w-full object-cover"
              />
              <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-emerald-900">
                {event.eventType}
              </span>
            </div>

            <div className="p-5">
              <h3 className="text-xl font-semibold text-stone-900">
                {event.title}
              </h3>

              <p className="mt-3 flex items-center gap-2 text-sm text-stone-500">
                <CalendarDays className="size-4 text-emerald-700" />
                {event.eventDate}
              </p>

              <p className="mt-2 flex items-center gap-2 text-sm text-stone-500">
                <MapPin className="size-4 text-emerald-700" />
                {event.location}
              </p>

              <p className="mt-4 line-clamp-3 text-sm text-stone-600">
                {event.description}
              </p>

              <Link
                href={`/upcoming-events/${event._id}`}
                className="mt-5 flex h-11 items-center justify-center gap-2 rounded-full bg-emerald-800 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                View event
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default RecentEvents;