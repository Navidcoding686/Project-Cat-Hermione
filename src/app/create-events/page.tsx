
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
  const [eventDate, setEventDate] = useState("");

  const today = new Date();
  const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const handleCreateEvent = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (eventDate <= localToday) {
      alert("Please select a future date.");
      return;
    }

    const formData = new FormData(e.currentTarget);
    const eventData = Object.fromEntries(formData.entries());

    console.log("Event Data:", eventData);

    alert("Event form submitted successfully!");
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
            <form onSubmit={handleCreateEvent} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="title">Event Title</Label>
                <Input
                  id="title"
                  name="title"
                  placeholder="Enter event title"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="Describe your event..."
                  rows={4}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>Event Type</Label>
                <Select name="eventType" required>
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
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  name="location"
                  placeholder="Enter event location"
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
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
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
