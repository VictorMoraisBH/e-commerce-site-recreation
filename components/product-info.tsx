"use client"

import { useState } from "react"
import { Star, Minus, Plus, Truck, RotateCcw, ShieldCheck } from "lucide-react"

export function ProductInfo() {
  const [quantity, setQuantity] = useState(1)

  return (
    <div className="flex flex-col gap-2.5">
      {/* Badge */}
      <div className="inline-flex self-start items-center px-2.5 py-1 bg-foreground text-background">
        <span className="text-[9px] uppercase tracking-wider font-semibold leading-none">
          OFERTAS TEMPORAL XELLIN POR TIEMPO LIMITADO.
        </span>
      </div>

      {/* Title */}
      <h1 className="text-base md:text-lg font-bold text-foreground leading-tight tracking-tight">
        PACKS XELLIN EAU DE PARFUM 100 ML {"·"} COMPRA 01 LLEVA 04. {"®"}
      </h1>

      {/* Rating */}
      <div className="flex items-center gap-1.5">
        <div className="flex items-center gap-px" aria-label="Rating 4.9 out of 5">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              className="h-3.5 w-3.5 fill-foreground text-foreground"
            />
          ))}
        </div>
        <span className="text-xs text-foreground font-medium">4.9</span>
        <span className="text-xs text-muted-foreground">(386 Opiniones.)</span>
      </div>

      {/* Price */}
      <div className="flex items-baseline gap-2.5 pb-3 border-b border-border">
        <span className="text-2xl md:text-3xl font-bold text-foreground leading-none">$49.990,00</span>
        <span className="text-sm text-muted-foreground line-through">$200.000,00</span>
        <span className="inline-flex items-center px-2 py-0.5 bg-foreground text-background text-[10px] font-bold rounded-full leading-none">
          -75%
        </span>
      </div>

      {/* Offer variant */}
      <div className="pt-1.5">
        <p className="text-xs font-bold text-foreground uppercase mb-1">
          OFERTA: PACK SOLO POR HOY
        </p>
        <button
          type="button"
          className="px-4 py-1.5 border border-foreground text-xs font-bold text-foreground uppercase bg-transparent rounded-md"
        >
          PACK SOLO POR HOY
        </button>
      </div>

      {/* Size */}
      <div className="pt-1.5">
        <p className="text-xs font-bold text-foreground uppercase mb-1">
          {"TAMANO: 4X1 · 100 ML C/U · ( 400 ML )"}
        </p>
        <button
          type="button"
          className="px-4 py-1.5 border border-foreground text-xs font-bold text-foreground uppercase bg-transparent rounded-md"
        >
          {"4X1 · 100 ML C/U · ( 400 ML )"}
        </button>
      </div>


      {/* Add to Cart */}
      <button
        type="button"
        className="w-full flex items-center justify-center h-11 bg-foreground text-background text-xs uppercase tracking-[0.2em] font-bold hover:bg-foreground/90 transition-colors mt-1 rounded-md"
      >
        AGREGAR AL CARRITO
      </button>

      {/* Trust badges */}
      <div className="flex flex-col gap-4 pt-3 border-t border-border">
        <div className="flex items-start gap-3">
          <Truck className="h-5 w-5 text-foreground flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold text-foreground leading-snug">{"Envio de 02 a 05 Dias Habiles."}</p>
            <p className="text-xs text-muted-foreground leading-relaxed">{"Envios Gratis a toda la Argentina."}</p>
            <p className="text-xs text-muted-foreground leading-relaxed">{"Envios realizados via carrier a todo el pais."}</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <RotateCcw className="h-5 w-5 text-foreground flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold text-foreground leading-snug">Devoluciones Gratuitas.</p>
            <p className="text-xs text-muted-foreground leading-relaxed">Cambia tus productos sin costo alguno.</p>
            <p className="text-xs text-muted-foreground leading-relaxed">{"Devoluciones hasta 7 dias despues de recibo."}</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <ShieldCheck className="h-5 w-5 text-foreground flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold text-foreground leading-snug">{"Garantia Xellin 90 Dias Corridos."}</p>
            <p className="text-xs text-muted-foreground leading-relaxed">{"Hasta 07 dias despues para cambios."}</p>
            <p className="text-xs text-muted-foreground leading-relaxed">Reembolsos 100% de tu dinero garantizado.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
