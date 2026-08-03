import Countdown from "@/components/Countdown";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import Navbar from "@/components/navigation/Navbar";
import RSVP from "@/components/RSVP";
import Story from "@/components/Story";
import WeddingDetails from "@/components/WeddingDetails";

export default function Home() {
  return (
    <>
      <Navbar />

      <Hero />
      <Countdown />
      <Story />
      <WeddingDetails />
      <Gallery />
      <RSVP />
    </>
  );
}