import { ArrowUpRight } from '../components/Icons'
import Hero from '../components/Hero'
import Marquee from '../components/Marquee'
import Projects from '../components/Projects'
import Testimonial from '../components/Testimonial'
import { services } from '../data'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <section className="shell py-20 sm:py-24 lg:py-28" aria-labelledby="home-services-title">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-16">
          <h2
            id="home-services-title"
            className="max-w-[740px] font-display text-[clamp(2.6rem,5vw,4.4rem)] font-medium leading-[0.98] tracking-[-0.045em]"
          >
            Una web y una marca que explican bien tu negocio.
          </h2>
          <p className="max-w-[420px] text-[14px] leading-[1.8] text-ink/70">
            Trabajamos con pequeñas y medianas empresas en España. Nos ocupamos del desarrollo de
            software, la identidad visual o de las dos cosas en el mismo proyecto.
          </p>
        </div>

        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {services.map((service) => (
            <li key={service.id}>
              <a
                href={service.href}
                className="group flex h-full flex-col rounded-[18px] border border-ink/40 bg-sky/50 p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6"
              >
                <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/55">
                  {service.code}
                </span>
                <h3 className="mt-5 font-display text-[23px] leading-tight text-ink">
                  {service.title}
                </h3>
                <span className="mt-auto flex items-center gap-2 pt-6 text-[12px] font-semibold text-ink">
                  Más información
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            </li>
          ))}
        </ul>

        <a
          href="/servicios/"
          className="link-underline mt-6 inline-flex text-[12px] font-semibold text-ink"
        >
          Ver todos los servicios
        </a>
      </section>
      <Projects />
      <Testimonial />
      <section className="shell flex flex-col gap-5 py-16 sm:flex-row sm:items-center sm:justify-between sm:py-20">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/55">
            Un equipo pequeño, trato directo
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3rem)] leading-tight">
            ¿Tienes una web, un producto o una marca entre manos?
          </h2>
        </div>
        <a href="/diagnostico/" className="btn btn-dark group w-fit">
          Pide tu diagnóstico
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </section>
    </>
  )
}
