"use client";

import { useEffect, useRef } from "react";

const BRAND_WORDS = [
  "Inclusive",
  "Empowering",
  "Creative",
  "Forward-thinking",
  "Vibrant",
  "Supportive",
  "Collaborative",
  "Diverse",
  "Visionary",
  "Proactive",
  "Adaptable",
  "Welcoming",
  "Passionate",
  "Fun-loving",
  "Caring",
  "Trailblazing",
  "Courageous",
  "Impactful",
];
const ONE_LOOP = BRAND_WORDS.map((w) => `${w}.`).join(" ");
const RIBBON_TEXT = `${ONE_LOOP} ${ONE_LOOP}`;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export default function Ribbon() {
  const ribbonRef = useRef<HTMLDivElement>(null);
  const textPathRef = useRef<SVGTextPathElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ribbon = ribbonRef.current;
    const textPath = textPathRef.current;
    if (!ribbon || !textPath || reduceMotion) return;

    let ticking = false;
    const update = () => {
      const r = ribbon.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = clamp((vh - r.top) / (vh + r.height), 0, 1);
      textPath.setAttribute("startOffset", (-p * 900).toFixed(1));
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="ribbon" ref={ribbonRef} aria-hidden="true">
      <svg viewBox="0 0 1440 190" preserveAspectRatio="xMidYMid slice">
        <defs>
          <path
            id="wave"
            d="M-40 120 C 180 30, 380 30, 600 100 S 1020 170, 1240 90 S 1440 40, 1560 80"
          />
        </defs>
        <use href="#wave" className="ribbon__edge" />
        <use href="#wave" className="ribbon__band" />
        <text className="ribbon__text" dy="7">
          <textPath ref={textPathRef} href="#wave" startOffset="0">
            {RIBBON_TEXT}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
