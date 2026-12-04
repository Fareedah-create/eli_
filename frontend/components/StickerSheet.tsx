"use client";

import { useEffect, useRef } from "react";
import Sticker, { type StickerConfig } from "./Sticker";
import Button from "./Button";

const STICKERS: StickerConfig[] = [
  { key: "hardhat", src: "/assets/img/hardhat.svg", x: 0.18, y: 0.2, r: -9, w: 30 },
  { key: "goggles", src: "/assets/img/goggles.svg", x: 0.8, y: 0.18, r: 7, w: 30 },
  { key: "gear-pink", src: "/assets/img/gear-pink.svg", x: 0.16, y: 0.78, r: 0, w: 23 },
  { key: "blocks", src: "/assets/img/blocks.svg", x: 0.82, y: 0.76, r: -4, w: 26 },
  { key: "spring", src: "/assets/img/spring.svg", x: 0.5, y: 0.88, r: 6, w: 25 },
  { key: "starburst", src: "/assets/img/starburst.svg", x: 0.07, y: 0.48, r: 12, w: 13 },
  { key: "sparkle-fat", src: "/assets/img/sparkle-fat.svg", x: 0.5, y: 0.1, r: 0, w: 10 },
  { key: "sparkle-thin", src: "/assets/img/sparkle-thin.svg", x: 0.93, y: 0.47, r: 0, w: 12 },
];

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const rand = (lo: number, hi: number) => lo + Math.random() * (hi - lo);

const place = (el: HTMLImageElement, x: number, y: number, r?: number) => {
  el.style.setProperty("--x", x.toFixed(4));
  el.style.setProperty("--y", y.toFixed(4));
  if (r !== undefined) el.style.setProperty("--r", r.toFixed(1));
};

type DragState = {
  el: HTMLImageElement;
  box: DOMRect;
  dx: number;
  dy: number;
};

export default function StickerSheet() {
  const sheetRef = useRef<HTMLDivElement>(null);
  const stickerRefs = useRef<(HTMLImageElement | null)[]>([]);
  const dragRef = useRef<DragState | null>(null);

  useEffect(() => {
    const sheet = sheetRef.current;
    if (!sheet) return;

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement;
      const el = target.closest<HTMLImageElement>(".sticker");
      if (!el) return;
      e.preventDefault();
      const box = sheet.getBoundingClientRect();
      const x = parseFloat(el.style.getPropertyValue("--x"));
      const y = parseFloat(el.style.getPropertyValue("--y"));
      dragRef.current = {
        el,
        box,
        dx: (e.clientX - box.left) / box.width - x,
        dy: (e.clientY - box.top) / box.height - y,
      };
      el.setPointerCapture(e.pointerId);
      el.classList.add("is-lifted");
    };

    const onPointerMove = (e: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag) return;
      const { el, box, dx, dy } = drag;
      const x = clamp((e.clientX - box.left) / box.width - dx, 0.05, 0.95);
      const y = clamp((e.clientY - box.top) / box.height - dy, 0.05, 0.95);
      place(el, x, y);
    };

    const onDrop = () => {
      const drag = dragRef.current;
      if (!drag) return;
      const { el } = drag;
      el.classList.remove("is-lifted");
      const r = clamp(parseFloat(el.style.getPropertyValue("--r")) + rand(-7, 7), -16, 16);
      el.style.setProperty("--r", r.toFixed(1));
      dragRef.current = null;
    };

    sheet.addEventListener("pointerdown", onPointerDown);
    sheet.addEventListener("pointermove", onPointerMove);
    sheet.addEventListener("pointerup", onDrop);
    sheet.addEventListener("pointercancel", onDrop);
    return () => {
      sheet.removeEventListener("pointerdown", onPointerDown);
      sheet.removeEventListener("pointermove", onPointerMove);
      sheet.removeEventListener("pointerup", onDrop);
      sheet.removeEventListener("pointercancel", onDrop);
    };
  }, []);

  const handleShuffle = () => {
    const sheet = sheetRef.current;
    if (!sheet) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stickers = stickerRefs.current.filter((el): el is HTMLImageElement => el !== null);
    const start = rand(0, Math.PI * 2);
    const order = [...stickers].sort(() => Math.random() - 0.5);

    sheet.classList.add("is-shuffling");
    order.forEach((el, i) => {
      const a = start + (i / order.length) * Math.PI * 2 + rand(-0.25, 0.25);
      const rad = rand(0.34, 0.41);
      place(
        el,
        clamp(0.5 + Math.cos(a) * rad, 0.08, 0.92),
        clamp(0.48 + Math.sin(a) * rad, 0.08, 0.92),
        rand(-14, 14),
      );
    });
    setTimeout(() => sheet.classList.remove("is-shuffling"), reduceMotion ? 0 : 700);
  };

  return (
    <figure className="sheet-wrap">
      <div className="sheet" id="sheet" ref={sheetRef}>
        <img
          className="sheet__stamp"
          src="/assets/img/stamp.svg"
          alt="The ELi stamp logo"
          width={235}
          height={229}
        />
        {STICKERS.map((config, i) => (
          <Sticker
            key={config.key}
            config={config}
            index={i}
            ref={(el) => {
              stickerRefs.current[i] = el;
            }}
          />
        ))}
      </div>
      <figcaption className="sheet__hint">
        <span>Psst, the stickers move. Drag them around.</span>
        <Button variant="paper" size="sm" onClick={handleShuffle}>
          Shuffle stickers
        </Button>
      </figcaption>
    </figure>
  );
}
