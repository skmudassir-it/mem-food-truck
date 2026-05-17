"use client"

import { useRef, useEffect, useState } from "react"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Marcus J.",
    role: "Downtown Regular",
    text: "Best late-night food in Memphis, no question. That chicken sandwich hits different at 1 AM. The BBQ combo is a weekly ritual now.",
    rating: 5,
  },
  {
    name: "Tiffany R.",
    role: "Cooper-Young Local",
    text: "Had Mem Food Truck cater my birthday party and everyone lost their minds over the dumplings. The truck setup was so vibey — felt like a movie scene.",
    rating: 5,
  },
  {
    name: "DeAndre W.",
    role: "First-Time Customer",
    text: "Pulled up on a random Tuesday and now I'm hooked. The double patty burger is insane. Fries are perfectly crispy. This is Memphis dining at its finest.",
    rating: 5,
  },
  {
    name: "Sarah K.",
    role: "Corporate Event Planner",
    text: "Booked them for our office anniversary — 80 people served in under an hour. Professional, fast, and the smoked BBQ had everyone asking for the recipe.",
    rating: 5,
  },
  {
    name: "Jamal T.",
    role: "Memphis Native",
    text: "Finally, real street food with personality. The wing combo is dangerous — I've ordered it 4 times this week. No regrets. Call ahead, it's worth it.",
    rating: 5,
  },
  {
    name: "Rachel M.",
    role: "Weekend Regular",
    text: "The lemonade alone is worth the trip. Fresh-squeezed, ice cold, pairs perfectly with the chicken sandwich. My go-to Saturday night spot.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 md:py-32 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-widest text-mem-gold border border-mem-gold/30 rounded-full bg-mem-gold/10 mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            What <span className="text-gradient-gold">Memphis</span> is Saying
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Don&apos;t take our word for it. Here&apos;s what the city thinks about Mem Food Truck.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className={`p-6 rounded-2xl border border-border bg-card hover:border-mem-gold/20 transition-all duration-500 hover:shadow-xl hover:shadow-mem-gold/5 group ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-mem-gold/20 mb-3 group-hover:text-mem-gold/40 transition-colors" />

              {/* Stars */}
              <div className="flex items-center gap-0.5 mb-3">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-mem-gold text-mem-gold"
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-sm text-muted-foreground leading-relaxed mb-4 italic">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-3 border-t border-border">
                <div className="w-8 h-8 rounded-full bg-mem-gold/20 flex items-center justify-center text-xs font-bold text-mem-gold">
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
