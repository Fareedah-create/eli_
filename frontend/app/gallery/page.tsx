import type { Metadata } from "next";
import GalleryHero from "@/components/GalleryHero";
import GalleryFeatured from "@/components/GalleryFeatured";
import GalleryBrowser from "@/components/GalleryBrowser";
import JoinSection from "@/components/JoinSection";
import "@/styles/gallery.css";

export const metadata: Metadata = {
  title: "Gallery — ELi",
  description:
    "Moments from the ELi community: Engineering Ladies Day, outreach, training and more.",
};

export default function GalleryPage() {
  return (
    <div className="gallery-page">
      <GalleryHero />
      <GalleryFeatured />
      <GalleryBrowser />
      <JoinSection />
    </div>
  );
}
