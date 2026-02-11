"use client"

import Link from "next/link"
import { Clock, MessageCircle, Mail, Facebook, Instagram, Youtube, ArrowRight } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="border-t border-background/10" />
      <div className="mx-auto max-w-7xl px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Atencion al cliente */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-background mb-6">
              {"ATENCION AL CLIENTE."}
            </h4>
            <ul className="flex flex-col gap-3">
              <li className="flex items-center gap-2 text-sm text-background/80">
                <Clock className="h-4 w-4 flex-shrink-0" />
                {"Horario: 09:00 as 18:00."}
              </li>
              <li className="flex items-center gap-2 text-sm text-background/80">
                <MessageCircle className="h-4 w-4 flex-shrink-0" />
                {"Whatsapp: +54 11 4827-7800."}
              </li>
              <li className="flex items-center gap-2 text-sm text-background/80">
                <Mail className="h-4 w-4 flex-shrink-0" />
                {"Email: contacto@xellinargentina.com."}
              </li>
            </ul>
          </div>

          {/* Politicas */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-background mb-6">
              {"POLITICAS XELLIN."}
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                "Politica de Devoluciones.",
                "Terminos y Condiciones.",
                "Preguntas Frecuentes.",
                "Politica de Privacidad.",
                "Politica de Garantia.",
                "Politica de Cookies.",
                "Politica de Envios.",
                "Avisos Legales.",
              ].map((item) => (
                <li key={item}>
                  <Link href="/" className="text-sm text-background/80 hover:text-background transition-colors">
                    {`. ${item}`}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ventajas */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-background mb-6">
              {"VENTAJAS DE XELLIN."}
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                "Soporte 100% Humanizado.",
                "Garantia Xellin de 90 Dias.",
                "Sello SSL de Seguridade.",
                "Devoluciones Gratuitas.",
                "Empresa Certificada.",
                "Marca Registrada.",
              ].map((item) => (
                <li key={item} className="text-sm text-background/80">
                  {`. ${item}`}
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-background mb-6">
              {"MANTENTE AL DIA CON XELLIN."}
            </h4>
            <form className="flex items-center border-b border-background/40" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Tu e-mail."
                className="flex-1 bg-transparent text-sm text-background placeholder:text-background/50 py-2 focus:outline-none"
                aria-label="Email para newsletter"
              />
              <button type="submit" aria-label="Suscribirse" className="text-background p-2">
                <ArrowRight className="h-5 w-5" />
              </button>
            </form>
          </div>

          {/* Redes Sociales */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-background mb-6">
              NUESTRAS REDES SOCIALES.
            </h4>
            <div className="flex flex-wrap gap-2">
              {[
                { icon: Facebook, label: "Facebook" },
                { icon: Instagram, label: "Instagram" },
                { icon: Youtube, label: "YouTube" },
              ].map(({ icon: Icon, label }) => (
                <Link
                  key={label}
                  href="/"
                  className="flex items-center justify-center h-10 w-10 bg-background text-foreground rounded-md hover:bg-background/90 transition-colors"
                  aria-label={label}
                >
                  <Icon className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-background/10 text-center">
          <p className="text-xs text-background/60">
            {"© 2020 - 2026 Xellin. | Todos los derechos reservados."}
          </p>
          <p className="text-xs text-background/60 mt-1">
            {"| Av. Pueyrredon 1640, Buenos Aires, Argentina. |"}
          </p>
        </div>
      </div>
    </footer>
  )
}
