import type { Metadata } from "next";

import ContactPageClient from "@/components/contact/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Sushrud Architecture Studio to discuss architecture, interior design, project management consultancy, evaluation, and liaisoning services.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Sushrud Architecture Studio",
    description:
      "Get in touch with Sushrud Architecture Studio to discuss your architecture, interior design, and project consultancy requirements.",
    url: "/contact",
    type: "website",
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}