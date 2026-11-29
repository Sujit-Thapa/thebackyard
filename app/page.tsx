import Chalkboard from "../components/chalkboard";
import Events from "../components/events";
import Faq from "../components/faq";
import Footer from "../components/footer";
import Guests from "../components/guests";
import Hero from "../components/hero";
import MobileBookBar from "../components/mobile-book-bar";
import Navbar from "../components/navbar";
import PaperMenu from "../components/paper-menu";
import Reservation from "../components/reservation";
import { openingHoursSpecification } from "../lib/hours";

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "The Backyard",
  description: "Wood-fired food, cold drinks and a garden out back.",
  servesCuisine: ["American", "Italian", "Grill"],
  priceRange: "$$",
  telephone: "+1-555-123-4567",
  acceptsReservations: true,
  address: {
    "@type": "PostalAddress",
    streetAddress: "123 Backyard Lane",
    addressLocality: "Downtown District",
  },
  openingHoursSpecification: openingHoursSpecification(),
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }}
      />
      <Navbar />
      <main>
        <Hero />
        <PaperMenu />
        <Chalkboard />
        <Events />
        <Guests />
        <Reservation />
        <Faq />
      </main>
      <Footer />
      <MobileBookBar />
    </>
  );
}
