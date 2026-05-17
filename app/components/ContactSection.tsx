"use client"

import { useRef, useEffect, useState } from "react"
import { Phone, Clock, Zap } from "lucide-react"

export function ContactSection() {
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

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 md:py-32 px-4 sm:px-6 overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-radial from-mem-gold/5 via-transparent to-transparent" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        {/* Section Header */}
        <div
          className={`transition-all duration-700 ${
            visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6"
          }`}
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-mem-gold border border-mem-gold/30 rounded-full bg-mem-gold/10 mb-6">
            <Zap className="w-3 h-3" />
            Hungry? Let&apos;s Go
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight mb-4">
            Ready to{" "}
            <span className="text-gradient-gold">Order?</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-10">
            Pick up the phone and we&apos;ll have your food hot and ready. No apps, no
            delivery fees — just good food, fast.
          </p>
        </div>

        {/* Phone CTA */}
        <div
          className={`transition-all duration-700 delay-200 ${
            visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6"
          }`}
        >
          <div className="p-8 md:p-12 rounded-3xl border border-mem-gold/20 bg-card/80 backdrop-blur-xl shadow-2xl shadow-mem-gold/5">
            <p className="text-sm text-muted-foreground uppercase tracking-widest mb-4">
              Call now to place your order
            </p>
            <a
              href="tel:9011234567"
              className="inline-block text-3xl sm:text-4xl md:text-6xl font-bold text-gradient-gold hover:scale-105 transition-transform tracking-tight"
            >
              901-123-4567
            </a>
            <p className="text-sm text-muted-foreground mt-4 mb-8">
              We answer fast. Your food is faster.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="tel:9011234567"
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 rounded-full shadow-2xl shadow-mem-gold/25 w-full sm:w-auto font-medium transition-all"
              >
                <Phone className="w-5 h-5" />
                Call 901-123-4567
              </a>
            </div>
          </div>
        </div>

        {/* Quick Hours Reminder */}
        <div
          className={`mt-10 transition-all duration-700 delay-400 ${
            visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-muted/50 text-sm text-muted-foreground">
            <Clock className="w-4 h-4 text-mem-gold" />
            Open Mon–Thu 5PM–12AM · Fri–Sat 5PM–2AM · Sun 4PM–11PM
          </div>
        </div>
      </div>
    </section>
  )
}
