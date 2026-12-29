import Image from "next/image";

const base = "https://images.pexels.com/photos";
const size = "?auto=compress&cs=tinysrgb&w=800";

const photos = [
  { src: `${base}/5029855/pexels-photo-5029855.jpeg${size}`, title: "Field Cleanup" },
  { src: `${base}/7656995/pexels-photo-7656995.jpeg${size}`, title: "Lakeside Cleanup" },
  { src: `${base}/36713503/pexels-photo-36713503/free-photo-of-volunteers-cleaning-beach-for-environmental-conservation.jpeg${size}`, title: "Beach Cleanup" },
  { src: `${base}/36713476/pexels-photo-36713476/free-photo-of-community-cleanup-in-forest-during-daylight.jpeg${size}`, title: "Forest Cleanup" },
  { src: `${base}/6995247/pexels-photo-6995247.jpeg${size}`, title: "Food Donation" },
  { src: `${base}/6995260/pexels-photo-6995260.jpeg${size}`, title: "Meal Distribution" },
];

const Gallery = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h2 className="mb-8 text-center text-3xl font-semibold text-stone-900">
        Our Gallery
      </h2>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo) => (
          <figure key={photo.src} className="overflow-hidden rounded-3xl bg-white shadow-sm">
            <Image
              src={photo.src}
              alt={photo.title}
              width={800}
              height={533}
              className="h-60 w-full object-cover"
            />
            <figcaption className="p-3 text-center text-sm font-medium text-stone-700">
              {photo.title}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default Gallery;