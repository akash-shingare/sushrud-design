
import type { Metadata } from "next";

import ServicesHero from "@/components/services/ServicesHero";
import ServicesOverview from "@/components/services/ServicesOverview";
import WhyChooseUs from "@/components/services/WhyChooseUs";

export const metadata: Metadata = {
  title: "Our Services | Sushrud Architecture Studio",
  description:
    "Explore architectural design, interior design, project management, construction consultancy, planning, and landscape services by Sushrud Architecture Studio.",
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
