import type { Metadata } from "next";

import StudioHero from "@/components/studio/StudioHero";
import StudioIntro from "@/components/studio/StudioIntro";
import StudioValues from "@/components/studio/StudioValues";
import StudioProcess from "@/components/studio/StudioProcess";
import StudioGallery from "@/components/studio/StudioGallery";
import StudioCTA from "@/components/studio/StudioCTA";

export const metadata: Metadata = {
  title: "Our Studio",
  description:
    "Discover Sushrud Architecture Studio, our design philosophy, core values, creative process, and approach to thoughtful architecture and interior design.",
  alternates: {
    canonical: "/studio",
  },
  openGraph: {
    title: "Our Studio | Sushrud Architecture Studio",
    description:
      "Get to know Sushrud Architecture Studio, our design philosophy, values, and approach to architecture and interiors.",
    url: "/studio",
    type: "website",
  },
};

export default function StudioPage() {
  return (
    <main>
      <StudioHero />
      <StudioIntro />
      <StudioValues />
      <StudioProcess />
      <StudioGallery />
      {/* <StudioCTA /> */}
    </main>
  );
}