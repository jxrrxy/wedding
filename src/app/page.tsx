import { Countdown } from "@/components/Countdown";
import { CoupleStory } from "@/components/CoupleStory";
import { EventInfo } from "@/components/EventInfo";
import { FloatingPetals } from "@/components/FloatingPetals";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { LoadingScreen } from "@/components/LoadingScreen";
import { MapSection } from "@/components/MapSection";
import { ProgramTimeline } from "@/components/ProgramTimeline";
import { RSVPForm } from "@/components/RSVPForm";

type PageProps = {
  searchParams?: Promise<{
    guest?: string;
  }>;
};

export default async function Home({ searchParams }: PageProps) {
  const params = await searchParams;

  return (
    <main>
      <LoadingScreen />
      <FloatingPetals />
      <Hero />
      <CoupleStory />
      <EventInfo />
      <Countdown />
      <MapSection />
      <ProgramTimeline />
      <RSVPForm initialGuestId={params?.guest} />
      <Footer />
    </main>
  );
}
