"use client";
import Image from "next/image";

interface Event {
  _id: string;
  title: string;
  description: string;
  eventType: string;
  thumbnail: string;
  location: string;
  eventDate: string;
}

interface ManageCardProps {
  events: Event[];
}

const ManageCard = ({ events }: ManageCardProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {events.map((event) => (
        <div key={event._id} className="border rounded-xl p-4 shadow-sm">
         <Image
  src={event.thumbnail}
  alt={event.title}
  width={500}
  height={300}
  loading="eager"
  className="w-full h-48 object-cover rounded-lg"
/>

          <h2 className="text-xl font-bold mt-3">
            {event.title}
          </h2>

          <p className="text-sm text-gray-500 mt-2">
            {event.eventType}
          </p>

          <p className="mt-2">
            {event.description}
          </p>

          <p className="mt-2">
            <strong>Location:</strong> {event.location}
          </p>

          <p className="mt-2">
            <strong>Date:</strong> {event.eventDate}
          </p>
          <div className="mt-4">
  <button
    type="button"
    className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition"
  >
    Delete
  </button>
</div>
        </div>
      ))}
    </div>
  );
};

export default ManageCard;
