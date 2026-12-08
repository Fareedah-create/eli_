import type { CSSProperties } from "react";

type StickerDef = {
  src: string;
  alt: string;
  rotate: string;
  spin?: boolean;
};

const STICKERS: StickerDef[] = [
  { src: "/assets/img/hardhat.svg", alt: "Hard hat", rotate: "-10deg" },
  { src: "/assets/img/gear-pink.svg", alt: "Gear", rotate: "8deg", spin: true },
  { src: "/assets/img/sparkle-fat.svg", alt: "Sparkle", rotate: "-6deg" },
  { src: "/assets/img/wrench.svg", alt: "Wrench", rotate: "12deg" },
  { src: "/assets/img/goggles.svg", alt: "Safety goggles", rotate: "-9deg" },
];

export default function ContactStickerRow() {
  return (
    <div className="cp-sticker-row" aria-hidden="true">
      {STICKERS.map((sticker) => (
        <div
          key={sticker.alt}
          className={`cp-sticker${sticker.spin ? " cp-sticker--spin" : ""}`}
          style={{ "--cp-r": sticker.rotate } as CSSProperties}
        >
          <img src={sticker.src} alt="" width={46} height={46} />
        </div>
      ))}
    </div>
  );
}
