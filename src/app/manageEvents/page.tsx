import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import ManageCard from "@/components/manageCard"

interface Event {
  _id: string;
  title: string;
  description: string;
  eventType: string;
  thumbnail: string;
  location: string;
  eventDate: string;
}

const manageEvents = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const user = session?.user;

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/managed-events/${user?.email}`
  );

  const data: Event[] = await res.json();

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">
        My Created Events
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((event) => (
          <ManageCard key={event._id} event={event} />
        ))}
      </div>
    </div>
  );
};

export default manageEvents;