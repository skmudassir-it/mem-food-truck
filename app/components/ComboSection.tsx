"use client"

import { useEffect, useRef, useState } from "react"
import { combos } from "@/lib/menu-data"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Phone, Sparkles, ArrowRight } from "lucide-react"

export function ComboSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set())

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-combo-id")
            if (id) setVisibleItems((prev) => new Set([...prev, id]))
          }
        })
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    )

    const cards = sectionRef.current?.querySelectorAll("[data-combo-id]")
    cards?.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="combos" ref={sectionRef} className="py-24 md:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-widest text-mem-red border border-mem-red/30 rounded-full bg-mem-red/10 mb-4">
            Featured Combos
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Built for{" "}
            <span className="text-gradient-gold">Memphis Nights</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Hand-crafted combos for every craving. From first-timers to late-night regulars — we&apos;ve got you.
          </p>
        </div>

        {/* Featured Combo — large hero card */}
        <div className="mb-8">
          {combos.slice(0, 1).map((combo) => (
            <Card
              key={combo.id}
              data-combo-id={combo.id}
              className={`group overflow-hidden border-border bg-card hover:border-mem-gold/30 transition-all duration-700 ${
                visibleItems.has(combo.id)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Image */}
                <div className="relative h-64 md:h-full min-h-[300px] overflow-hidden bg-muted">
                  <img
                    src={combo.image}
                    alt={combo.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-card/80 via-transparent to-transparent md:bg-gradient-to-r md:from-card/60 md:via-transparent md:to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-mem-gold bg-mem-gold/15 backdrop-blur-sm rounded-full border border-mem-gold/30">
                      <Sparkles className="w-3 h-3" />
                      {combo.vibe}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col justify-center p-8 md:p-10">
                  <CardHeader className="p-0 mb-4">
                    <CardTitle className="text-2xl md:text-3xl font-bold tracking-tight group-hover:text-mem-gold transition-colors">
                      {combo.name}
                    </CardTitle>
                    <CardDescription className="text-base text-muted-foreground leading-relaxed mt-2">
                      {combo.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="p-0 mb-6">
                    <ul className="space-y-2">
                      {combo.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 text-foreground/90"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-mem-gold flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>

                  <CardFooter className="p-0 flex items-center justify-between border-t border-border pt-5">
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-gradient-gold">
                        {combo.price}
                      </span>
                      <span className="text-sm text-mem-red font-semibold">
                        {combo.savings}
                      </span>
                    </div>
                    <a
                      href="tel:9011234567"
                      className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-5 py-2.5 rounded-full text-sm font-medium transition-all shadow-lg shadow-mem-gold/25 hover:scale-105"
                    >
                      <Phone className="w-4 h-4" />
                      Order Now
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </CardFooter>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Remaining combos in grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {combos.slice(1).map((combo, index) => (
            <Card
              key={combo.id}
              data-combo-id={combo.id}
              className={`group overflow-hidden border-border bg-card hover:border-mem-gold/30 transition-all duration-700 hover:shadow-xl hover:shadow-mem-gold/10 hover:-translate-y-1 ${
                visibleItems.has(combo.id)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden bg-muted">
                <img
                  src={combo.image}
                  alt={combo.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/50 via-transparent to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-mem-gold bg-mem-gold/10 backdrop-blur-sm rounded-full border border-mem-gold/20">
                    <Sparkles className="w-2.5 h-2.5" />
                    {combo.vibe}
                  </span>
                </div>
              </div>

              <CardHeader className="pb-2">
                <CardTitle className="text-xl font-bold tracking-tight group-hover:text-mem-gold transition-colors">
                  {combo.name}
                </CardTitle>
                <CardDescription className="text-sm text-muted-foreground leading-relaxed">
                  {combo.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="pb-2">
                <ul className="space-y-1.5">
                  {combo.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-foreground/80"
                    >
                      <span className="w-1 h-1 rounded-full bg-mem-gold flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="flex items-center justify-between pt-2 border-t border-border">
                <div>
                  <span className="text-2xl font-bold text-gradient-gold">
                    {combo.price}
                  </span>
                  <span className="ml-2 text-xs text-mem-red font-medium">
                    {combo.savings}
                  </span>
                </div>
                <a
                  href="tel:9011234567"
                  className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-mem-gold transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Order
                </a>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
