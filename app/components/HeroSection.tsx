"use client"

import { useEffect, useState } from "react"
import { Phone, ChevronDown, Star } from "lucide-react"

const btnBase =
  "group/button inline-flex shrink-0 items-center justify-center rounded-full border border-transparent bg-clip-padding font-medium whitespace-nowrap transition-all outline-none select-none"

export function HeroSection() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Image Background with Ken Burns effect */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center animate-parallax-slow"
          style={{
            backgroundImage: "url('/images/hero-fallback.png')",
            backgroundPosition: "center 30%",
          }}
        />
        {/* Gradient overlays for cinematic depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-background" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        {/* Vignette effect */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.75) 100%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        {/* Badge */}
        <div
          className={`mb-6 transition-all duration-1000 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-mem-gold border border-mem-gold/30 rounded-full bg-mem-gold/10 backdrop-blur-sm">
            <Star className="w-3 h-3 fill-mem-gold" />
            Memphis, TN — Est. 2026
          </span>
        </div>

        {/* Title */}
        <h1
          className="text-5xl sm:text-6xl md:text-8xl font-bold tracking-tighter leading-none mb-6 transition-all duration-1000 delay-150"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(20px)",
          }}
        >
          <span className="text-gradient-gold">MEM</span>
          <br />
          <span className="text-foreground">FOOD TRUCK</span>
        </h1>

        {/* Tagline */}
        <p
          className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-4 max-w-2xl mx-auto leading-relaxed transition-all duration-1000 delay-300"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(20px)",
          }}
        >
          Memphis Nights. Hot Food. Big Flavor.
        </p>

        {/* Description */}
        <p
          className="text-sm sm:text-base text-muted-foreground/80 mb-10 max-w-xl mx-auto transition-all duration-1000 delay-500"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(20px)",
          }}
        >
          Bringing cinematic street-food energy to the heart of Memphis.
          Crispy chicken, smoked BBQ, and bold flavors — served hot under the neon glow.
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 delay-700"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(20px)",
          }}
        >
          <a
            href="tel:9011234567"
            className={`${btnBase} bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 shadow-2xl shadow-mem-gold/25 hover:shadow-mem-gold/40 hover:scale-105`}
          >
            <Phone className="w-5 h-5 mr-2" />
            Call to Order: 901-123-4567
          </a>
          <a
            href="#combos"
            className={`${btnBase} border-2 border-mem-gold/40 text-mem-gold hover:bg-mem-gold/10 text-lg px-8 py-6`}
          >
            View Combos
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <ChevronDown className="w-6 h-6 text-mem-gold/60" />
      </div>
    </section>
  )
}
