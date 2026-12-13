"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  X,
  ChevronLeft,
  ChevronRight,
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
  const touchStartXRef = useRef<number | null>(null);

  const handlePrev = useCallback(() => {
    if (photos.length <= 1) return;
    setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
  }, [photos.length]);

  const handleNext = useCallback(() => {
    if (photos.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % photos.length);
  }, [photos.length]);

  // Lock background page scroll while open
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handlePrev, handleNext, onClose]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches[0]) {
      touchStartXRef.current = e.touches[0].clientX;
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null || !e.changedTouches[0]) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;

    if (Math.abs(deltaX) > 45) {
      if (deltaX > 0) {
        handlePrev();
      } else {
        handleNext();
      }
    }
  };

  if (photos.length === 0) return null;

  const currentPhoto = photos[activeIndex] ?? photos[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Full-screen photo gallery"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-[60] flex h-[100dvh] w-screen flex-col items-center justify-center overflow-hidden bg-[#050507] select-none"
    >
      {/* Subtle Ambient Backdrop */}
      <Image
        key={`bg-${currentPhoto.id}`}
        src={currentPhoto.image}
        alt=""
        fill
        aria-hidden="true"
        sizes="100vw"
        className="pointer-events-none scale-110 object-cover opacity-20 blur-3xl"
      />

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

        {/* Right Exit Button */}
        <div className="pointer-events-auto flex items-center">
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

      {/* Prominent Left Clickable Arrow */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous photo"
        className="fixed left-3 top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#d4af37]/55 bg-black/75 text-[#f6e6b4] backdrop-blur-xl shadow-[0_10px_35px_rgba(0,0,0,0.85)] transition hover:scale-105 hover:border-[#d4af37] hover:bg-[#d4af37] hover:text-black sm:left-6 sm:h-14 sm:w-14"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      {/* Prominent Right Clickable Arrow */}
      <button
        type="button"
        onClick={handleNext}
        aria-label="Next photo"
        className="fixed right-3 top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#d4af37]/55 bg-black/75 text-[#f6e6b4] backdrop-blur-xl shadow-[0_10px_35px_rgba(0,0,0,0.85)] transition hover:scale-105 hover:border-[#d4af37] hover:bg-[#d4af37] hover:text-black sm:right-6 sm:h-14 sm:w-14"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Full-Screen Active Photo Stage */}
      <div className="relative z-10 h-full w-full px-16 pt-16 pb-28 sm:px-24 sm:pt-18 sm:pb-28">
        <Image
          key={currentPhoto.id}
          src={currentPhoto.image}
          alt={currentPhoto.title}
          fill
          priority
          sizes="100vw"
          className="object-contain drop-shadow-[0_25px_80px_rgba(0,0,0,0.95)]"
        />
      </div>

      {/* Bottom Editorial Caption Bar */}
      <div className="fixed inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/95 via-black/75 to-transparent px-4 pt-10 pb-5 sm:px-8 sm:pb-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold tracking-[0.16em] text-[#d4af37] uppercase">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {currentPhoto.meta.location}
              </span>
            </div>
            <h2 className="font-serif mt-1 text-lg font-bold text-white sm:text-2xl">
              {currentPhoto.title}
            </h2>
            <p className="mt-1 hidden text-xs leading-relaxed text-zinc-300 sm:block">
              {currentPhoto.caption}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
            {/* Compact Horizontal Progress Dots */}
            <div className="flex items-center gap-1.5">
              {photos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View photo ${idx + 1}: ${photo.title}`}
                  className={`cursor-pointer rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? "h-1.5 w-6 bg-[#d4af37] shadow-[0_0_12px_rgba(212,175,55,0.75)]"
                      : "h-1.5 w-1.5 bg-white/30 hover:bg-white/60"
                  }`}
                />
              ))}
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
      </div>
    </div>
  );
}
