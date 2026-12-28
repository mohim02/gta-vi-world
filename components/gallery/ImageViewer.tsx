"use client";

import { useEffect, useState } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
} from "lucide-react";

export interface GalleryImage {
  id: string;
  title: string;
  imageUrl: string;
  description?: string;
  sourceName?: string;
  sourceUrl?: string;
}

interface ImageViewerProps {
  images: GalleryImage[];
  initialIndex?: number;
  onClose: () => void;
}

export default function ImageViewer({
  images,
  initialIndex = 0,
  onClose,
}: ImageViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  const hasImages = images.length > 0;
  const currentImage = hasImages ? images[currentIndex] : null;

  const goPrevious = () => {
    setCurrentIndex((index) =>
      index === 0 ? images.length - 1 : index - 1
    );
  };

  const goNext = () => {
    setCurrentIndex((index) =>
      index === images.length - 1 ? 0 : index + 1
    );
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft" && images.length > 1) goPrevious();
      if (event.key === "ArrowRight" && images.length > 1) goNext();
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [images.length, onClose]);

  useEffect(() => {
    if (!hasImages) return;

    setCurrentIndex(
      Math.min(Math.max(initialIndex, 0), images.length - 1)
    );
  }, [initialIndex, images.length, hasImages]);

  if (!currentImage) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close image viewer"
        className="absolute right-5 top-5 z-10 rounded-full border border-white/20 bg-white/10 p-3 text-white transition hover:bg-white/20"
      >
        <X size={22} />
      </button>

      <div
        className="relative flex w-full max-w-6xl flex-col items-center"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative flex min-h-[45vh] w-full items-center justify-center">
          {images.length > 1 && (
            <button
              type="button"
              onClick={goPrevious}
              aria-label="Previous image"
              className="absolute left-0 z-10 rounded-full border border-white/20 bg-black/60 p-3 text-white transition hover:bg-purple-600"
            >
              <ChevronLeft size={24} />
            </button>
          )}

          <div className="flex max-h-[72vh] w-full items-center justify-center">
            <img
              key={currentImage.id}
              src={currentImage.imageUrl}
              alt={currentImage.title}
              className="max-h-[72vh] max-w-full rounded-xl object-contain"
            />
          </div>

          {images.length > 1 && (
            <button
              type="button"
              onClick={goNext}
              aria-label="Next image"
              className="absolute right-0 z-10 rounded-full border border-white/20 bg-black/60 p-3 text-white transition hover:bg-purple-600"
            >
              <ChevronRight size={24} />
            </button>
          )}
        </div>

        <div className="mt-6 w-full max-w-3xl text-center">
          <div className="flex items-center justify-center gap-2 text-sm text-purple-400">
            <ZoomIn size={16} />
            IMAGE VIEWER
          </div>

          <h2 className="mt-3 text-xl font-semibold text-white">
            {currentImage.title}
          </h2>

          {currentImage.description && (
            <p className="mt-2 text-sm leading-6 text-gray-400">
              {currentImage.description}
            </p>
          )}

          {currentImage.sourceName && (
            <p className="mt-3 text-xs text-gray-500">
              Source:{" "}
              {currentImage.sourceUrl ? (
                <a
                  href={currentImage.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-400 hover:underline"
                  onClick={(event) => event.stopPropagation()}
                >
                  {currentImage.sourceName}
                </a>
              ) : (
                currentImage.sourceName
              )}
            </p>
          )}

          <p className="mt-4 text-xs text-gray-500">
            {currentIndex + 1} / {images.length}
            {" · "}Use arrow keys to navigate, Escape to close.
          </p>
        </div>
      </div>
    </div>
  );
}