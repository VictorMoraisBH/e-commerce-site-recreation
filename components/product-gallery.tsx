"use client"

import { useState } from "react"
import Image from "next/image"

const images = [
  { src: "/images/products/00.png", alt: "Pack Xellin - 4 Fragancias" },
  { src: "/images/products/01.png", alt: "N5 Eau de Parfum - Dorado" },
  { src: "/images/products/03.png", alt: "Chance - Verde" },
  { src: "/images/products/05.png", alt: "N5 L'Eau - Transparente" },
  { src: "/images/products/07.png", alt: "Chance - Rosa" },
]

export function ProductGallery() {
  const [selectedImage, setSelectedImage] = useState(0)

  return (
    <div className="flex flex-col gap-3">
      {/* Main large image */}
      <div className="relative aspect-square bg-card rounded-lg">
        <Image
          src={images[selectedImage].src || "/placeholder.svg"}
          alt={images[selectedImage].alt}
          fill
          className="object-contain transition-opacity duration-300 ease-in-out"
          priority
          loading="eager"
        />
      </div>

      {/* Horizontal thumbnail carousel */}
      <div className="flex gap-2 px-1 overflow-x-auto scrollbar-hide" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setSelectedImage(index)}
            className={`relative w-14 h-14 flex-shrink-0 border-2 rounded transition-colors ${selectedImage === index
                ? "border-foreground"
                : "border-border hover:border-muted-foreground"
              }`}
            aria-label={`Ver imagen ${index + 1}`}
          >
            <Image
              src={image.src || "/placeholder.svg"}
              alt={image.alt}
              fill
              className="object-contain p-0.5"
            />
          </button>
        ))}
      </div>
    </div>
  )
}
