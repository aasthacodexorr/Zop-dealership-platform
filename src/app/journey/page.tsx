import type { Metadata } from "next";
import { EndCtaSection } from "@/components/sections/end-cta-section";
import { JourneyTimeline } from "@/components/sections/journey-timeline";

export const metadata: Metadata = {
  title: "The vehicle journey | ZOP Dealer",
  description:
    "Follow a car from its auction purchase to a completed sale. Explore ownership, inspections, advertising, test drives, Dealertrack financing, delivery, gross and commission.",
};

export default function JourneyPage() {
  return (
    <main id="main" className="jr-full bg-white">
      <section className="jr-intro container w-[min(86%,1320px)] max-[1180px]:w-[89%] max-[980px]:w-[90%] max-[760px]:w-[89%] max-[380px]:w-[92%] mx-auto pt-[clamp(48px,5vw,86px)] pb-[clamp(40px,4vw,64px)] max-[760px]:pt-[40px] max-[760px]:pb-[27px]">
        <div className="label flex items-center text-[0.875rem] font-bold tracking-[0.115em] uppercase gap-[10px] text-[#d73c26] mb-[14px]">
          The vehicle journey
        </div>
        <h1 className="text-[clamp(3rem,5.15vw,5rem)] max-[760px]:text-[clamp(1.65rem,8vw,3.15rem)] leading-[1.044] tracking-[-0.064em] font-bold max-[760px]:[text-wrap:pretty]">
          From purchase to sold<span className="text-[var(--orange)]">.</span>
        </h1>
        <p className="mt-[17px] max-[760px]:mt-[12px] max-w-[47em] text-[clamp(1.03rem,1.48vw,1.25rem)] max-[760px]:text-[1.02rem] leading-[1.48] text-[var(--p)] tracking-[-0.015em]">
          Follow one stock number through ZOP, from the auction invoice to the sales commission.
        </p>
      </section>

      <JourneyTimeline />

      <EndCtaSection
        heading="Walk through a deal with us."
        description="See how ZOP keeps every part of a vehicle’s history together."
      />
    </main>
  );
}
