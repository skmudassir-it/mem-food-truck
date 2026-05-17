"use client"

import { useEffect, useState } from "react"

const galleryImages = [
  { src: "/images/chicken-sandwich.png", alt: "Chicken Sandwich" },
  { src: "/images/wings.png", alt: "Chicken Wings" },
  { src: "/images/fries.png", alt: "Fries" },
  { src: "/images/smoked-bbq.png", alt: "Smoked BBQ" },
  { src: "/images/burger-double.png", alt: "Double Burger" },
  { src: "/images/dumplings.png", alt: "Dumplings" },
  { src: "/images/salad.png", alt: "Salad" },
  { src: "/images/lemonade.png", alt: "Lemonade" },
]

export function GalleryStrip() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
  }, [])

  return (
    <section className="py-16 md:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8">
        <div className="text-center mb-8">
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-widest text-mem-gold border border-mem-gold/30 rounded-full bg-mem-gold/10 mb-3">
            The Food
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Every Bite is <span className="text-gradient-gold">Cinematic</span>
          </h2>
        </div>
      </div>

      {/* Auto-scrolling gallery strip */}
      <div className="relative">
        <div className="flex gap-3 md:gap-4 animate-scroll-x">
          {/* Double the images for seamless loop */}
          {[...galleryImages, ...galleryImages].map((img, i) => (
            <div
              key={`${i}`}
              className={`flex-shrink-0 w-40 h-52 md:w-56 md:h-72 rounded-2xl overflow-hidden border border-border hover:border-mem-gold/40 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-mem-gold/10 group ${
                loaded ? "opacity-100" : "opacity-0"
              }`}
              style={{ transitionDelay: `${(i % galleryImages.length) * 100}ms` }}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-transparent to-background z-10 pointer-events-none" />
      </div>
    </section>
  )
}
