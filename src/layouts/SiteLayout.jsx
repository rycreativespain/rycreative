import Footer from '../components/Footer'
import Navbar from '../components/Navbar'

export default function SiteLayout({ children, route }) {
  return (
    <div className="min-h-screen bg-blush text-ink">
      <a
        href="#contenido"
        className="sr-only fixed left-4 top-4 z-[100] rounded-full bg-ink px-5 py-3 text-sm font-semibold text-blush focus:not-sr-only"
      >
        Saltar al contenido
      </a>
      <Navbar currentPath={route.path} />
      <main id="contenido">{children}</main>
      <Footer />
    </div>
  )
}
