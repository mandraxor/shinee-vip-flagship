"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  X,
  ChevronUp,
  ChevronDown,
  ArrowUpRight,
  MapPin,
} from "lucide-react";
import { GalleryPhoto, VIP_PORTAL_URL } from "@/data/shineeData";

interface FullscreenGalleryViewerProps {
  photos: GalleryPhoto[];
  initialIndex: number;
  onClose: () => void;
}

export default function FullscreenGalleryViewer({
  photos,
  initialIndex,
  onClose,
}: FullscreenGalleryViewerProps) {
  const safeInitialIndex = Math.max(
    0,
    Math.min(initialIndex, Math.max(0, photos.length - 1))
  );
  const [activeIndex, setActiveIndex] = useState(safeInitialIndex);
  const containerRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLElement | null)[]>([]);

  const scrollToIndex = (index: number) => {
    const clamped = Math.max(0, Math.min(index, photos.length - 1));
    const slide = slideRefs.current[clamped];
    if (slide) {
      slide.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Lock body scroll and immediately position at initialIndex on mount
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (containerRef.current && slideRefs.current[safeInitialIndex]) {
      containerRef.current.scrollTop =
        slideRefs.current[safeInitialIndex]!.offsetTop;
    }

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [safeInitialIndex]);

  // Sync activeIndex with visible slide via IntersectionObserver
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idxAttr = entry.target.getAttribute("data-index");
            if (idxAttr !== null) {
              setActiveIndex(Number(idxAttr));
            }
          }
        }
      },
      { root, threshold: 0.6 }
    );

    slideRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [photos.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (
        e.key === "ArrowDown" ||
        e.key === "ArrowRight" ||
        e.key === "PageDown"
      ) {
        e.preventDefault();
        scrollToIndex(activeIndex + 1);
      } else if (
        e.key === "ArrowUp" ||
        e.key === "ArrowLeft" ||
        e.key === "PageUp"
      ) {
        e.preventDefault();
        scrollToIndex(activeIndex - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, photos.length, onClose]);

  if (photos.length === 0) return null;

  const currentPhoto = photos[activeIndex] ?? photos[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Full-screen photo gallery"
      className="fixed inset-0 z-[60] bg-[#050507]"
    >
      {/* Fixed Floating Top HUD */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-center justify-between gap-3 px-4 py-4 sm:px-6">
        {/* Left Counter & Metadata Pill */}
        <div className="pointer-events-auto flex items-center gap-3 rounded-full border border-[#d4af37]/40 bg-black/75 px-4 py-2 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
          <span className="font-mono text-xs font-bold tracking-[0.18em] text-[#f6e6b4]">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(photos.length).padStart(2, "0")}
          </span>
          <span className="h-3.5 w-[1px] bg-white/20" />
          <span className="text-[10px] font-bold tracking-[0.18em] text-[#d4af37] uppercase">
            {currentPhoto.category}
          </span>
          <span className="hidden text-[10px] font-medium tracking-[0.14em] text-zinc-300 sm:inline">
            • {currentPhoto.sourceHandle}
          </span>
        </div>

        {/* Right Controls */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous photo"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/75 text-zinc-200 backdrop-blur-xl transition hover:border-[#d4af37] hover:text-[#f6e6b4] disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronUp className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex + 1)}
            disabled={activeIndex >= photos.length - 1}
            aria-label="Next photo"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/75 text-zinc-200 backdrop-blur-xl transition hover:border-[#d4af37] hover:text-[#f6e6b4] disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronDown className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Exit full-screen gallery"
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[#d4af37]/50 bg-black/80 px-3.5 text-xs font-bold tracking-[0.16em] text-white uppercase backdrop-blur-xl transition hover:border-[#d4af37] hover:bg-[#d4af37] hover:text-black"
          >
            <X className="h-4 w-4" />
            <span className="hidden sm:inline">Exit</span>
          </button>
        </div>
      </div>

      {/* Right-Side Vertical Progress Dots */}
      <div className="fixed right-3 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-2 sm:flex">
        {photos.map((photo, idx) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => scrollToIndex(idx)}
            aria-label={`Jump to photo ${idx + 1}: ${photo.title}`}
            className={`cursor-pointer rounded-full transition-all duration-300 ${
              idx === activeIndex
                ? "h-6 w-1.5 bg-[#d4af37] shadow-[0_0_12px_rgba(212,175,55,0.75)]"
                : "h-1.5 w-1.5 bg-white/30 hover:bg-white/60"
            }`}
          />
        ))}
      </div>

      {/* Full-Viewport Scrollable Snap Container */}
      <div
        ref={containerRef}
        className="h-[100dvh] w-screen overflow-y-auto snap-y snap-mandatory"
      >
        {photos.map((photo, index) => (
          <section
            key={photo.id}
            ref={(el) => {
              slideRefs.current[index] = el;
            }}
            data-index={index}
            className="relative flex h-[100dvh] w-full shrink-0 snap-start snap-always items-center justify-center overflow-hidden bg-[#050507]"
          >
            {/* Subtle Ambient Backdrop */}
            <Image
              src={photo.image}
              alt=""
              fill
              aria-hidden="true"
              sizes="100vw"
              className="pointer-events-none scale-110 object-cover opacity-20 blur-3xl"
            />

            {/* Full-Screen Main Photo */}
            <div className="relative z-10 h-full w-full px-2 pt-16 pb-24 sm:px-14 sm:pt-18 sm:pb-24">
              <Image
                src={photo.image}
                alt={photo.title}
                fill
                sizes="100vw"
                priority={Math.abs(index - activeIndex) <= 1}
                className="object-contain drop-shadow-[0_25px_80px_rgba(0,0,0,0.95)]"
              />
            </div>

            {/* Bottom Editorial Caption Bar */}
            <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/95 via-black/70 to-transparent px-4 pt-10 pb-5 sm:px-8 sm:pb-6">
              <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold tracking-[0.16em] text-[#d4af37] uppercase">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {photo.meta.location}
                    </span>
                    {index < photos.length - 1 && (
                      <>
                        <span className="text-zinc-600">•</span>
                        <span className="text-zinc-400">Scroll to browse</span>
                      </>
                    )}
                  </div>
                  <h2 className="font-serif mt-1 text-lg font-bold text-white sm:text-2xl">
                    {photo.title}
                  </h2>
                  <p className="mt-1 hidden text-xs leading-relaxed text-zinc-300 sm:block">
                    {photo.caption}
                  </p>
                </div>

                <a
                  href={VIP_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="luxury-gold-btn inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-[11px] font-extrabold tracking-[0.16em] text-[#0a0a0a] uppercase"
                >
                  <span>OnlyFans VIP</span>
                  <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" />
                </a>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
