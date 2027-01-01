"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import EditInfo from "./EditInfo";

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
  const router = useRouter();
  const [isDeleted, setIsDeleted] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/managed-events/${event._id}`,
        { method: "DELETE" }
      );

      if (!res.ok) {
        throw new Error("Delete failed");
      }

      setIsDeleted(true); // hides the card immediately
      router.refresh(); // re-fetches server component data
    } catch (error) {
      console.error(error);
      alert("Could not delete the event");
    } finally {
      setIsDeleting(false);
    }
  };

  if (isDeleted) return null;

  return (
    <div className="border rounded-xl p-4 shadow-sm">
      <Image
        src={event.thumbnail}
        alt={event.title}
        width={500}
        height={300}
        className="w-full h-48 object-cover rounded-lg"
      />

      <h2 className="text-xl font-bold mt-3">{event.title}</h2>

      <p className="text-sm text-gray-500 mt-2">{event.eventType}</p>

      <p className="mt-2">{event.description}</p>

      <p className="mt-2">
        <strong>Location:</strong> {event.location}
      </p>

      <p className="mt-2">
        <strong>Date:</strong> {event.eventDate}
      </p>

      <div className="mt-4 flex gap-3">
  <div className="flex-1 [&_button]:w-full [&_button]:h-full [&_button]:rounded-lg [&_button]:bg-blue-500 [&_button:hover]:bg-blue-600 [&_button]:text-white [&_button]:transition">
    <EditInfo event={event}/>
  </div>

  <button
    type="button"
    onClick={handleDelete}
    disabled={isDeleting}
    className="flex-1 bg-red-500 hover:bg-red-600 disabled:opacity-50 text-white py-2 rounded-lg transition"
  >
    {isDeleting ? "Deleting..." : "Delete"}
  </button>
</div>
    </div>
  );
};

export default ManageCard;