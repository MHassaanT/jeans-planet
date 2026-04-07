"use client";
import { useState } from "react";

export function ImageGallery({ images }: { images: string[] }) {
  const [activeImage, setActiveImage] = useState(images[0]);

  return (
    <div className="flex flex-col-reverse md:flex-row gap-4">
      {/* Thumbnails */}
      <div className="flex md:flex-col gap-4 overflow-x-auto md:w-24 shrink-0 hide-scrollbar snap-x pb-2 md:pb-0">
        {images.map((img, idx) => (
          <button 
            key={idx}
            onClick={() => setActiveImage(img)}
            className={`relative aspect-[3/4] w-20 md:w-24 shrink-0 snap-start overflow-hidden bg-gray-100 transition-all ${activeImage === img ? "ring-2 ring-surface-dark" : "opacity-60 hover:opacity-100"}`}
          >
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${img})` }}
            />
          </button>
        ))}
      </div>

      {/* Main Image */}
      <div className="relative aspect-[3/4] w-full bg-gray-100 overflow-hidden rounded-sm">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-300"
          style={{ backgroundImage: `url(${activeImage})` }}
        />
      </div>
    </div>
  );
}
