
import Link from "next/link";

const EventCategories = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/event-categories`, {
    cache: "no-store",
  });

  const categories: string[] = await res.json();

  return (
    <section className="container mx-auto px-4 py-16">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold">
          Explore Events by Category
        </h2>

        <p className="text-gray-500 mt-3">
          Discover events and become a part of positive community change.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((category) => (
          <Link
            key={category}
            href={`/events/${encodeURIComponent(category)}`}
            className="border rounded-xl p-6 shadow-sm hover:shadow-lg transition text-center"
          >
            <h3 className="text-xl font-semibold">
              {category}
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              Explore {category} events.
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default EventCategories;
