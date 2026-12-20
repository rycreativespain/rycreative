import { Logo } from './Brand'
import { ArrowUp, ArrowUpRight, Mail, Star } from './Icons'
import { navItems, studioConfig } from '../data'

const serviceLinks = [
  { label: 'Diseño web', href: '/servicios/diseno-web/' },
  { label: 'Branding e identidad visual', href: '/servicios/branding/' },
  { label: 'Web y marca', href: '/servicios/web-y-marca/' },
  { label: 'Software a medida', href: '/servicios/software-a-medida/' },
]

const legalLinks = [
  { label: 'Aviso legal', href: '/aviso-legal/' },
  { label: 'Política de privacidad', href: '/politica-privacidad/' },
  { label: 'Política de cookies', href: '/politica-cookies/' },
]

export default function Footer() {
  return (
    <footer className="on-dark relative overflow-hidden bg-ink text-blush">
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

      <div className="shell relative z-10 pb-10 pt-16 sm:pt-20 lg:pb-12 lg:pt-24">
        <div className="grid gap-12 border-b border-blush/25 pb-12 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
          <div>
            <span className="flex w-fit items-center gap-2 rounded-full border border-blush/25 px-3 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-blush/75">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-lilac" />
              Agenda abierta · {studioConfig.availability}
            </span>
            <h2 className="mt-7 max-w-[680px] font-display text-[clamp(2.8rem,5.5vw,5.4rem)] font-medium leading-[0.95] tracking-[-0.055em] text-blush">
              ¿Hablamos de tu proyecto?
            </h2>
            <p className="mt-5 max-w-[470px] text-[14px] leading-[1.75] text-blush/70">
              Cuéntanos qué necesita tu negocio y te responderemos por email.
            </p>
          </div>
          <a
            href="/contacto/"
            className="btn btn-light group w-fit"
          >
            Ir a contacto
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="grid gap-10 border-b border-blush/25 py-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div>
            <h3 className="font-mono text-[9px] uppercase tracking-[0.16em] text-blush/70">
              Navegación
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="link-underline-light text-[12px] font-medium text-blush/80 transition-colors hover:text-blush"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/diagnostico/"
                  className="link-underline-light text-[12px] font-medium text-blush/80 transition-colors hover:text-blush"
                >
                  Pide tu diagnóstico
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[9px] uppercase tracking-[0.16em] text-blush/70">
              Servicios
            </h3>
            <ul className="mt-4 space-y-2.5">
              {serviceLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="link-underline-light text-[12px] font-medium text-blush/80 transition-colors hover:text-blush"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[9px] uppercase tracking-[0.16em] text-blush/70">
              Contacto
            </h3>
            <a
              href="mailto:hola@rycreative.es"
              className="mt-4 inline-flex items-center gap-2 text-[12px] font-medium text-blush/80 transition-colors hover:text-blush"
            >
              <Mail className="h-3.5 w-3.5" />
              hola@rycreative.es
            </a>
            <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.12em] text-blush/60">
              España
            </p>
            <p className="mt-2 text-[11px] leading-relaxed text-blush/60">
              [TODO: razón social]
              <br />
              [TODO: NIF/CIF]
              <br />
              [TODO: dirección]
            </p>
          </div>

          <div>
            <h3 className="font-mono text-[9px] uppercase tracking-[0.16em] text-blush/70">
              Información legal
            </h3>
            <ul className="mt-4 space-y-2.5">
              {legalLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="link-underline-light text-[12px] font-medium text-blush/80 transition-colors hover:text-blush"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-6 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <Logo light />
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[8px] uppercase tracking-[0.12em] text-blush/70">
            <span>© RY Creative</span>
            <span className="hidden h-3 w-px bg-blush/30 sm:block" />
            <span>Imágenes: Unsplash</span>
          </div>
          <a
            href="#contenido"
            className="group flex w-fit items-center gap-2 font-mono text-[9px] uppercase tracking-[0.13em] text-blush/75 transition-colors hover:text-blush"
          >
            Volver arriba
            <span className="grid h-8 w-8 place-items-center rounded-full border border-blush/35 transition-colors duration-300 group-hover:border-blush">
              <ArrowUp className="h-3.5 w-3.5" />
            </span>
          </a>
        </div>
      </div>

      <div aria-hidden="true" className="relative overflow-hidden border-t border-blush/15">
        <div className="pointer-events-none flex select-none justify-center overflow-hidden pt-8">
          <span className="font-display text-[clamp(8rem,25vw,22rem)] font-semibold italic leading-[0.6] tracking-[-0.09em] text-blush/[0.055]">
            ry creative<span className="text-lilac/20">.</span>
          </span>
        </div>
      </div>
    </footer>
  )
}
