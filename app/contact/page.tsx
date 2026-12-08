import type { Metadata } from "next";
import ContactPageClient from "@/components/contact/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Us | Sushrud Architecture Studio",
  description:
    "Get in touch with Sushrud Architecture Studio for architecture, interior design, project management consultancy, evaluation, and liaisoning services.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}