"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet"
import { Menu, Phone } from "lucide-react"

const navLinks = [
  { href: "#hero", label: "Home" },
  { href: "#combos", label: "Combos" },
  { href: "#menu", label: "Menu" },
  { href: "#events", label: "Events" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
]

const btnClasses =
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none"

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/95 backdrop-blur-xl border-b border-border shadow-2xl shadow-black/50"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#hero"
            className="flex items-center gap-2 group"
          >
            <span className="text-xl md:text-2xl font-bold tracking-tight">
              <span className="text-gradient-gold">MEM</span>{" "}
              <span className="text-foreground">FOOD TRUCK</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group"
              >
                {link.label}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary rounded-full transition-all duration-300 group-hover:w-4/5" />
              </a>
            ))}
            <a
              href="tel:9011234567"
              className={`${btnClasses} ml-3 h-8 gap-1.5 px-2.5 bg-primary text-primary-foreground hover:bg-primary/80`}
            >
              <Phone className="w-4 h-4" />
              Order Now
            </a>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden flex items-center gap-3">
            <a
              href="tel:9011234567"
              aria-label="Call to order"
              className={`${btnClasses} size-8 text-primary hover:bg-muted hover:text-foreground`}
            >
              <Phone className="w-5 h-5" />
            </a>
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger>
                <Button variant="ghost" size="icon" aria-label="Menu">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[280px] bg-background border-l border-border pt-16">
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <div className="flex flex-col gap-2">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="px-4 py-3 text-lg font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                  <a
                    href="tel:9011234567"
                    className={`${btnClasses} mt-4 h-9 gap-1.5 px-2.5 bg-primary text-primary-foreground hover:bg-primary/80`}
                  >
                    <Phone className="w-4 h-4" />
                    Call 901-123-4567
                  </a>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  )
}
