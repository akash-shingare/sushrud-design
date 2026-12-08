import type { Metadata } from "next";

import PMCHero from "@/components/pmc/PMCHero";
import PMCIntro from "@/components/pmc/PMCIntro";
import PMCWhatWeDo from "@/components/pmc/PMCWhatWeDo";
import PMCApproach from "@/components/pmc/PMCApproach";
import PMCVisionValues from "@/components/pmc/PMCVisionValues";
import PMCSectors from "@/components/pmc/PMCSectors";

export const metadata: Metadata = {
  title: "Project Management Consultancy | Sushrud Designs",
  description:
    "Sushrud Designs provides project management consultancy for the Mumbai Metropolitan Region, bringing experience, coordination, and structured project delivery.",
};

export default function PMCPage() {
  return (
    <main className="w-full overflow-hidden">
      <PMCHero />
      <PMCIntro />
      <PMCWhatWeDo />
      <PMCApproach />
      <PMCVisionValues />
      <PMCSectors />
    </main>
  );
}