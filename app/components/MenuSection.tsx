"use client"

import { useState, useEffect, useRef } from "react"
import { menuCategories } from "@/lib/menu-data"
import { Card, CardContent } from "@/components/ui/card"
import { Phone } from "lucide-react"

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<string>("drinks")
  const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set())
  const sectionRef = useRef<HTMLElement>(null)

  const activeMenu = menuCategories.find((c) => c.id === activeCategory)

  useEffect(() => {
    setVisibleItems(new Set())
    // Small delay to let DOM update before observing
    const timer = setTimeout(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("data-menu-id")
              if (id) setVisibleItems((prev) => new Set([...prev, id]))
            }
          })
        },
        { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
      )

      const cards = sectionRef.current?.querySelectorAll("[data-menu-id]")
      cards?.forEach((card) => observer.observe(card))

      return () => observer.disconnect()
    }, 100)
    return () => clearTimeout(timer)
  }, [activeCategory])

  return (
    <section id="menu" ref={sectionRef} className="py-24 md:py-32 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10">
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-widest text-mem-gold border border-mem-gold/30 rounded-full bg-mem-gold/10 mb-4">
            Full Menu
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            The <span className="text-gradient-gold">Menu</span>
          </h2>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {menuCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-300 ${
                activeCategory === cat.id
                  ? "bg-primary text-primary-foreground shadow-lg shadow-mem-gold/25"
                  : "bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        {activeMenu && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {activeMenu.items.map((item, index) => {
              const hasVariants = item.variants && item.variants.length > 0

              return (
                <Card
                  key={item.id}
                  data-menu-id={item.id}
                  className={`group overflow-hidden border-border bg-card hover:border-mem-gold/30 transition-all duration-500 hover:shadow-xl hover:shadow-mem-gold/5 ${
                    visibleItems.has(item.id)
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-6"
                  }`}
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  {/* Item Image */}
                  {item.image && (
                    <div className="relative h-40 overflow-hidden bg-muted">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                    </div>
                  )}

                  <CardContent className={item.image ? "p-5" : "p-5"}>
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="text-lg font-semibold group-hover:text-mem-gold transition-colors">
                        {item.name}
                      </h3>
                      {!hasVariants && item.price && (
                        <span className="text-xl font-bold text-gradient-gold flex-shrink-0">
                          {item.price}
                        </span>
                      )}
                    </div>

                    {item.description && (
                      <p className="text-sm text-muted-foreground mb-3">
                        {item.description}
                      </p>
                    )}

                    {hasVariants && (
                      <div className="space-y-1.5 mt-3 pt-3 border-t border-border">
                        {item.variants!.map((v, vi) => (
                          <div
                            key={v.label}
                            className="flex items-center justify-between py-1"
                          >
                            <span className="text-sm text-muted-foreground">
                              {v.label}
                            </span>
                            <span className="text-sm font-bold text-gradient-gold">
                              {v.price}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <a
            href="tel:9011234567"
            className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 rounded-full shadow-2xl shadow-mem-gold/25 font-medium transition-all hover:scale-105"
          >
            <Phone className="w-5 h-5" />
            Call 901-123-4567 to Order
          </a>
        </div>
      </div>
    </section>
  )
}
