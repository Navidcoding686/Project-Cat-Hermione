"use client";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client"
import { getTokenFromClient } from "@/lib/getTokenFromClient";

export interface EventData {
  title: string;
  description: string;
  eventType: string;
  thumbnail: string;
  location: string;
  eventDate: string;
}

export interface CreateEventPayload extends EventData {
  name: string;
  email: string;
  image: string | null;
}

export async function submitCreateEvent(eventData: CreateEventPayload) {

  const token = await getTokenFromClient();
  
  const oldResponse = await fetch(`${process.env.NEXR_PUBLIC_API_URL}/create-events`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      authorization : `Bearer ${token}`
    },
    body: JSON.stringify(eventData),
  });

  if (!oldResponse.ok) {
    throw new Error("Failed to save in create-events collection");
  }

  
  const newResponse = await fetch(`${process.env.NEXR_PUBLIC_API_URL}/my-created-events`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(eventData),
  });

  if (!newResponse.ok) {
    throw new Error("Failed to save in my-created-events collection");
  }

  return await newResponse.json();
}

export default function CreateEventButton() {
  return (
    <Button type="submit" className="w-full">
      Create Event
    </Button>
  );
}
