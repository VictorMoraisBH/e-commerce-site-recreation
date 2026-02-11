"use client"

import { useState, useCallback, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"

const influencers = [
  {
    name: "CAMILA SOTO",
    image: "/images/influencer-1.jpg",
    quote: "Xellin tiene aromas simplemente increibles!",
  },
  {
    name: "LUCIA FERRARO",
    image: "/images/influencer-2.jpg",
    quote: "Xellin siempre sorprende con sus fragancias.",
  },
  {
    name: "JULIETA ROCHET",
    image: "/images/influencer-3.jpg",
    quote: "Probe cuatro y ahora quiero probarlos todos.",
  },
  {
    name: "VALENTINA RUIZ",
    image: "/images/influencer-1.jpg",
    quote: "La calidad de Xellin es incomparable.",
  },
  {
    name: "MARTINA LOPEZ",
    image: "/images/influencer-2.jpg",
    quote: "Mis amigas siempre me preguntan que perfume uso.",
  },
  {
    name: "SOFIA NAVARRO",
    image: "/images/influencer-3.jpg",
    quote: "Un perfume que realmente dura todo el dia.",
  },
  {
    name: "CATALINA VEGA",
    image: "/images/influencer-1.jpg",
    quote: "Elegancia en cada gota. Amo Xellin.",
  },
  {
    name: "ISABELLA TORRES",
    image: "/images/influencer-2.jpg",
    quote: "El pack es una oferta increible, lo recomiendo.",
  },
]

export function FeaturesSection() {
  const [current, setCurrent] = useState(0)

  const goTo = useCallback((index: number) => {
    setCurrent(index)
  }, [])

  const prev = useCallback(() => {
    setCurrent((c) => (c === 0 ? influencers.length - 1 : c - 1))
  }, [])

  const next = useCallback(() => {
    setCurrent((c) => (c === influencers.length - 1 ? 0 : c + 1))
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c === influencers.length - 1 ? 0 : c + 1))
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="py-16 bg-background" id="coleccion">
      <div className="mx-auto max-w-2xl px-4">
        {/* Title */}
        <h2 className="text-2xl md:text-3xl font-black text-center text-foreground mb-10 tracking-wide">
          USAN XELLIN
        </h2>

        {/* Carousel */}
        <div className="relative">
          {/* Arrows */}
          <button
            type="button"
            onClick={prev}
            className="absolute left-0 md:-left-12 top-[40%] -translate-y-1/2 z-10 text-foreground/60 hover:text-foreground transition-colors"
            aria-label="Anterior"
          >
            <ChevronLeft className="h-7 w-7" />
          </button>

          <button
            type="button"
            onClick={next}
            className="absolute right-0 md:-right-12 top-[40%] -translate-y-1/2 z-10 text-foreground/60 hover:text-foreground transition-colors"
            aria-label="Siguiente"
          >
            <ChevronRight className="h-7 w-7" />
          </button>

          {/* Slide */}
          <div className="flex flex-col items-center gap-5 px-8">
            <div className="relative aspect-[3/4] w-full max-w-md overflow-hidden rounded-lg bg-muted">
              {influencers.map((person, index) => (
                <Image
                  key={person.name}
                  src={person.image || "/placeholder.svg"}
                  alt={person.name}
                  fill
                  className={`object-cover transition-opacity duration-500 ease-in-out ${
                    index === current ? "opacity-100" : "opacity-0"
                  }`}
                  priority={index === 0}
                />
              ))}
            </div>

            <div className="text-center">
              <p className="text-sm font-bold text-foreground tracking-wider mb-1">
                {`- ${influencers[current].name} -`}
              </p>
              <p className="text-sm text-foreground/80 leading-relaxed">
                {`"${influencers[current].quote}"`}
              </p>
            </div>
          </div>

          {/* Dots */}
          <div className="flex items-center justify-center gap-1.5 mt-6">
            {influencers.map((person, index) => (
              <button
                key={person.name}
                type="button"
                onClick={() => goTo(index)}
                className={`rounded-full transition-all duration-300 ${
                  index === current
                    ? "w-2.5 h-2.5 bg-foreground"
                    : "w-2 h-2 bg-foreground/25 hover:bg-foreground/40"
                }`}
                aria-label={`Ir a slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
