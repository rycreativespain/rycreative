import { EditorialImage } from './EditorialImage'
import Reveal from './Reveal'
import { ArrowUpRight, Code, PenNib, Star } from './Icons'
import { services } from '../data'

const icons = {
  code: Code,
  pen: PenNib,
}

function ServiceFolder({ service, index }) {
  return (
    <Reveal delay={index * 80}>
      <article id={`servicio-${service.id}`} className="folder-shell group relative flow-root">
        <div className="folder-photo absolute right-2 top-0 z-0 h-[230px] w-[70%] rotate-[4deg] overflow-hidden rounded-[15px] border border-ink/40 bg-blue shadow-[8px_10px_0_rgba(31,37,71,0.08)] sm:right-4 sm:h-[250px]">
          <EditorialImage
            src={service.image}
            alt={service.imageAlt}
            variant={service.fallback}
            className="h-full w-full"
            overlay={false}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
          <span className="absolute left-3 top-3 rounded-full border border-ink/20 bg-blush/90 px-2.5 py-1 font-mono text-[6px] uppercase tracking-[0.15em] text-ink/65 backdrop-blur-sm">
            {service.label}
          </span>
          <span className="absolute bottom-3 right-3 font-mono text-[6px] uppercase tracking-[0.14em] text-blush/85">
            Ry Creative / archivo
          </span>
        </div>

        <div
          className="folder-tab absolute left-4 top-[46px] z-20 flex h-[50px] w-[190px] items-center gap-2 rounded-t-[18px] border border-b-0 border-ink px-4 sm:left-6 sm:w-[220px]"
          style={{ backgroundColor: service.tabColor }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-ink/80" />
          <span className="font-mono text-[8px] font-medium uppercase tracking-[0.16em] text-ink/75">
            {service.code}
          </span>
          <span className="ml-auto font-mono text-[7px] tracking-[0.12em] text-ink/45">
            / {service.number}
          </span>
        </div>

        <div
          className="folder-body relative z-10 mt-[92px] flex min-h-[320px] flex-col rounded-[26px] rounded-tl-[5px] border-[1.5px] border-ink p-5 sm:p-6 lg:p-7"
          style={{ backgroundColor: service.color }}
        >
          <div className="flex items-start justify-between">
            <span className="font-mono text-[8px] uppercase tracking-[0.17em] text-ink/50">
              {service.number} / Servicio
            </span>
            <span className="grid h-11 w-11 place-items-center rounded-full border border-ink/25 bg-blush/55 text-ink transition-colors duration-500 group-hover:border-ink group-hover:bg-blush">
              {service.icons.map((icon) => {
                const Icon = icons[icon]
                return <Icon key={icon} className="h-5 w-5" />
              })}
            </span>
          </div>

          <div className="mt-8 sm:mt-9">
            <h3 className="max-w-[340px] font-display text-[30px] font-medium leading-[1.03] tracking-[-0.035em] text-ink sm:text-[33px]">
              {service.title}
            </h3>
            <p className="mt-4 max-w-[390px] text-[13px] leading-[1.7] text-ink/65 sm:text-[13.5px]">
              {service.description}
            </p>
          </div>

          <div className="mt-auto flex items-end justify-between gap-4 border-t border-ink/20 pt-5">
            <span className="max-w-[220px] font-mono text-[7px] uppercase leading-[1.6] tracking-[0.14em] text-ink/45 sm:text-[7.5px]">
              {service.tags}
            </span>
            <a
              href="#contacto"
              aria-label={`Consultar por ${service.title}`}
              className="folder-arrow grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/60 bg-blush/45 text-ink transition-all duration-500 hover:border-ink"
            >
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export default function Services() {
  return (
    <section id="servicios" className="relative overflow-hidden bg-blush pb-6 pt-14 sm:pb-6 sm:pt-16 lg:pb-6 lg:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-24 h-64 w-64 rounded-full border border-ink/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-24 left-0 h-40 w-40 paper-grid opacity-35"
      />

      <div className="shell relative z-10">
        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr] lg:items-end lg:gap-12">
          <Reveal delay={80}>
            <h2 className="max-w-[760px] font-display text-[clamp(2.7rem,5vw,4.6rem)] font-medium leading-[0.96] tracking-[-0.045em] text-ink">
              Lo que hacemos,
              <br />
              <span className="italic">bien hecho.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <div className="lg:pb-1">
              <p className="max-w-[400px] text-[13.5px] leading-[1.75] text-ink/60">
                Unimos desarrollo de software e identidad de marca en un mismo proceso: pensamos el
                producto, definimos su lenguaje visual y construimos ambos para que crezcan juntos.
              </p>
              <span className="mt-4 flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.16em] text-ink/40">
                <Star className="h-3 w-3 text-lilac" />
                Del primer trazo al último deploy
              </span>
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-x-6 gap-y-8 md:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-10">
          {services.map((service, index) => (
            <ServiceFolder key={service.id} service={service} index={index} />
          ))}
        </div>

        <Reveal>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-ink/20 pt-4 sm:flex-row sm:items-center">
            <p className="font-mono text-[8px] uppercase tracking-[0.15em] text-ink/45">
              Cada proyecto empieza con una conversación.
            </p>
            <a
              href="#contacto"
              className="group flex items-center gap-2 text-[12px] font-semibold text-ink transition-colors hover:text-ink/65"
            >
              Cuéntanos qué necesitas
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
