"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { EventData } from "@/components/CreateEventButton";
import { authClient } from "@/lib/auth-client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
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

interface EditInfoProps {
  event: {
    _id: string;
    title: string;
    description: string;
    eventType: string;
    thumbnail: string;
    location: string;
    eventDate: string;
  };
}

const EditInfo = ({ event }: EditInfoProps) => {
    console.log(event);
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const user = session?.user;

  const [open, setOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const getCurrentData = () => ({
    title: event.title,
    description: event.description,
    eventType: event.eventType,
    thumbnail: event.thumbnail,
    location: event.location,
    eventDate: event.eventDate.slice(0, 10),
  });

  const [eventData, setEventData] = useState<EventData>(getCurrentData);
  

  const today = new Date();

  const localToday = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  const handleOpenChange = (isOpen: boolean) => {
    if (isOpen) setEventData(getCurrentData());
    setOpen(isOpen);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setEventData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleEventTypeChange = (value: string | null) => {
    setEventData((previousData) => ({
      ...previousData,
      eventType: value ?? "",
    }));
  };

  const handleUpdateEvent = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!user) {
      alert("Please login first!");
      return;
    }

    if (eventData.eventDate <= localToday) {
      alert("Please select a future date.");
      return;
    }

    setIsSaving(true);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/managed-events/${event._id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(eventData),
        }
      );

      if (!res.ok) {
        throw new Error("Update failed");
      }

      alert("Event updated successfully!");
      setOpen(false);
      router.refresh();
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong!");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger>Edit</DialogTrigger>

      <DialogContent className="max-h-[90vh] overflow-y-auto p-0 sm:max-w-2xl">
        <Card className="ring-0">
          <CardHeader>
            <CardTitle>
              <DialogTitle>Edit Event</DialogTitle>
            </CardTitle>
            <CardDescription>
              <DialogDescription>
                Update the information below to edit your community event.
              </DialogDescription>
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleUpdateEvent} className="space-y-5">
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

              <Button type="submit" className="w-full" disabled={isSaving}>
                {isSaving ? "Updating..." : "Update Event"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </DialogContent>
    </Dialog>
  );
};

export default EditInfo;