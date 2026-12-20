const legalLinks = [
  { href: '/aviso-legal/', label: 'Aviso legal' },
  { href: '/politica-privacidad/', label: 'Política de privacidad' },
  { href: '/politica-cookies/', label: 'Política de cookies' },
]

export default function LegalLayout({ children }) {
  return (
    <div className="min-h-screen bg-blush text-ink">
      <header className="legal-header">
        <div className="legal-shell">
          <a href="/" aria-label="RY Creative, volver al inicio">
            ry creative.
          </a>
        </div>
      </header>
      <main className="legal-shell">{children}</main>
      <footer className="legal-footer legal-shell">
        <nav aria-label="Información legal">
          {legalLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </footer>
    </div>
  )
}
