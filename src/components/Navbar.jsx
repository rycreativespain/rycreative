import { useEffect, useRef, useState } from 'react'
import { Logo } from './Brand'
import { Check, ChevronDown, Close, Globe, Menu } from './Icons'
import { navItems } from '../data'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const [active, setActive] = useState('#inicio')
  const [scrolled, setScrolled] = useState(false)
  const langRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (langRef.current && !langRef.current.contains(event.target)) {
        setLangOpen(false)
      }
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLangOpen(false)
        setMenuOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 border-b border-ink/15 bg-sky/95 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_10px_28px_rgba(31,37,71,0.08)]' : ''
      }`}
    >
      <div className="shell flex h-[72px] items-center justify-between gap-6 lg:h-[82px]">
        <Logo />

        <nav aria-label="Navegación principal" className="hidden items-center gap-7 lg:flex xl:gap-9">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link"
              data-active={active === item.href}
              onClick={() => setActive(item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <span className="hidden items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/55 xl:flex">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-lilac" />
            Agenda abierta
          </span>
          <span className="hidden h-5 w-px bg-ink/20 xl:block" />

          <div ref={langRef} className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((open) => !open)}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              aria-label="Seleccionar idioma"
              className="flex items-center gap-1.5 rounded-full border border-ink/25 px-3 py-2 text-[11px] font-semibold text-ink transition-colors duration-300 hover:border-ink hover:bg-blush/60"
            >
              <Globe />
              <span>ES</span>
              <ChevronDown
                className={`transition-transform duration-300 ${langOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {langOpen && (
              <div
                role="listbox"
                aria-label="Idiomas disponibles"
                className="absolute right-0 top-[calc(100%+10px)] z-50 w-48 overflow-hidden rounded-2xl border border-ink bg-blush p-1.5 shadow-[7px_7px_0_rgba(31,37,71,0.16)]"
              >
                <button
                  type="button"
                  role="option"
                  aria-selected="true"
                  className="flex w-full items-center justify-between rounded-xl bg-sky/70 px-3 py-2.5 text-left text-[11px] font-semibold text-ink"
                  onClick={() => setLangOpen(false)}
                >
                  <span className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5" />
                    Español
                  </span>
                  <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/45">ES</span>
                </button>
                <div
                  aria-disabled="true"
                  className="mt-1 flex w-full cursor-not-allowed items-center justify-between rounded-xl px-3 py-2.5 text-left text-[11px] font-medium text-ink/40"
                >
                  <span className="flex items-center gap-2">
                    <span className="h-3.5 w-3.5" />
                    English
                  </span>
                  <span className="font-mono text-[7px] uppercase tracking-[0.12em]">Pronto</span>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/25 text-ink transition-colors duration-300 hover:border-ink hover:bg-blush/60 lg:hidden"
          >
            {menuOpen ? <Close /> : <Menu />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`grid transition-[grid-template-rows] duration-300 ease-out lg:hidden ${
          menuOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <nav
            aria-label="Navegación móvil"
            className="shell flex flex-col gap-1 border-t border-ink/15 py-4"
          >
            {navItems.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => {
                  setActive(item.href)
                  setMenuOpen(false)
                }}
                className={`flex items-center justify-between border-b border-ink/10 py-3 text-[15px] font-semibold transition-colors last:border-0 ${
                  active === item.href ? 'text-ink' : 'text-ink/60'
                }`}
              >
                <span>{item.label}</span>
                <span className="font-mono text-[9px] tracking-[0.14em] text-ink/35">
                  0{index + 1}
                </span>
              </a>
            ))}
            <a
              href="#contacto"
              onClick={() => setMenuOpen(false)}
              className="btn btn-dark mt-3 w-full"
            >
              Hablemos de tu proyecto
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}
