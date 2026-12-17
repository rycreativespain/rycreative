import { useEffect, useRef, useState } from 'react'
import { Logo } from './Brand'
import { ArrowRight, ArrowUp, ArrowUpRight, Check, Copy, Mail, MapPin, Star } from './Icons'
import { navItems } from '../data'

const serviceLinks = [
  'Desarrollo de software',
  'Diseño de logotipos',
  'Identidad visual & brandbooks',
  'UI/UX & design systems',
]

export default function Footer() {
  const [copied, setCopied] = useState(false)
  const timeoutRef = useRef(null)

  useEffect(() => () => window.clearTimeout(timeoutRef.current), [])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText('hola@rycreative.es')
      setCopied(true)
      window.clearTimeout(timeoutRef.current)
      timeoutRef.current = window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <footer id="contacto" className="on-dark relative overflow-hidden bg-ink text-blush">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(to_right,#FCE9F0_1px,transparent_1px),linear-gradient(to_bottom,#FCE9F0_1px,transparent_1px)] [background-size:80px_80px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 h-[30rem] w-[30rem] rounded-full bg-lilac/20 blur-3xl"
      />
      <Star
        aria-hidden="true"
        className="pointer-events-none absolute right-[9%] top-20 hidden h-10 w-10 text-lilac/80 lg:block"
      />

      <div className="shell relative z-10 pb-10 pt-20 sm:pt-24 lg:pb-12 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="eyebrow text-blush/80">06</span>
              <span className="h-px w-9 bg-blush/25" />
              <span className="eyebrow text-blush/50">Contacto</span>
              <span className="ml-1 flex items-center gap-2 rounded-full border border-blush/15 px-3 py-1 font-mono text-[7px] uppercase tracking-[0.14em] text-blush/55">
                <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-lilac" />
                Agenda abierta · Q2 2026
              </span>
            </div>

            <h2 className="mt-7 max-w-[760px] font-display text-[clamp(3.2rem,6.3vw,6.2rem)] font-medium leading-[0.9] tracking-[-0.055em] text-blush">
              Hagamos algo
              <br />
              <span className="italic text-lilac">que dure.</span>
            </h2>

            <p className="mt-7 max-w-[470px] text-[14px] leading-[1.75] text-blush/60">
              Cuéntanos qué tienes en mente. Te respondemos en las próximas 48 horas laborables
              con preguntas, criterio y un siguiente paso claro.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="mailto:hola@rycreative.es"
                className="group inline-flex items-center gap-3 rounded-full bg-blush px-5 py-3 text-[13px] font-semibold text-ink transition-all duration-300 hover:bg-lilac hover:shadow-[4px_4px_0_#FCE9F0]"
              >
                <Mail className="h-4 w-4" />
                hola@rycreative.es
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded-full border border-blush/25 px-4 py-3 font-mono text-[8px] uppercase tracking-[0.12em] text-blush/60 transition-colors duration-300 hover:border-blush/60 hover:text-blush"
                aria-label="Copiar dirección de email"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copiado' : 'Copiar'}
              </button>
            </div>
            <span aria-live="polite" className="sr-only">
              {copied ? 'Email copiado al portapapeles' : ''}
            </span>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-blush/15 pt-5">
              <span className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.15em] text-blush/45">
                <MapPin className="h-3.5 w-3.5 text-lilac" />
                España · Trabajo remoto en toda Europa
              </span>
              <span className="hidden h-3.5 w-px bg-blush/20 sm:block" />
              <span className="font-mono text-[8px] uppercase tracking-[0.15em] text-blush/35">
                +34 910 00 00 00
              </span>
              <span className="hidden h-3.5 w-px bg-blush/20 sm:block" />
              <span className="font-mono text-[8px] uppercase tracking-[0.15em] text-blush/35">
                Presupuestos en € · Respuesta en 48 h
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-2 lg:gap-x-12 lg:pt-1">
            <div>
              <h3 className="font-mono text-[8px] uppercase tracking-[0.18em] text-blush/35">
                Navegación
              </h3>
              <ul className="mt-4 space-y-2.5">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="link-underline-light text-[12px] font-medium text-blush/70 transition-colors hover:text-blush"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[8px] uppercase tracking-[0.18em] text-blush/35">
                Servicios
              </h3>
              <ul className="mt-4 space-y-2.5">
                {serviceLinks.map((service) => (
                  <li key={service} className="text-[12px] leading-[1.5] text-blush/60">
                    {service}
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1 lg:col-span-2">
              <h3 className="font-mono text-[8px] uppercase tracking-[0.18em] text-blush/35">
                Empieza por aquí
              </h3>
              <a
                href="mailto:hola@rycreative.es?subject=Quiero%20empezar%20un%20proyecto"
                className="group mt-4 flex items-center justify-between gap-4 border-b border-blush/20 pb-3 text-[13px] font-semibold text-blush transition-colors hover:text-lilac"
              >
                Cuéntanos tu proyecto
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-blush/25 transition-colors duration-300 group-hover:border-lilac group-hover:bg-lilac group-hover:text-ink">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </a>
              <p className="mt-3 max-w-[240px] text-[11px] leading-[1.7] text-blush/35">
                No hace falta un brief. Con una idea y algo de contexto, es suficiente para empezar.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-blush/15 pt-6 sm:flex-row sm:items-center sm:justify-between lg:mt-20">
          <Logo light />
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[7px] uppercase tracking-[0.14em] text-blush/35">
            <span>© 2026 Ry Creative</span>
            <span className="hidden h-3 w-px bg-blush/15 sm:block" />
            <span>Imágenes: Unsplash</span>
          </div>
          <a
            href="#inicio"
            className="group flex w-fit items-center gap-2 font-mono text-[8px] uppercase tracking-[0.15em] text-blush/50 transition-colors hover:text-blush"
          >
            Volver arriba
            <span className="grid h-8 w-8 place-items-center rounded-full border border-blush/20 transition-colors duration-300 group-hover:border-blush/60">
              <ArrowUp className="h-3.5 w-3.5" />
            </span>
          </a>
        </div>
      </div>

      <div aria-hidden="true" className="relative overflow-hidden border-t border-blush/10">
        <div className="pointer-events-none flex select-none justify-center overflow-hidden pt-8">
          <span className="font-display text-[clamp(8rem,25vw,22rem)] font-semibold italic leading-[0.6] tracking-[-0.09em] text-blush/[0.055]">
            ry creative<span className="text-lilac/20">.</span>
          </span>
        </div>
      </div>
    </footer>
  )
}
