import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import Section from "@/components/Section";
import ContactIntro from "@/components/ContactIntro";
import ContactFormCard from "@/components/ContactFormCard";
import ContactOtherWays from "@/components/ContactOtherWays";
import "@/styles/contact.css";

// This page's own font pair (Bricolage Grotesque / DM Sans), distinct from the
// site's shared Nightly/Space Grotesk — see frontend/docs/decisions.md.
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--cp-font-heading",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--cp-font-body",
  display: "swap",
});

export const metadata: Metadata = { title: "Contact — ELi" };

export default function ContactFaqPage() {
  return (
    <div className={`contact-page ${bricolage.variable} ${dmSans.variable}`}>
      <Section id="contact-hero" ariaLabelledBy="contact-hero-heading">
        <div className="cp-hero">
          <ContactIntro />
          <ContactFormCard />
        </div>
      </Section>
      <Section id="contact-other-ways" ariaLabelledBy="contact-other-ways-heading">
        <ContactOtherWays />
      </Section>
    </div>
  );
}
