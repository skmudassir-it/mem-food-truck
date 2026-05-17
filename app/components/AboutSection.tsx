"use client"

import { useRef, useEffect, useState } from "react"
import { MapPin, Clock, Star } from "lucide-react"

export function AboutSection() {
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
    <section id="about" ref={sectionRef} className="py-24 md:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Story */}
          <div
            className={`transition-all duration-1000 ${
              visible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-8"
            }`}
          >
            <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-widest text-mem-red border border-mem-red/30 rounded-full bg-mem-red/10 mb-4">
              Our Story
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Born on the Streets of{" "}
              <span className="text-gradient-gold">Memphis</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Mem Food Truck isn&apos;t just a meal — it&apos;s a Memphis street-food
                experience. We roll through the city serving bold, cinematic flavors
                that hit different under the neon glow of a Tennessee night.
              </p>
              <p>
                From our crispy chicken sandwiches to our slow-smoked BBQ, every dish
                is crafted with the soul of Memphis. We&apos;re here for the late-night
                crowd, the weekend wanderers, and everyone who knows that the best
                food in this city comes from a truck.
              </p>
              <p className="font-medium text-foreground">
                Hot food. Cold drinks. Memphis energy. That&apos;s the Mem Food Truck way.
              </p>
            </div>
          </div>

          {/* Right: Location + Hours */}
          <div
            className={`space-y-6 transition-all duration-1000 delay-300 ${
              visible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-8"
            }`}
          >
            {/* Location Card */}
            <div className="p-6 rounded-2xl border border-border bg-card">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-mem-gold/10">
                  <MapPin className="w-6 h-6 text-mem-gold" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">Find Us</h3>
                  <p className="text-muted-foreground">
                    Rolling through{" "}
                    <span className="text-foreground font-medium">
                      Memphis, TN
                    </span>
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    We move around the city — follow us or call ahead to find out
                    where we&apos;re parked tonight. Downtown, Midtown, Cooper-Young —
                    we go where the hungry are.
                  </p>
                </div>
              </div>
            </div>

            {/* Hours Card */}
            <div className="p-6 rounded-2xl border border-border bg-card">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-mem-red/10">
                  <Clock className="w-6 h-6 text-mem-red" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">Hours</h3>
                  <div className="space-y-2 mt-3">
                    {[
                      { day: "Monday – Thursday", time: "5 PM – 12 AM" },
                      { day: "Friday – Saturday", time: "5 PM – 2 AM" },
                      { day: "Sunday", time: "4 PM – 11 PM" },
                    ].map(({ day, time }) => (
                      <div
                        key={day}
                        className="flex items-center justify-between py-1.5 border-b border-border last:border-0"
                      >
                        <span className="text-sm text-muted-foreground">{day}</span>
                        <span className="text-sm font-medium text-foreground">
                          {time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Vibes */}
            <div className="p-6 rounded-2xl border border-border bg-card">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-mem-gold/10">
                  <Star className="w-6 h-6 text-mem-gold" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">The Vibe</h3>
                  <p className="text-muted-foreground text-sm">
                    Late-night eats under the Memphis sky. Golden hour glow, neon
                    signs, and the smell of sizzling chicken. This is street food done
                    right — cinematic, bold, and unforgettable.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
