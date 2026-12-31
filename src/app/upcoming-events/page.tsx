import { ArrowRight, CalendarDays, MapPin, Sparkles, UsersRound } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';

interface Event {
    _id: string;
    title: string;
    description: string;
    eventType: string;
    thumbnail: string;
    location: string;
    eventDate: string;
}

const upcoming = async () => {
    const res = await fetch('${process.env.NEXR_PUBLIC_API_URL}/upcoming-events');

    const data: Event[] = await res.json();

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const upcomingEvents = data.filter(
        (event: Event) => new Date(event.eventDate) >= today
    );

    return (
        <div
            className="flex min-h-screen flex-col bg-[#f7f7f1]"
            style={{ fontFamily: 'var(--font-geist-sans), Arial, sans-serif' }}
        >
            <Navbar />
            <main className="flex-1 px-4 py-8 sm:px-6 sm:py-12">
                <div className="mx-auto max-w-7xl">
                    <section className="relative isolate overflow-hidden rounded-[2rem] bg-emerald-950 px-6 py-10 text-white shadow-xl shadow-emerald-950/10 sm:px-10 sm:py-14">
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-20 -top-32 size-80 rounded-full border-[42px] border-white/[0.05]"
                        />
                        <div className="relative max-w-2xl">
                            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-100">
                                <Sparkles aria-hidden="true" className="size-3.5 text-amber-300" />
                                Good things, close to home
                            </span>
                            <h1 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                                Upcoming events
                            </h1>
                            <p className="mt-4 max-w-xl text-sm leading-6 text-emerald-50/75 sm:text-base sm:leading-7">
                                Meet your neighbors, pitch in for a cause, and spend time
                                doing something that matters.
                            </p>
                        </div>
                        <div className="relative mt-8 flex items-center gap-3 text-sm text-emerald-50/85">
                            <span className="flex size-10 items-center justify-center rounded-xl bg-white/10 text-emerald-200">
                                <UsersRound aria-hidden="true" className="size-5" />
                            </span>
                            Find a gathering that feels like you.
                        </div>
                    </section>

                    <div className="mb-5 mt-10 flex flex-wrap items-end justify-between gap-3">
                        <div>
                            <h2 className="text-xl font-semibold tracking-tight text-stone-900">
                                Gatherings near you
                            </h2>
                            <p className="mt-1 text-sm text-stone-500">
                                {upcomingEvents.length}{' '}
                                {upcomingEvents.length === 1 ? 'event' : 'events'} to explore
                            </p>
                        </div>
                        <Link
                            href="/create-events"
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 underline decoration-emerald-800/30 underline-offset-4 transition hover:text-emerald-700"
                        >
                            Hosting something? Add an event
                            <ArrowRight aria-hidden="true" className="size-4" />
                        </Link>
                    </div>

                    {upcomingEvents.length > 0 ? (
                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {upcomingEvents.map((event: Event) => (
                                <article
                                    key={event._id}
                                    className="group overflow-hidden rounded-3xl border border-stone-200/80 bg-white shadow-sm shadow-stone-900/[0.03] transition duration-200 hover:-translate-y-1 hover:border-emerald-900/20 hover:shadow-xl hover:shadow-emerald-950/[0.07]"
                                >
                                    <div className="relative h-52 overflow-hidden bg-emerald-100">
                                        <Image
                                            src={event.thumbnail}
                                            alt={event.title}
                                            width={800}
                                            height={400}
                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                        />
                                        <span className="absolute left-4 top-4 rounded-full border border-white/60 bg-white/95 px-3 py-1.5 text-xs font-semibold text-emerald-900 shadow-sm backdrop-blur">
                                            {event.eventType}
                                        </span>
                                    </div>

                                    <div className="p-5 sm:p-6">
                                        <h3 className="text-xl font-semibold tracking-tight text-stone-900">
                                            {event.title}
                                        </h3>
                                        <div className="mt-3 space-y-2 text-sm text-stone-500">
                                            <p className="flex items-center gap-2">
                                                <CalendarDays
                                                    aria-hidden="true"
                                                    className="size-4 shrink-0 text-emerald-700"
                                                />
                                                {new Date(event.eventDate).toLocaleDateString(
                                                    undefined,
                                                    {
                                                        month: 'long',
                                                        day: 'numeric',
                                                        year: 'numeric',
                                                    }
                                                )}
                                            </p>
                                            <p className="flex items-center gap-2">
                                                <MapPin
                                                    aria-hidden="true"
                                                    className="size-4 shrink-0 text-emerald-700"
                                                />
                                                <span className="line-clamp-1">{event.location}</span>
                                            </p>
                                        </div>
                                        <p className="mt-4 line-clamp-3 text-sm leading-6 text-stone-600">
                                            {event.description}
                                        </p>
                                        <Link
    href={`/upcoming-events/${event._id}`}
    className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-emerald-800 px-5 text-sm font-semibold text-white transition hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
>
    View event
    <ArrowRight aria-hidden="true" className="size-4" />
</Link>
                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-3xl border border-dashed border-stone-300 bg-white/75 px-6 py-12 text-center sm:py-16">
                            <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-800">
                                <CalendarDays aria-hidden="true" className="size-6" />
                            </span>
                            <h3 className="mt-5 text-lg font-semibold text-stone-900">
                                No upcoming events just yet
                            </h3>
                            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-stone-600">
                                Be the first to bring your community together. Your idea could
                                be someone&apos;s favorite day.
                            </p>
                            <Link
                                href="/create-events"
                                className="mt-5 inline-flex h-11 items-center justify-center rounded-full bg-emerald-800 px-5 text-sm font-semibold text-white transition hover:bg-emerald-700"
                            >
                                Create the first event
                            </Link>
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default upcoming;
