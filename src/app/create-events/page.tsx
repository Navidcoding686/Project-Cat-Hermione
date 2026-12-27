
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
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

export default function CreateEventPage() {
  const [eventData, setEventData] = useState({
    title: "",
    description: "",
    eventType: "",
    thumbnail: "",
    location: "",
    eventDate: "",
  });

  const today = new Date();
  const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    setEventData((previousData) => {
      const updatedData = {
        ...previousData,
        [name]: value,
      };


      return updatedData;
    });
  };

  const handleEventTypeChange = (value: string) => {
    setEventData((previousData) => {
      const updatedData = {
        ...previousData,
        eventType: value,
      };
 

      return updatedData;
    });
  };

  const handleCreateEvent = async (
  event: React.FormEvent<HTMLFormElement>
) => {
  event.preventDefault();


  if (eventData.eventDate <= localToday) {
    alert("Please select a future date.");
    return;
  }

  try {
  
    const res = await fetch("http://localhost:8000/create-events", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(eventData),
    });
    

    const data = await res.json();

    console.log("Response from server:", data);

    if (!res.ok) {
      throw new Error("Failed to create event");
    }

    alert("Event form submitted successfully!");
  } catch (error) {
    console.error("Error:", error);
    alert("Something went wrong!");
  }
};

  return (
    <div className="min-h-screen bg-stone-50 px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle className="text-2xl font-bold">
              Create an Event
            </CardTitle>
            <CardDescription>
              Fill in the details to create your community event.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form
              onSubmit={handleCreateEvent}
              className="space-y-5"
            >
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
                <Label htmlFor="description">
                  Description
                </Label>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="Describe your event..."
                  rows={4}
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
                <Label htmlFor="thumbnail">
                  Thumbnail Image URL
                </Label>
                <Input
                  id="thumbnail"
                  name="thumbnail"
                  type="url"
                  placeholder="https://example.com/image.jpg"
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
                <p className="text-xs text-muted-foreground">
                  Only future dates are allowed.
                </p>
              </div>

              <Button type="submit" className="w-full">
                Create Event
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
