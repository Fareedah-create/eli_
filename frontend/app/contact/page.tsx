import type { Metadata } from "next";
import Section from "@/components/Section";
import ContactIntro from "@/components/ContactIntro";
import ContactFormCard from "@/components/ContactFormCard";
import ContactOtherWays from "@/components/ContactOtherWays";
import "@/styles/contact.css";

export const metadata: Metadata = { title: "Contact — ELi" };

export default function ContactPage() {
  return (
    <div className="contact-page">
      {/* This page's own font pair (Bricolage Grotesque / DM Sans), distinct from
          the site's shared Nightly/Space Grotesk — loaded the same way the root
          layout loads its fonts (a plain <link>, not next/font). The root layout
          already preconnects to fonts.googleapis.com/fonts.gstatic.com. */}
      {/* eslint-disable-next-line @next/next/no-page-custom-font -- intentional:
          this font pair is scoped to this one page, not shared site-wide, so it
          belongs here rather than in a layout. */}
      <link
        href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700&family=DM+Sans:wght@400;500;600&display=swap"
        rel="stylesheet"
      />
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
