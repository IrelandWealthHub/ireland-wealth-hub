import { HeroSection } from "@/components/sections/HeroSection";
import { HealthWellness } from "@/components/sections/HealthWellness";
import { InvestingTips } from "@/components/sections/InvestingTips";
import { IrishSayings } from "@/components/sections/IrishSayings";
import { PlacesToVisit } from "@/components/sections/PlacesToVisit";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IrishSayings />
      <InvestingTips />
      <HealthWellness />
      <PlacesToVisit />
    </>
  );
}
