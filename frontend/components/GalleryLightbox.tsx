"use client";

import { useEffect, useRef } from "react";
import type { KeyboardEvent, MouseEvent, PointerEvent } from "react";
import GalleryMedia from "./GalleryMedia";
import { getCategory, type GalleryItem } from "@/lib/gallery";

type GalleryLightboxProps = {
  items: GalleryItem[];
  /** Index of the open photo in `items`, or null when closed */
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
};

// Full-screen photo viewer built on the native <dialog> element:
// showModal() traps focus and blocks the page behind it for free.
export default function GalleryLightbox({ items, index, onChange, onClose }: GalleryLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const swipeStartX = useRef<number | null>(null);
  const returnFocusTo = useRef<HTMLElement | null>(null);

  // Open/close the dialog to match the `index` prop. On close, put keyboard
  // focus back on whatever opened it (it can only move once the dialog is shut).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (index !== null && !dialog.open) {
      returnFocusTo.current = document.activeElement as HTMLElement | null;
      dialog.showModal();
    }
    if (index === null && dialog.open) {
      dialog.close();
      returnFocusTo.current?.focus();
    }
  }, [index]);

  const item = index !== null ? items[index] : undefined;
  const hasMany = items.length > 1;

  function step(direction: 1 | -1) {
    if (index === null) return;
    // The remainder (%) wraps around: last → first, first → last.
    onChange((index + direction + items.length) % items.length);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  }

  // Clicking the dark backdrop (the dialog itself, not its content) closes it.
  function handleClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) onClose();
  }

  // Swipe left/right on touch screens, using the Pointer Events API.
  function handlePointerDown(event: PointerEvent<HTMLDialogElement>) {
    swipeStartX.current = event.clientX;
  }
  function handlePointerUp(event: PointerEvent<HTMLDialogElement>) {
    if (swipeStartX.current === null) return;
    const distance = event.clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (Math.abs(distance) > 50) step(distance < 0 ? 1 : -1);
  }

  return (
    <dialog
      ref={dialogRef}
      className="gallery-lightbox"
      aria-label="Photo viewer"
      onCancel={(event) => {
        // Escape key: let React state drive the close.
        event.preventDefault();
        onClose();
      }}
      onKeyDown={handleKeyDown}
      onClick={handleClick}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      {item && (
        <div className="gallery-lightbox__inner">
          <button
            type="button"
            className="gallery-round-btn gallery-lightbox__close"
            onClick={onClose}
            aria-label="Close photo viewer"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>

          {hasMany && (
            <button
              type="button"
              className="gallery-round-btn gallery-lightbox__prev"
              onClick={() => step(-1)}
              aria-label="Previous photo"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
          )}

          <figure className="gallery-lightbox__figure">
            <GalleryMedia item={item} className="gallery-lightbox__media" />
            <figcaption className="gallery-lightbox__caption">
              <span className="gallery-tag">{getCategory(item.category).label}</span>
              <b>{item.title}</b>
              {(item.date || item.caption) && (
                <span>{[item.date, item.caption].filter(Boolean).join(" · ")}</span>
              )}
              <span className="gallery-lightbox__count">
                {(index ?? 0) + 1} / {items.length}
              </span>
            </figcaption>
          </figure>

          {hasMany && (
            <button
              type="button"
              className="gallery-round-btn gallery-lightbox__next"
              onClick={() => step(1)}
              aria-label="Next photo"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>
      )}
    </dialog>
  );
}
