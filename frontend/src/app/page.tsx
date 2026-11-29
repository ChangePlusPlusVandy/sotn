import { ShieldCheck, Sparkles, Users } from "lucide-react";
import Hero from "@/components/landing/hero";
import SiteHeader from "@/components/landing/site-header";
import LandingSteps, { type LandingStep } from "@/components/landing/landing-steps";

const LANDING_STEPS: LandingStep[] = [
  {
    title: "Tell us about you",
    description: "About 5 minutes.",
    icon: <Users />,
  },
  {
    title: "See your matches",
    description: "Programs that fit you.",
    icon: <Sparkles />,
  },
  {
    title: "Hear from a real person",
    description: "A coordinator reaches out within 2 business days.",
    icon: <ShieldCheck />,
  },
];

const Home = () => {
  return (
    <>
      <SiteHeader />
      <main className="grid flex-1 items-center gap-10 px-5 pb-16 md:grid-cols-2 md:gap-16 md:px-16 md:pb-24">
        <Hero
          heading={
            <>
              Get involved with{" "}
              <span className="text-brand">Special Olympics Tennessee.</span>
            </>
          }
          description="Answer a few quick questions. We'll connect you with the right program and people."
          ctaLabel="Get started"
          ctaHref="/intake"
        />
        <LandingSteps steps={LANDING_STEPS} />
      </main>
    </>
  );
};

export default Home;
