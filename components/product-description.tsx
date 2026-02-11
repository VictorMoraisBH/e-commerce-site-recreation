import Image from "next/image"
import {
  Star,
  Shield,
  Truck,
  MapPin,
  RefreshCcw,
  Clock,
  Sparkles,
  Wind,
  Droplets,
  Gem,
  Timer,
  CalendarDays,
} from "lucide-react"

const brandNames = [
  "PACO RABANNE",
  "D&G",
  "CHANEL",
  "TOM FORD",
  "BURBERRY",
  "VERSACE",
  "CAROLINA HERRERA",
  "CALVIN KLEIN",
  "DIOR",
  "GUCCI",
  "HERMES",
  "GIORGIO ARMANI",
  "BVLGARI",
  "JEAN PAUL GAULTIER",
  "LOEWE",
  "VALENTINO",
]

const concentrations = [
  {
    title: "PARFUM",
    description:
      "La forma mas intensa de la perfumeria. Fragancias profundas, marcadas y sofisticadas, ideales para quienes buscan presencia y mayor duracion.",
  },
  {
    title: "EAU DE PARFUM",
    description:
      "El equilibrio perfecto entre intensidad y elegancia. Versatil para el dia y la noche, con excelente desempeno y evolucion en la piel.",
  },
  {
    title: "EAU DE TOILETTE",
    description:
      "Ligera, fresca y confortable. Perfecta para el uso diario, climas calidos o para quienes prefieren fragancias mas suaves.",
  },
]

const performanceFeatures = [
  { icon: Clock, title: "Alta Fijacion." },
  { icon: Gem, title: "Aroma Marcado y Sofisticado." },
  { icon: Wind, title: "Excelente Proyeccion." },
  { icon: Droplets, title: "Muy Buena Durabilidad en la Piel." },
  { icon: Sparkles, title: "Alta Intensidad aromatica." },
  { icon: CalendarDays, title: "Para el Dia a Dia O Ocasiones Especiales." },
]

const guaranteeCards = [
  {
    icon: Shield,
    title: "GARANTIA DE SATISFACCION",
    description:
      "Tenes 7 dias desde la recepcion para solicitar cambio o devolucion, conforme a la normativa de defensa del consumidor.",
  },
  {
    icon: Truck,
    title: "ENVIO RAPIDO",
    description:
      "Entrega garantizada en todo el pais, con embalaje seguro para preservar la fragancia.",
  },
  {
    icon: RefreshCcw,
    title: "GARANTIA DE SATISFACCION",
    description:
      "Tenes 7 dias desde la recepcion para solicitar cambio o devolucion, conforme a la normativa de defensa del consumidor.",
  },
  {
    icon: MapPin,
    title: "SEGUIMIENTO DEL PEDIDO",
    description:
      "Recibi actualizaciones de tu pedido por e-mail o WhatsApp, desde el envio hasta la entrega.",
  },
]

