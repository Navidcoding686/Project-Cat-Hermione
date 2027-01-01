"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { authClient } from "@/lib/auth-client";
interface Event {
  _id: string;
  title: string;
  location: string;
  eventDate: string;
}

export default function JoinedEvents() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const email = session?.user?.email;
 const [events, setEvents] = useState<Event[]>([]);

  // private route: send to login if not logged in
  useEffect(() => {
    if (!isPending && !session) router.push("/login");
  }, [isPending, session, router]);

  // get my joined events
  useEffect(() => {
    if (!email) return;

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/joined-events/${email}`)
      .then((res) => res.json())
      .then((data) => setEvents(data));
  }, [email]);

  if (isPending || !email) return <p className="p-6">Loading...</p>;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10">
        <h1 className="mb-6 text-3xl font-bold">My Joined Events</h1>

        {events.length === 0 && <p>No joined events yet.</p>}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <div key={event._id} className="rounded-2xl border p-4">
              <h2 className="text-xl font-bold">{event.title}</h2>
              <p>{event.location}</p>
              <p>{event.eventDate}</p>
              <Link
                href={`/upcoming-events/${event._id}`}
                className="text-emerald-600 underline"
              >
                View details
              </Link>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}