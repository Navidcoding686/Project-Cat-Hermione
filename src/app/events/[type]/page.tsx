
interface Event {
  _id: string;
  title: string;
  description: string;
  eventType: string;
  thumbnail: string;
  location: string;
  eventDate: string;
}

interface EventsPageProps {
  params: Promise<{
    type: string;
  }>;
}

const EventsPage = async ({ params }: EventsPageProps) => {
  const { type } = await params;

  const res = await fetch(
    `${process.env.NEXR_PUBLIC_API_URL}/events-by-type/${type}`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch events");
  }

  const events: Event[] = await res.json();

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">
        {type} Events
      </h1>

      {events.length === 0 ? (
        <p>No events found in this category.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <div key={event._id} className="border rounded-xl p-4">
              <h2 className="text-xl font-bold">{event.title}</h2>
              <p className="text-sm text-gray-500 mt-2">
                {event.eventType}
              </p>
              <p className="mt-2">{event.description}</p>
              <p className="mt-2">Location: {event.location}</p>
              <p className="mt-2">Date: {event.eventDate}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EventsPage;
