
import Banner from "@/components/Banner";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Navbar from "@/components/Navbar";
import Newsletter from "@/components/Newsletter";
import RecentEvents from "@/components/RecentEvents";
import EventCategories from "@/components/EventCategories.tsx"

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Banner />
        <RecentEvents />
        <EventCategories />
        <Gallery />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
