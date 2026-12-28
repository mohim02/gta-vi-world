"use client";

import { useState } from "react";
import ImageViewer, { type GalleryImage } from "./ImageViewer";

const previewImages: GalleryImage[] = [
  {
    id: "preview-1",
    title: "GTA VI Gallery Preview",
    imageUrl: "/images/gta-vi-featured.png",
    description: "GTA VI WORLD featured artwork.",
  },
];

export default function GalleryPreview() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  return (
    <section className="mt-16">
      <div className="mb-8">
        <p className="text-sm font-semibold tracking-widest text-purple-400">
          IMAGE VIEWER
        </p>

        <h2 className="mt-2 text-3xl font-bold">
          Featured Preview
        </h2>

        <p className="mt-3 text-gray-400">
          Select an image to open the full-screen viewer.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {previewImages.map((image, index) => (
          <button
            key={image.id}
            type="button"
            onClick={() => setSelectedIndex(index)}
            className="group w-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] text-left transition duration-300 hover:-translate-y-1 hover:border-purple-400/50"
          >
            <div className="aspect-video overflow-hidden">
              <img
                src={image.imageUrl}
                alt={image.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>

            <div className="p-4">
              <h3 className="font-semibold">{image.title}</h3>

              <p className="mt-1 text-sm text-purple-400">
                Click to view
              </p>
            </div>
          </button>
        ))}
      </div>

      {selectedIndex !== null && (
        <ImageViewer
          images={previewImages}
          initialIndex={selectedIndex}
          onClose={() => setSelectedIndex(null)}
        />
      )}
    </section>
  );
}