import type { Metadata } from "next";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact Cleaning Boca Raton | Free Quote",
  description:
    "Contact Cleaning Boca Raton for residential and commercial cleaning quotes in Boca Raton and Palm Beach County. We typically respond within 24 hours.",
  alternates: { canonical: "https://cleaningbocaraton.com/contact" },
  openGraph: {
    title: "Contact Cleaning Boca Raton | Free Quote",
    description:
      "Request a cleaning quote for Boca Raton homes and workplaces. Email hello@cleaningbocaraton.com or use the form.",
    type: "website",
    url: "https://cleaningbocaraton.com/contact",
    siteName: "Cleaning Boca Raton",
  },
  twitter: {
    card: "summary",
    title: "Contact Cleaning Boca Raton | Free Quote",
    description:
      "Request a cleaning quote for Boca Raton homes and workplaces.",
  },
};

export default function ContactPage() {
  return (
    <div className="pt-20">
      <Contact />
    </div>
  );
}
