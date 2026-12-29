"use client";
import { ArrowUpRight, CalendarDays, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import { authClient } from "@/lib/auth-client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"


export default function Navbar() {
   const { data:session} = authClient.useSession();
   const user  = session?.user;
   
   const handleSignOut = async () => {
    authClient.signOut();
   }

  return (
    <nav
      aria-label="Main navigation"
      className="border-b border-stone-200/80 bg-white/90 shadow-sm shadow-stone-900/[0.03] backdrop-blur"
    >
      <div className="container mx-auto grid grid-cols-1 items-center gap-4 px-4 py-4 sm:grid-cols-[1fr_auto_1fr] sm:py-5">
        <div className="flex items-center justify-center gap-3 sm:justify-self-start">
          <span className="flex size-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-700 text-white shadow-md shadow-emerald-900/15">
            <UsersRound aria-hidden="true" className="size-5" strokeWidth={2.2} />
          </span>
          <span className="text-xl font-bold tracking-tight text-stone-900">
            TogetherWe
          </span>
        </div>
        <Button
          className="h-11 justify-self-center rounded-full border border-emerald-200/80 bg-emerald-50/80 px-5 text-emerald-950 shadow-sm shadow-emerald-950/5 transition hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-100 hover:shadow-md"
          variant="outline"
          size="lg"
        >
          <CalendarDays aria-hidden="true" />
          <Link
          href="/upcoming-events"
          >
          Upcoming Events
          </Link>
          <ArrowUpRight aria-hidden="true" className="text-emerald-700" />
        </Button>
        <div className="flex items-center justify-center gap-2 sm:justify-self-end">
           <ThemeToggle />

       {
user ? 
  <Popover>
  <PopoverTrigger
  render={
    <button type="button">
      <Avatar>
        <AvatarImage
          referrerPolicy="no-referrer"
          src={user?.image as string}
        />
        <AvatarFallback>{user?.name.charAt(0)}</AvatarFallback>
      </Avatar>
    </button>
  }
/>
  <PopoverContent>
    <PopoverHeader>
      <PopoverTitle>{user?.name}</PopoverTitle>
      <PopoverDescription>{user?.email}</PopoverDescription>
      <PopoverDescription><Link href="/create-events">Create Event</Link></PopoverDescription>
      <PopoverDescription><Link href="/joined-events">Joined Events</Link></PopoverDescription>
      <PopoverDescription><Link href="/manageEvents">Manage Event</Link></PopoverDescription>
      <Button onClick = {handleSignOut} variant="destructive">Sign Out</Button>
    </PopoverHeader>
  </PopoverContent>
</Popover>: <>
<Link
  href="/login"
  className="inline-flex h-10 items-center justify-center rounded-full bg-emerald-800 px-5 text-white shadow-sm hover:bg-emerald-700"
>
  Log In
</Link>
          <Link
  href="/signup"
  className="inline-flex h-10 items-center justify-center rounded-full bg-emerald-800 px-5 text-white shadow-sm hover:bg-emerald-700"
>
  Sign Up
</Link>
</>
       }    
          
          
        </div>
      </div>
    </nav>
  );
}
