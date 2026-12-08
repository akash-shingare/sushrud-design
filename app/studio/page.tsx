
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
    "Discover Sushrud Architecture Studio, our design philosophy, values and approach to thoughtful architecture and interiors.",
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
