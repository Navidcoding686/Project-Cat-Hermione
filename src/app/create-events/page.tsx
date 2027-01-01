
"use client";

import { useState } from "react";
import CreateEventButton, {
  submitCreateEvent,
  type EventData,
} from "@/components/CreateEventButton";
import { authClient } from "@/lib/auth-client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const eventTypes = [
  "Cleanup",
  "Plantation",
  "Donation",
  "Awareness",
  "Other",
];

export default function CreateEvent() {
  const { data: session } = authClient.useSession();
  const user = session?.user;

  const [eventData, setEventData] = useState<EventData>({
    title: "",
    description: "",
    eventType: "",
    thumbnail: "",
    location: "",
    eventDate: "",
  });

  const today = new Date();

  const localToday = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;

    setEventData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleEventTypeChange = (value: string | null) => {
  if (value === null) return;

  setEventData((previousData) => ({
    ...previousData,
    eventType: value,
  }));
};

  const handleCreateEvent = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!user) {
      alert("Please login first!");
      return;
    }

    if (eventData.eventDate <= localToday) {
      alert("Please select a future date.");
      return;
    }

    try {
      const data = await submitCreateEvent({
        ...eventData,
        name: user.name,
        email: user.email,
        image: user.image ?? null,
      });

      console.log("Response from server:", data);

      alert("Event created successfully!");

      setEventData({
        title: "",
        description: "",
        eventType: "",
        thumbnail: "",
        location: "",
        eventDate: "",
      });
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="container mx-auto max-w-2xl px-4 py-10">
      <Card>
        <CardHeader>
          <CardTitle>Create an Event</CardTitle>
          <CardDescription>
            Fill in the information below to create a new community event.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleCreateEvent} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="title">Event Title</Label>
              <Input
                id="title"
                name="title"
                placeholder="Enter event title"
                value={eventData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                placeholder="Describe your event"
                value={eventData.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Event Type</Label>
              <Select
                value={eventData.eventType}
                onValueChange={handleEventTypeChange}
                required
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select event type" />
                </SelectTrigger>

                <SelectContent>
                  {eventTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="thumbnail">Thumbnail URL</Label>
              <Input
                id="thumbnail"
                name="thumbnail"
                type="url"
                placeholder="Enter image URL"
                value={eventData.thumbnail}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                name="location"
                placeholder="Enter event location"
                value={eventData.location}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="eventDate">Event Date</Label>
              <Input
                id="eventDate"
                name="eventDate"
                type="date"
                min={localToday}
                value={eventData.eventDate}
                onChange={handleChange}
                required
              />
              <p className="text-sm text-muted-foreground">
                Only future dates are allowed.
              </p>
            </div>

            <CreateEventButton />
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
