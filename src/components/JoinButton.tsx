"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

export default function JoinButton({ eventId }: { eventId: string }) {
  const router = useRouter();
  const { data: session } = authClient.useSession();

  const handleJoin = async () => {
    if (!session?.user) {
      toast.error("Please login first!");
      router.push("/login");
      return;
    }

    const res = await fetch(`${process.env.NEXR_PUBLIC_API_URL}/joined-events`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ eventId, email: session.user.email }),
    });
    const data = await res.json();

    toast.success(data.message);
  };

  return (
    <button
      type="button"
      onClick={handleJoin}
      className="mt-4 rounded-full bg-emerald-800 px-6 py-3 text-white hover:bg-emerald-700"
    >
      Join Event
    </button>
  );
}