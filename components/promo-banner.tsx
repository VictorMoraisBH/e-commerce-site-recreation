"use client"

import { useState, useEffect, useCallback } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const messages = [
  "Desde 2020 Creando Nuevos Recuerdos.",
  "Ofertas Temporal Xellin Hasta 75% Off!",
]

export function PromoBanner() {
  const [index, setIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [direction, setDirection] = useState<"left" | "right">("right")

  const animate = useCallback((newIndex: number, dir: "left" | "right") => {
    setDirection(dir)
    setIsAnimating(true)
    setTimeout(() => {
      setIndex(newIndex)
      setIsAnimating(false)
    }, 300)
  }, [])

  const prev = () => {
    if (isAnimating) return
    const newIndex = index === 0 ? messages.length - 1 : index - 1
    animate(newIndex, "left")
  }

  const next = useCallback(() => {
    if (isAnimating) return
    const newIndex = index === messages.length - 1 ? 0 : index + 1
    animate(newIndex, "right")
  }, [index, isAnimating, animate])

  useEffect(() => {
    const timer = setInterval(() => {
      next()
    }, 4000)
    return () => clearInterval(timer)
  }, [next])

  return (
    <>
      <div className="h-1.5 bg-black w-full" />
      <div className="bg-[#FA7800] text-white overflow-hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-6 px-4 py-1">
          <button
            type="button"
            onClick={prev}
            aria-label="Anterior"
            className="text-white/90 hover:text-white transition-colors shrink-0"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="overflow-hidden relative h-5 flex items-center justify-center min-w-0">
            <p
              className={`text-[10px] sm:text-sm font-sans font-semibold tracking-wide text-center whitespace-nowrap transition-all duration-300 ease-in-out ${
                isAnimating
                  ? direction === "right"
                    ? "-translate-x-full opacity-0"
                    : "translate-x-full opacity-0"
                  : "translate-x-0 opacity-100"
              }`}
            >
              {messages[index]}
            </p>
          </div>
          <button
            type="button"
            onClick={next}
            aria-label="Siguiente"
            className="text-white/90 hover:text-white transition-colors shrink-0"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </>
  )
}
