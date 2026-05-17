import { Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border py-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-bold mb-2">
              <span className="text-gradient-gold">MEM</span>{" "}
              <span className="text-foreground">FOOD TRUCK</span>
            </h3>
            <p className="text-sm text-muted-foreground">
              Cinematic street flavor in the heart of Memphis, TN.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              Links
            </h4>
            <div className="space-y-2">
              {[
                { href: "#hero", label: "Home" },
                { href: "#combos", label: "Combos" },
                { href: "#menu", label: "Menu" },
                { href: "#about", label: "About" },
                { href: "#contact", label: "Contact" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              Order
            </h4>
            <a
              href="tel:9011234567"
              className="inline-flex items-center gap-2 text-mem-gold hover:text-mem-gold/80 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="font-medium">901-123-4567</span>
            </a>
            <p className="text-xs text-muted-foreground mt-2">
              Memphis, TN
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Mem Food Truck. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
