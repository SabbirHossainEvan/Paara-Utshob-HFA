import Hero from "@/components/sections/Hero";
import Countdown from "@/components/sections/Countdown";
import Welcome from "@/components/sections/Welcome";
import Highlights from "@/components/sections/Highlights";
import Zones from "@/components/sections/Zones";
import Venue from "@/components/sections/Venue";
import Rsvp from "@/components/sections/Rsvp";
import Partners from "@/components/sections/Partners";
import Footer from "@/components/sections/Footer";
import ScrollProgress from "@/components/sections/ScrollProgress";
import { MarqueeBanner } from "@/components/decorations";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-background text-foreground">
      <ScrollProgress />
      <Hero />
      <Countdown />
      <MarqueeBanner
        items={[
          "You are invited",
          "4 December 2026",
          "Baridhara Diplomatic Zone",
          "Changing Country through Communities",
          "Celebrating Kindness & Care",
          "Heroes for All",
        ]}
      />
      <Welcome />
      <Highlights />
      <MarqueeBanner
        reverse
        items={[
          "Fun Carnival Games",
          "Pet Parade",
          "Kindness Corner",
          "Puppet Show",
          "Parrot Fortune Telling",
          "Street Games",
          "Stage Shows",
          "Local Handicrafts",
        ]}
      />
      {/* <Zones /> */}
      <Venue />
      <MarqueeBanner
        items={[
          "RSVP · 01320-760644",
          "Scan for more",
          "4 December 2026",
          "11:00 AM inauguration",
          "Free street parking on Rd. 3",
        ]}
      />
      <Rsvp />
      <Partners />
      <Footer />
    </main>
  );
}
