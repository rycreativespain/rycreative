import About from './components/About'
import Diagnostic from './components/Diagnostic'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Navbar from './components/Navbar'
import Process from './components/Process'
import Projects from './components/Projects'
import Services from './components/Services'
import Testimonial from './components/Testimonial'

export default function App() {
  return (
    <div className="min-h-screen bg-blush text-ink">
      <a
        href="#contenido"
        className="sr-only fixed left-4 top-4 z-[100] rounded-full bg-ink px-5 py-3 text-sm font-semibold text-blush focus:not-sr-only"
      >
        Saltar al contenido
      </a>

      <Navbar />

      <main id="contenido">
        <Hero />
        <Marquee />
        <Services />
        <Diagnostic />
        <Projects />
        <Testimonial />
        <Process />
        <About />
      </main>

      <Footer />
    </div>
  )
}
