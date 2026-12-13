"use client";

import React, { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxImage {
  src: string;
  alt: string;
}

interface ImageLightboxProps {
  images: LightboxImage[];
  selectedIndex: number | null;
  onSelectIndex: (index: number | null) => void;
}

export default function ImageLightbox({
  images,
  selectedIndex,
  onSelectIndex,
}: ImageLightboxProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isOpen =
    selectedIndex !== null &&
    images.length > 0 &&
    selectedIndex >= 0 &&
    selectedIndex < images.length;

  const handleClose = useCallback(() => {
    onSelectIndex(null);
  }, [onSelectIndex]);

  const handlePrev = useCallback(() => {
    if (selectedIndex === null || images.length === 0) return;
    onSelectIndex((selectedIndex - 1 + images.length) % images.length);
  }, [selectedIndex, images.length, onSelectIndex]);

  const handleNext = useCallback(() => {
    if (selectedIndex === null || images.length === 0) return;
    onSelectIndex((selectedIndex + 1) % images.length);
  }, [selectedIndex, images.length, onSelectIndex]);

  // Lock background page scrolling while open and restore on close/unmount
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // Keyboard navigation: Escape, ArrowLeft, ArrowRight
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleClose, handlePrev, handleNext]);

  if (!mounted || !isOpen || selectedIndex === null) {
    return null;
  }

  const currentImage = images[selectedIndex];

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image Lightbox"
      onClick={handleClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        backgroundColor: "rgba(0, 0, 0, 0.9)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Top-Right Close (X) Button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          handleClose();
        }}
        aria-label="Close lightbox"
        className="fixed top-4 right-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#d4af37]/50 bg-black/80 text-white transition hover:border-[#d4af37] hover:bg-[#d4af37] hover:text-black sm:top-6 sm:right-6 sm:h-12 sm:w-12"
      >
        <X className="h-5 w-5" />
      </button>

      {/* Left Edge Previous (<) Arrow Button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          handlePrev();
        }}
        aria-label="Previous image"
        className="fixed top-1/2 left-3 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#d4af37]/50 bg-black/80 text-[#f6e6b4] transition hover:border-[#d4af37] hover:bg-[#d4af37] hover:text-black sm:left-6 sm:h-14 sm:w-14"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      {/* Centered Full-Screen Image (90vw x 90vh, object-fit: contain) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        key={currentImage.src}
        src={currentImage.src}
        alt={currentImage.alt}
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: "90vw",
          maxHeight: "90vh",
          width: "auto",
          height: "auto",
          objectFit: "contain",
        }}
        className="block select-none rounded-lg shadow-[0_25px_80px_rgba(0,0,0,0.95)]"
      />

      {/* Right Edge Next (>) Arrow Button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          handleNext();
        }}
        aria-label="Next image"
        className="fixed top-1/2 right-3 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#d4af37]/50 bg-black/80 text-[#f6e6b4] transition hover:border-[#d4af37] hover:bg-[#d4af37] hover:text-black sm:right-6 sm:h-14 sm:w-14"
      >
        <ChevronRight className="h-6 w-6" />
      </button>
    </div>,
    document.body
  );
}
