"use client"

import { useCallback, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

type Shown = { src: string; alt: string; width: number; height: number; pinned: boolean };

// Shows any img[data-zoom] whole, over the page.
// Hover (a mouse): after a short pause the full screenshot appears and follows the pointer's stay on the image;
// leaving the image closes it. A click or tap on [data-zoom-open] (a button, so Enter works too) or on an
// img[data-zoom-tap] opens it held,
// with a close button, until Escape, a click or the button closes it.
export default function ImageZoom() {
  const [shown, setShown] = useState<Shown | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const hovered = useRef<HTMLImageElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const pinnedNow = useRef(false);
  pinnedNow.current = !!shown?.pinned;

  const read = (img: HTMLImageElement, pinned: boolean): Shown => ({
    src: img.dataset.zoomSrc || img.currentSrc || img.src,
    alt: img.alt,
    width: Number(img.dataset.zoomWidth) || img.naturalWidth || 1600,
    height: Number(img.dataset.zoomHeight) || img.naturalHeight || 1000,
    pinned,
  });

  const close = useCallback(() => {
    window.clearTimeout(timer.current);
    hovered.current = null;
    const wasPinned = pinnedNow.current;
    setShown(null);
    if (wasPinned) opener.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const mouse = matchMedia("(hover: hover) and (pointer: fine)");
    const zoomable = (t: EventTarget | null) =>
      t instanceof Element ? (t.closest("img[data-zoom]") as HTMLImageElement | null) : null;
    const trigger = (t: EventTarget | null) =>
      t instanceof Element ? (t.closest("[data-zoom-open], img[data-zoom-tap]") as HTMLElement | null) : null;
    const imgOf = (el: HTMLElement) =>
      (el.matches("img[data-zoom]") ? el : el.querySelector("img[data-zoom]")) as HTMLImageElement | null;

    const onOver = (e: PointerEvent) => {
      if (!mouse.matches || e.pointerType !== "mouse") return;
      const img = zoomable(e.target);
      if (!img || img === hovered.current) return;
      hovered.current = img;
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => {
        if (hovered.current === img) setShown((s) => (s?.pinned ? s : read(img, false)));
      }, img.closest("[data-scan]") ? 800 : 300); // let the card's scan line finish first
    };
    const onOut = (e: PointerEvent) => {
      const img = zoomable(e.target);
      if (!img || (e.relatedTarget instanceof Node && img.contains(e.relatedTarget))) return;
      if (hovered.current !== img) return;
      hovered.current = null;
      window.clearTimeout(timer.current);
      setShown((s) => (s?.pinned ? s : null));
    };
    const open = (el: HTMLElement) => {
      const img = imgOf(el);
      if (!img) return;
      opener.current = el;
      window.clearTimeout(timer.current);
      setShown(read(img, true));
    };
    const onClick = (e: MouseEvent) => {
      const el = trigger(e.target);
      if (!el || el.closest("a")) return;
      e.preventDefault();
      open(el);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
    };
    const onScroll = () => setShown((s) => (s?.pinned ? s : null));

    document.addEventListener("pointerover", onOver);
    document.addEventListener("pointerout", onOut);
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer.current);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, [close]);

  // A held view takes the focus to its close button and keeps the page from scrolling under it
  useEffect(() => {
    if (!shown?.pinned) return;
    closeBtn.current?.focus();
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [shown?.pinned]);

  if (!shown) return null;

  return (
    <div
      role={shown.pinned ? "dialog" : undefined}
      aria-modal={shown.pinned || undefined}
      aria-label={shown.pinned ? `Full screenshot: ${shown.alt}` : undefined}
      aria-hidden={shown.pinned ? undefined : true}
      onClick={shown.pinned ? close : undefined}
      className={`zoom-overlay fixed inset-0 z-[60] flex items-center justify-center bg-zinc-950/80 p-4 sm:p-10 ${shown.pinned ? "cursor-zoom-out" : "pointer-events-none"}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={shown.src} alt={shown.pinned ? shown.alt : ""} width={shown.width} height={shown.height}
        className="max-h-full max-w-full rounded-xl bg-white object-contain shadow-2xl ring-1 ring-white/10" />
      {shown.pinned && (
        <button ref={closeBtn} type="button" onClick={close} aria-label="Close the full screenshot"
          className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white text-zinc-950 hover:bg-zinc-200">
          <X className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
