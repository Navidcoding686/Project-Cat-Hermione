import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import ManageCard from "@/components/manageCard";

const manageEvents = async() => {
    const session = await auth.api.getSession({
    headers: await headers() 
})

const user = session?.user;
const res = await fetch(`http://localhost:8000/managed-events/${user?.email}`);
const data = await res.json();
console.log(data);
    return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">
        My Created Events
      </h1>

      <ManageCard events={data} />
    </div>
  );
};

export default manageEvents;