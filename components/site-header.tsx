"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, ShoppingBag, Search, User } from "lucide-react"

const navLinks = [
  "SOLO POR HOY XELLIN.",
  "OFERTAS DESTACADAS.",
  "BEST SELLERS XELLIN.",
  "PROMOCIONES ACTIVAS.",
  "MAS ELEGIDOS XELLIN.",
  "LOS MAS BUSCADOS.",
  "LOS FAVORITOS XELLIN.",
  "SELECCION PREMIUM.",
  "RECOMENDADOS XELLIN.",
  "COLECCION EXCLUSIVAS.",
]

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50">
      {/* Main header bar - BLACK background */}
      <div className="bg-black">
        <div className="mx-auto flex h-14 md:h-20 max-w-7xl items-center justify-between px-4 lg:px-8">
          {/* Left: Hamburger + Search */}
          <div className="flex items-center gap-2.5 flex-1">
            <button
              type="button"
              className="lg:hidden text-white"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Cerrar menu" : "Abrir menu"}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <button type="button" className="text-white" aria-label="Buscar">
              <Search className="h-5 w-5" />
            </button>
            <span className="hidden lg:inline text-sm text-white/70">{"Que Busca?"}</span>
          </div>

          {/* Center: Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/images/logotipoxelin.png"
              alt="Xellin"
              width={180}
              height={50}
              className="h-8 md:h-14 w-auto object-contain"
              priority
            />
          </Link>

          {/* Right: Actions */}
          <div className="flex items-center justify-end gap-3 md:gap-4 flex-1">
            <span className="hidden lg:inline text-sm text-white">{"Login ›"}</span>
            <button type="button" className="text-white" aria-label="Mi cuenta">
              <User className="h-5 w-5" />
            </button>
            <button type="button" className="relative text-white" aria-label="Carrito">
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute -top-1.5 -right-1.5 flex h-3.5 w-3.5 md:h-4 md:w-4 items-center justify-center rounded-full bg-white text-black text-[8px] md:text-[10px] font-bold">
                1
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Navigation bar - desktop only */}
      <div className="hidden lg:block bg-black border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 py-3.5" aria-label="Categories">
            {navLinks.map((link) => (
              <Link
                key={link}
                href="/"
                className="text-xs font-semibold uppercase tracking-wider text-white hover:text-white/70 transition-colors whitespace-nowrap"
              >
                {link}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <nav className="lg:hidden bg-black px-4 py-4 border-t border-white/10" aria-label="Mobile navigation">
          <div className="flex items-center gap-2 text-white/70 mb-4 pb-4 border-b border-white/10">
            <Search className="h-4 w-4" />
            <span className="text-sm">{"Que Busca?"}</span>
          </div>
          <div className="flex flex-col gap-3 max-h-64 overflow-y-auto">
            {navLinks.map((link) => (
              <Link
                key={link}
                href="/"
                className="text-xs font-semibold uppercase tracking-wider text-white"
                onClick={() => setMobileOpen(false)}
              >
                {link}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
