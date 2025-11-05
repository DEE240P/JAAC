import Link from "next/link"
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react"
import { Logo } from "./logo"

export function Footer() {
  return (
    <footer className="bg-card border-t border-gray-200 relative overflow-hidden">
      {/* Geometric background accents */}
      <div className="absolute top-0 right-0 w-64 h-64 border border-gold/5 rotate-45" />
      <div className="absolute bottom-0 left-20 w-32 h-32 border border-gold/5 -rotate-12" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Logo and tagline */}
          <div className="lg:col-span-4">
            <Logo className="h-20 w-20 mb-6" />
            <h3 className="text-2xl font-serif font-bold text-foreground mb-3">JAACS Barbershop</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Sharp cuts. South Side pride. Where tradition meets precision on Lincoln Ave.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-navy transition-all gold-glow-hover"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-navy transition-all gold-glow-hover"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-navy mb-4 uppercase tracking-wider">Contact</h3>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-navy flex-shrink-0 mt-0.5" />
                <span className="text-foreground leading-relaxed">
                  1126 W Lincoln Ave
                  <br />
                  Milwaukee, WI 53215
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-navy flex-shrink-0" />
                <span className="text-foreground">TODO: (414) XXX-XXXX</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-navy flex-shrink-0" />
                <span className="text-foreground">TODO: info@jaacsbarbershop.com</span>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-navy mb-4 uppercase tracking-wider">Hours</h3>
            <div className="space-y-3 text-sm text-foreground">
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-navy flex-shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-medium">Mon - Sat</p>
                  <p className="text-muted-foreground">9:00 AM - 7:00 PM</p>
                  <p className="font-medium mt-2">Sunday</p>
                  <p className="text-muted-foreground">10:00 AM - 3:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-navy mb-4 uppercase tracking-wider">Quick Links</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <Link href="/services" className="text-foreground hover:text-navy transition-colors">
                Services
              </Link>
              <Link href="/barbers" className="text-foreground hover:text-navy transition-colors">
                Barbers
              </Link>
              <Link href="/booking" className="text-foreground hover:text-navy transition-colors">
                Book Now
              </Link>
              <Link href="/gallery" className="text-foreground hover:text-navy transition-colors">
                Gallery
              </Link>
              <Link href="/contact" className="text-foreground hover:text-navy transition-colors">
                Contact
              </Link>
              <Link href="/admin" className="text-foreground hover:text-navy transition-colors">
                Admin
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} JAACS Barbershop. All rights reserved.</p>
            <p className="text-navy/70">Serving Milwaukee&apos;s South Side with pride.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
