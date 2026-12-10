import type { Metadata } from "next";

import Hero from "@/components/home/Hero";
import StudioStats from "@/components/home/StudioStats";
import ServicesSection from "@/components/home/ServicesSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Testimonials from "@/components/home/Testimonials";

export const metadata: Metadata = {
  title: "Architecture & Interior Design",
  description:
    "Sushrud Architecture Studio creates thoughtful architectural spaces and timeless interiors through purposeful design, creative planning, and a considered approach to every project.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Architecture & Interior Design | Sushrud Architecture Studio",
    description:
      "Explore thoughtful architecture and interior design by Sushrud Architecture Studio.",
    url: "/",
    type: "website",
  },
};

export default function Home() {
  return (
    <main>
      <Hero />
      <StudioStats />
      <ServicesSection />
      <WhyChooseUs />
      <Testimonials />
    </main>
  );
}