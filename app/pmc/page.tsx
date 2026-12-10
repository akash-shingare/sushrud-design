import type { Metadata } from "next";

import PMCHero from "@/components/pmc/PMCHero";
import PMCIntro from "@/components/pmc/PMCIntro";
import PMCWhatWeDo from "@/components/pmc/PMCWhatWeDo";
import PMCApproach from "@/components/pmc/PMCApproach";
import PMCVisionValues from "@/components/pmc/PMCVisionValues";
import PMCSectors from "@/components/pmc/PMCSectors";

export const metadata: Metadata = {
  title: "Project Management Consultancy",
  description:
    "Sushrud Architecture Studio provides project management consultancy across the Mumbai Metropolitan Region, focusing on project coordination, planning, and structured project delivery.",
  alternates: {
    canonical: "/pmc",
  },
  openGraph: {
    title: "Project Management Consultancy | Sushrud Architecture Studio",
    description:
      "Explore project management consultancy, project coordination, planning, and delivery services across the Mumbai Metropolitan Region.",
    url: "/pmc",
    type: "website",
  },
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