
import type { Metadata } from "next";

import ContactPageClient from "@/components/contact/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Sushrud Design to discuss architecture, interior design, project management consultancy, evaluation, and liaisoning services.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Sushrud Design",
    description:
      "Get in touch with Sushrud Design to discuss your architecture, interior design, and project consultancy requirements.",
    url: "/contact",
    type: "website",
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
