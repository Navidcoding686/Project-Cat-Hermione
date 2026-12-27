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
  event: Event;
}

const ManageCard = ({ event }: ManageCardProps) => {

  const handleDelete = async () => {
        const res = await fetch(`http://localhost:8000/managed-events/${event._id}`)
        const data = await res.json();
        console.log(data);
  }
    

  return (
    <div className="border rounded-xl p-4 shadow-sm">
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
          onClick={handleDelete}
          className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ManageCard;