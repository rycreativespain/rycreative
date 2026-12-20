import { useEffect, useState } from 'react'
import { Logo } from './Brand'
import { Close, Menu } from './Icons'
import { navItems } from '../data'

export default function Navbar({ currentPath = '/' }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 border-b border-ink/15 bg-sky/95 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_10px_28px_rgba(31,37,71,0.08)]' : ''
      }`}
    >
      <div className="shell flex h-[72px] items-center justify-between gap-5 lg:h-[82px]">
        <Logo />

        <nav aria-label="Navegación principal" className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link text-[11px]"
              aria-current={
                currentPath === item.href || (item.href === '/servicios/' && currentPath.startsWith('/servicios/'))
                  ? 'page'
                  : undefined
              }
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href="/diagnostico/" className="btn btn-dark hidden px-4 py-3 text-[11px] sm:inline-flex">
            Pide tu diagnóstico
          </a>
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
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-ink/10 py-3 text-[15px] font-semibold text-ink/75 transition-colors last:border-0 hover:text-ink"
              >
                {item.label}
              </a>
            ))}
            <a
              href="/diagnostico/"
              onClick={() => setMenuOpen(false)}
              className="btn btn-dark mt-3 w-full"
            >
              Pide tu diagnóstico
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}
