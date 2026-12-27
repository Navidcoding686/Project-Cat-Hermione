import {
    ArrowLeft,
    CalendarDays,
    HeartHandshake,
    MapPin,
    Tag,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';

interface EventDetails {
    title: string;
    description: string;
    eventType: string;
    thumbnail: string;
    location: string;
    eventDate: string;
}

const upcomingDetails = async ({
    params,
}: {
    params: Promise<{ id: string }>;
}) => {
    const { id } = await params;
    const res = await fetch(`http://localhost:8000/upcoming-event/${id}`);
    const data: EventDetails = await res.json();
    console.log(data);

    return (
        <div
            className="flex min-h-screen flex-col bg-[#f7f7f1]"
            style={{ fontFamily: 'var(--font-geist-sans), Arial, sans-serif' }}
        >
            <Navbar />
            <main className="flex-1 px-4 py-8 sm:px-6 sm:py-12">
                <div className="mx-auto max-w-6xl">
                    <Link
                        href="/upcoming-events"
                        className="mb-6 inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-stone-600 transition hover:bg-emerald-900/[0.06] hover:text-emerald-900"
                    >
                        <ArrowLeft aria-hidden="true" className="size-4" />
                        All events
                    </Link>

                    <article className="overflow-hidden rounded-[2rem] border border-stone-200/80 bg-white shadow-xl shadow-emerald-950/[0.06]">
                        <div className="relative aspect-[1.45] max-h-[34rem] min-h-64 bg-emerald-100 sm:aspect-[1.9]">
                            <Image
                                src={data.thumbnail}
                                alt={data.title}
                                fill
                                priority
                                sizes="(max-width: 1024px) 100vw, 1152px"
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/75 via-emerald-950/5 to-transparent" />
                            <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/95 px-4 py-2 text-sm font-semibold text-emerald-950 shadow-sm backdrop-blur sm:left-8 sm:top-8">
                                <Tag aria-hidden="true" className="size-4 text-emerald-700" />
                                {data.eventType}
                            </span>
                            <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-9">
                                <p className="text-sm font-medium text-emerald-50/85">
                                    TogetherWe community gathering
                                </p>
                                <h1 className="mt-2 max-w-4xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                                    {data.title}
                                </h1>
                            </div>
                        </div>

                        <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-[1fr_0.72fr] lg:gap-12">
                            <section aria-labelledby="about-event">
                                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-emerald-700">
                                    About this event
                                </p>
                                <h2
                                    id="about-event"
                                    className="mt-2 text-2xl font-semibold tracking-tight text-stone-900"
                                >
                                    Make time for something meaningful.
                                </h2>
                                <p className="mt-4 whitespace-pre-line text-base leading-7 text-stone-600">
                                    {data.description}
                                </p>
                            </section>

                            <aside className="rounded-3xl border border-stone-200/80 bg-[#fbfaf7] p-5 sm:p-6">
                                <h2 className="text-lg font-semibold tracking-tight text-stone-900">
                                    Event details
                                </h2>
                                <dl className="mt-5 space-y-5">
                                    <div className="flex gap-3">
                                        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
                                            <CalendarDays aria-hidden="true" className="size-5" />
                                        </span>
                                        <div className="min-w-0">
                                            <dt className="text-xs font-medium uppercase tracking-wide text-stone-500">
                                                Date
                                            </dt>
                                            <dd className="mt-1 text-sm font-semibold text-stone-900">
                                                {new Date(data.eventDate).toLocaleDateString(
                                                    undefined,
                                                    {
                                                        weekday: 'long',
                                                        month: 'long',
                                                        day: 'numeric',
                                                        year: 'numeric',
                                                    },
                                                )}
                                            </dd>
                                        </div>
                                    </div>
                                    <div className="flex gap-3">
                                        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
                                            <MapPin aria-hidden="true" className="size-5" />
                                        </span>
                                        <div className="min-w-0">
                                            <dt className="text-xs font-medium uppercase tracking-wide text-stone-500">
                                                Location
                                            </dt>
                                            <dd className="mt-1 break-words text-sm font-semibold text-stone-900">
                                                {data.location}
                                            </dd>
                                        </div>
                                    </div>
                                </dl>
                                <button
                                    type="button"
                                    className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-emerald-800 px-5 text-sm font-semibold text-white shadow-md shadow-emerald-950/10 transition hover:-translate-y-0.5 hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                                >
                                    Join event
                                </button>
                                <div className="mt-6 flex items-start gap-3 border-t border-stone-200 pt-5">
                                    <HeartHandshake
                                        aria-hidden="true"
                                        className="mt-0.5 size-5 shrink-0 text-emerald-700"
                                    />
                                    <p className="text-sm leading-6 text-stone-600">
                                        Good things happen when neighbors show up for one another.
                                    </p>
                                </div>
                            </aside>
                        </div>
                    </article>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default upcomingDetails;
