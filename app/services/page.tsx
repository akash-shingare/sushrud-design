import type { Metadata } from "next";

import ServicesHero from "@/components/services/ServicesHero";
import ServicesOverview from "@/components/services/ServicesOverview";
import WhyChooseUs from "@/components/services/WhyChooseUs";

export const metadata: Metadata = {
  title: "Architecture & Interior Design Services",
  description:
    "Explore architectural design, interior design, project management, construction consultancy, planning, and landscape services offered by Sushrud Architecture Studio.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Architecture & Interior Design Services | Sushrud Architecture Studio",
    description:
      "Discover architecture, interior design, project management, construction consultancy, planning, and landscape services.",
    url: "/services",
    type: "website",
  },
};

export default function ServicesPage() {
  return (
    <main className="w-full overflow-hidden">
      <ServicesHero />
      <ServicesOverview />
      <WhyChooseUs />
    </main>
  );
}