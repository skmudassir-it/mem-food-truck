"use client"

import { useRef, useEffect, useState } from "react"
import { Truck, Phone, Calendar, Users, MapPin, Music } from "lucide-react"

export function EventsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const perks = [
    { icon: Calendar, text: "Available for private parties, corporate events & festivals" },
    { icon: Users, text: "Full-service setup — we handle everything from food to cleanup" },
    { icon: MapPin, text: "We roll anywhere in the greater Memphis area" },
    { icon: Music, text: "Perfect for weddings, birthdays, tailgates & late-night gatherings" },
  ]

  return (
    <section ref={sectionRef} className="relative py-24 md:py-32 px-4 sm:px-6 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-mem-red/5 via-transparent to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto">
        <div
          className={`text-center transition-all duration-1000 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Badge */}
          <span className="inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-mem-red border border-mem-red/30 rounded-full bg-mem-red/10 mb-6">
            <Truck className="w-3.5 h-3.5" />
            Private Events
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Bring the <span className="text-gradient-gold">Truck</span> to You
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-10">
            Want Mem Food Truck at your next event? We roll up fresh and serve your guests the
            best street food Memphis has to offer. Parties, weddings, corporate events — we do it all.
          </p>
        </div>

        {/* Perks Grid */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 transition-all duration-1000 delay-200 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {perks.map((perk, i) => (
            <div
              key={i}
              className="flex items-start gap-4 p-5 rounded-xl border border-border bg-card hover:border-mem-red/30 transition-all duration-300"
            >
              <div className="p-2.5 rounded-lg bg-mem-red/10 flex-shrink-0">
                <perk.icon className="w-5 h-5 text-mem-red" />
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed pt-0.5">
                {perk.text}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Card */}
        <div
          className={`p-8 md:p-10 rounded-3xl border-2 border-mem-red/20 bg-card/80 backdrop-blur-xl text-center transition-all duration-1000 delay-400 shadow-2xl shadow-mem-red/5 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-sm text-muted-foreground uppercase tracking-widest mb-3">
            Ready to book?
          </p>
          <a
            href="tel:9011234567"
            className="inline-block text-3xl sm:text-4xl font-bold text-gradient-gold hover:scale-105 transition-transform mb-4"
          >
            901-123-4567
          </a>
          <p className="text-muted-foreground text-sm mb-6">
            Call us to discuss your event. We&apos;ll handle the food — you enjoy the night.
          </p>
          <a
            href="tel:9011234567"
            className="inline-flex items-center gap-2 bg-mem-red text-white hover:bg-mem-red/90 px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-2xl shadow-mem-red/25 hover:scale-105"
          >
            <Phone className="w-5 h-5" />
            Book the Truck
          </a>
        </div>
      </div>
    </section>
  )
}
