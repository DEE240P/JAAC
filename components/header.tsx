"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Logo } from "./logo"

const navigation = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Barbers", href: "/barbers" },
  { name: "Gallery", href: "/gallery" },
  { name: "Book Now", href: "/booking" },
  { name: "Contact", href: "/contact" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed left-0 top-0 z-50 h-screen w-20 lg:w-24 bg-navy/95 backdrop-blur border-r border-gold/20 flex flex-col items-center py-6">
      {/* Logo */}
      <Link href="/" className="mb-12 group">
        <Logo className="h-16 w-16 lg:h-20 lg:w-20 transition-transform group-hover:scale-110" />
      </Link>

      {/* Desktop Navigation - Vertical */}
      <nav className="hidden lg:flex flex-col gap-8 flex-1 items-center justify-center">
        {navigation.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="writing-mode-vertical text-sm font-semibold tracking-wider text-white/80 hover:text-gold transition-colors relative group"
            style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
          >
            {item.name}
            <span className="absolute left-1/2 -translate-x-1/2 bottom-0 h-0 w-0.5 bg-gold transition-all group-hover:h-8" />
          </Link>
        ))}
      </nav>

      {/* Mobile Menu Button */}
      <button
        type="button"
        className="lg:hidden mt-auto p-2 text-foreground hover:text-gold transition-colors"
        onClick={() => setMobileMenuOpen(true)}
      >
        <span className="sr-only">Open main menu</span>
        <Menu className="h-6 w-6" aria-hidden="true" />
      </button>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-background/95 backdrop-blur">
          <div className="flex flex-col h-full p-6">
            <div className="flex items-center justify-between mb-12">
              <Logo className="h-16 w-16" />
              <button
                type="button"
                className="p-2 text-foreground hover:text-gold transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sr-only">Close menu</span>
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <nav className="flex flex-col gap-6 flex-1 justify-center">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-3xl font-serif font-bold text-foreground hover:text-gold transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}
