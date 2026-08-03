import Countdown from "@/components/Countdown";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Story from "@/components/Story";

export default function Home() {
  return (
    <>
      <Navbar />

      <Hero />
      <Countdown />
      <Story />

    </>
  );
}