export function ProductDescription() {
  return (
    <div className="bg-[#0a0a0a] text-white">
      {/* Section 1: La Fragancia Correcta */}
      <section className="py-16 md:py-24 px-4">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-2xl md:text-3xl font-serif tracking-[0.25em] text-white/70 mb-4">
            XELLIN
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-white/80 mb-1">
            LA FRAGANCIA CORRECTA
          </h2>
          <p className="text-3xl md:text-5xl font-black text-white tracking-tight mb-8">
            LO CAMBIA TODO
          </p>
          <p className="text-base md:text-lg font-bold text-white italic max-w-xl mx-auto leading-relaxed mb-4">
            {"No necesitas pagar caro para usar un perfume impactante, elegante y elogiado."}
          </p>
          <p className="text-sm text-white/60 max-w-xl mx-auto leading-relaxed">
            {
              "Nuestra coleccion de perfumes de alta perfumeria ofrece alta fijacion, proyeccion intensa y esencias premium, pensadas para quienes buscan presencia, identidad y estilo todos los dias."
            }
          </p>
        </div>
        <div className="mx-auto max-w-2xl mt-10">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
            <Image
              src="/images/desc-fragancia.jpg"
              alt="Coleccion de fragancias premium"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Section 2: Elegi Tu Fragancia */}
      <section className="py-16 md:py-20 px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white/80 mb-1">
            {"ELEGI TU"}
          </h2>
          <p className="text-3xl md:text-5xl font-black text-white tracking-tight mb-8">
            FRAGANCIA
          </p>
          <p className="text-sm md:text-base text-white/70 max-w-xl mx-auto leading-relaxed">
            {"Tenemos opciones "}
            <strong className="text-white">masculinas, femeninas y unisex</strong>
            {
              ", con perfumes que van de lo dulce a lo amaderado, de lo fresco a lo intenso. Si buscas perfumes sofisticados, modernos y con caracter, aca encontras la fragancia ideal para tu estilo."
            }
          </p>
        </div>
      </section>

      {/* Section 3: Hero Bottles + Brand Logos */}
      <section className="py-10 px-4">
        <div className="mx-auto max-w-2xl mb-14">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
            <Image
              src="/images/desc-hero-bottles.jpg"
              alt="Fragancias de alta perfumeria"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Brand logos grid */}
        <div className="mx-auto max-w-3xl">
          <div className="grid grid-cols-4 gap-4 md:gap-6">
            {brandNames.map((brand) => (
              <div
                key={brand}
                className="flex items-center justify-center py-3 px-1"
              >
                <span className="text-[10px] md:text-xs font-bold text-white/70 text-center tracking-wider leading-tight">
                  {brand}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Concentraciones de Alta Perfumeria */}
      <section className="py-16 md:py-24 px-4">
        <div className="mx-auto max-w-3xl text-center mb-10">
          <h2 className="text-xl md:text-2xl font-bold text-white/70 italic mb-1">
            CONCENTRACIONES DE
          </h2>
          <p className="text-3xl md:text-5xl font-black text-white tracking-tight">
            {"ALTA PERFUMERIA"}
          </p>
          <p className="text-sm text-white/50 max-w-lg mx-auto leading-relaxed mt-4">
            {
              "Nuestras fragancias se desarrollan en diferentes concentraciones, para que elijas la intensidad ideal para cada momento."
            }
          </p>
        </div>
        <div className="mx-auto max-w-2xl mb-14">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
            <Image
              src="/images/desc-concentration.jpg"
              alt="Concentraciones de alta perfumeria"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Concentration cards */}
        <div className="mx-auto max-w-3xl flex flex-col gap-4">
          {concentrations.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-white/5 px-6 py-8 text-center"
            >
              <h3 className="text-2xl md:text-3xl font-black text-white mb-3">
                {item.title}
              </h3>
              <p className="text-sm text-white/60 leading-relaxed max-w-md mx-auto">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 5: Performance y Sofisticacion */}
      <section className="py-16 md:py-24 px-4">
        <div className="mx-auto max-w-3xl text-center mb-8">
          <h2 className="text-lg md:text-xl font-bold text-white/70 tracking-wider mb-1">
            PERFORMANCE Y SOFISTICACION
          </h2>
          <p className="text-3xl md:text-5xl font-black text-white tracking-tight">
            EN CADA FRAGANCIA
          </p>
          <p className="text-sm text-white/50 max-w-lg mx-auto leading-relaxed mt-4">
            {
              "Cada fragancia de nuestra coleccion fue pensada para combinar con diferentes estilos: de lo discreto a lo intenso, de lo clasico a lo moderno. No elegis solo un perfume. Elegis como queres ser recordado."
            }
          </p>
        </div>
        <div className="mx-auto max-w-2xl mb-14">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
            <Image
              src="/images/desc-performance.jpg"
              alt="Performance y sofisticacion en cada fragancia"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Performance icons grid */}
        <div className="mx-auto max-w-2xl">
          <div className="grid grid-cols-3 gap-6 md:gap-8">
            {performanceFeatures.map((feat) => (
              <div key={feat.title} className="flex flex-col items-center text-center gap-2">
                <div className="flex items-center justify-center w-14 h-14 rounded-full border border-white/20">
                  <feat.icon className="h-6 w-6 text-white" />
                </div>
                <p className="text-xs md:text-sm font-bold text-white leading-tight">
                  {feat.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Clientes Satisfechos */}
      <section className="py-16 md:py-24 px-4">
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-1 mb-6">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className="h-8 w-8 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white italic mb-1">
            {"MAS DE 258.000"}
          </h2>
          <p className="text-xl md:text-2xl font-bold text-white/70 tracking-wider mb-6">
            CLIENTES SATISFECHOS
          </p>
          <p className="text-sm md:text-base text-white/60 max-w-lg mx-auto leading-relaxed italic">
            {
              "Nuestra marca ya conquisto a miles de clientes que eligieron calidad, sofisticacion y fragancias marcadas para el dia a dia. Trabajamos con altos estandares de perfumeria, control de calidad riguroso y foco total en experiencia del cliente."
            }
          </p>
        </div>
      </section>

      {/* Section 7: Garantia */}
      <section className="py-16 md:py-20 px-4">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-black text-white text-center mb-10">
            {"GARANTIA"}
          </h2>

          <div className="flex flex-col gap-4">
            {guaranteeCards.map((card, i) => (
              <div
                key={i}
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 px-5 py-5 md:px-6 md:py-6"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-white/10 flex-shrink-0">
                  <card.icon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wide mb-1">
                    {card.title}
                  </h3>
                  <p className="text-xs text-white/50 leading-relaxed uppercase tracking-wide">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
