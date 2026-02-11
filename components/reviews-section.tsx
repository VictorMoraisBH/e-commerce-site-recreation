"use client"

import { useState } from "react"
import { Star, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"

const ratingBreakdown = [
  { stars: 5, count: 362, pct: 94 },
  { stars: 4, count: 24, pct: 6 },
  { stars: 3, count: 0, pct: 0 },
  { stars: 2, count: 0, pct: 0 },
  { stars: 1, count: 0, pct: 0 },
]

const totalReviews = 386
const avgRating = 4.9

const reviews = [
  {
    name: "Adriana Castaneda",
    verified: true,
    rating: 5,
    date: "01/15/2026",
    title: "Excelente calidad!",
    text: "La orden fue entregada antes de la fecha establecida, excelente fijacion y duracion maravillosa! Muy bueno!",
    image: "/images/review-1.jpg",
  },
  {
    name: "Sonia Cervantes",
    verified: true,
    rating: 5,
    date: "01/12/2026",
    title: "Increible aroma",
    text: "Llego antes de la fecha estimada, el aroma fija mucho bien y la duracion es maravillosa! Recomiendo Xellin!",
    image: "/images/review-2.jpg",
  },
  {
    name: "Angela Morales",
    verified: true,
    rating: 5,
    date: "01/08/2026",
    title: "Sensacion agradable",
    text: "Es un perfume que transmite una sensacion agradable. La orden fue entregada antes de la fecha establecida, excelente fijacion y duracion maravillosa! Muy bueno!",
    image: "/images/review-3.jpg",
  },
  {
    name: "Renata Lionel",
    verified: true,
    rating: 5,
    date: "12/28/2025",
    title: "Economico y excelente",
    text: "La orden fue entregada antes de la fecha establecida, excelente fijacion y duracion maravillosa! Muy bueno! Me encanto gracias ademas de economico el perfume.",
    image: "/images/review-4.jpg",
  },
  {
    name: "Maria Gonzalez",
    verified: true,
    rating: 5,
    date: "12/20/2025",
    title: "Super recomendado",
    text: "Hermoso aroma, dura todo el dia. Lo uso para trabajar y siempre recibo halagos. La entrega fue rapida y el packaging muy lindo.",
    image: null,
  },
  {
    name: "Lucia Fernandez",
    verified: true,
    rating: 4,
    date: "12/15/2025",
    title: "Muy bueno",
    text: "Buen perfume, me gusto mucho el aroma. La fijacion es buena, dura unas 6 horas. Volveria a comprar sin dudas.",
    image: null,
  },
  {
    name: "Carolina Perez",
    verified: true,
    rating: 5,
    date: "12/10/2025",
    title: "Perfecto para regalo",
    text: "Lo compre para regalar y fue un exito! El pack de 4 perfumes es una oferta increible. Todos los aromas son hermosos.",
    image: null,
  },
  {
    name: "Valentina Torres",
    verified: true,
    rating: 5,
    date: "12/05/2025",
    title: "Aroma sofisticado",
    text: "Un perfume con mucha presencia. La fijacion es excelente y el aroma evoluciona muy bien en la piel durante todo el dia.",
    image: null,
  },
]

const REVIEWS_PER_PAGE = 4

export function ReviewsSection() {
  const [page, setPage] = useState(0)
  const [filterStar, setFilterStar] = useState<number | null>(null)

  const filtered = filterStar
    ? reviews.filter((r) => r.rating === filterStar)
    : reviews

  const totalPages = Math.ceil(filtered.length / REVIEWS_PER_PAGE)
  const currentReviews = filtered.slice(
    page * REVIEWS_PER_PAGE,
    page * REVIEWS_PER_PAGE + REVIEWS_PER_PAGE
  )

  return (
    <section className="py-12 bg-background">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Title */}
        <h2 className="text-2xl md:text-3xl font-black text-center text-foreground mb-1 uppercase tracking-tight">
          Opiniones Clientes
        </h2>
        <div className="border-b border-border mb-8" />

        {/* Rating Summary */}
        <div className="flex flex-col md:flex-row gap-8 mb-8">
          {/* Left: Big number */}
          <div className="flex flex-col items-center md:items-start gap-1 md:min-w-[140px]">
            <div className="flex items-baseline gap-1">
              <span className="text-5xl md:text-6xl font-black text-foreground leading-none">
                {avgRating}
              </span>
              <span className="text-xl text-muted-foreground font-bold">/5</span>
            </div>
            <div className="flex items-center gap-0.5 mt-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className="h-4 w-4 fill-foreground text-foreground"
                />
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              {totalReviews} Opiniones
            </p>
          </div>

          {/* Center: Bars */}
          <div className="flex-1 flex flex-col gap-1.5 justify-center">
            {ratingBreakdown.map((item) => (
              <button
                key={item.stars}
                type="button"
                onClick={() =>
                  setFilterStar(filterStar === item.stars ? null : item.stars)
                }
                className={`flex items-center gap-2 group bg-transparent ${
                  filterStar === item.stars ? "opacity-100" : "opacity-80 hover:opacity-100"
                }`}
              >
                <span className="text-xs font-semibold text-foreground w-3 text-right">
                  {item.stars}
                </span>
                <Star className="h-3 w-3 fill-foreground text-foreground flex-shrink-0" />
                <div className="flex-1 h-2.5 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-foreground rounded-full"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
                <span className="text-xs text-muted-foreground w-7 text-right">
                  {item.pct}%
                </span>
              </button>
            ))}
          </div>

          {/* Right: Write review */}
          <div className="flex items-center justify-center md:justify-end">
            <button
              type="button"
              className="px-6 py-2.5 bg-foreground text-background text-xs font-bold uppercase tracking-wider rounded-md hover:bg-foreground/90 transition-colors"
            >
              Escribir una Opinion
            </button>
          </div>
        </div>

        {/* Review Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {currentReviews.map((review) => (
            <div
              key={review.name}
              className="p-5 flex flex-col gap-2"
            >
              {/* Name + Cliente Verificado */}
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-bold text-sm text-foreground">
                  {review.name}
                </span>
                {review.verified && (
                  <>
                    <span className="text-xs text-muted-foreground">-</span>
                    <span className="text-xs text-foreground font-medium italic">
                      Cliente Verificado
                    </span>
                    <CheckCircle2 className="h-3.5 w-3.5 text-green-500 flex-shrink-0" />
                  </>
                )}
              </div>

              {/* Stars */}
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-4 w-4 ${
                      star <= review.rating
                        ? "fill-foreground text-foreground"
                        : "fill-muted text-muted"
                    }`}
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-sm text-foreground leading-relaxed">
                {review.text}
              </p>

              {/* Image - large */}
              {review.image && (
                <div className="relative w-full aspect-[4/3] overflow-hidden rounded-lg bg-muted mt-2">
                  <Image
                    src={review.image || "/placeholder.svg"}
                    alt={`Review de ${review.name}`}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-3 mt-8">
            <button
              type="button"
              onClick={() => setPage(Math.max(0, page - 1))}
              disabled={page === 0}
              className="h-8 w-8 flex items-center justify-center rounded-full border border-border text-foreground disabled:opacity-30 hover:bg-muted transition-colors bg-transparent"
              aria-label="Pagina anterior"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setPage(i)}
                className={`h-8 w-8 flex items-center justify-center rounded-full text-xs font-bold transition-colors bg-transparent ${
                  page === i
                    ? "bg-foreground text-background"
                    : "border border-border text-foreground hover:bg-muted"
                }`}
                style={page === i ? { backgroundColor: "hsl(var(--foreground))", color: "hsl(var(--background))" } : {}}
              >
                {i + 1}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setPage(Math.min(totalPages - 1, page + 1))}
              disabled={page === totalPages - 1}
              className="h-8 w-8 flex items-center justify-center rounded-full border border-border text-foreground disabled:opacity-30 hover:bg-muted transition-colors bg-transparent"
              aria-label="Proxima pagina"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
