import Breadcrumbs from '../components/Breadcrumbs'
import Reveal from '../components/Reveal'
import { ArrowUpRight, Check } from '../components/Icons'

export default function ServiceDetailPage({ route }) {
  const { content } = route

  return (
    <>
      <Breadcrumbs items={route.breadcrumbs} />
      <section className="relative overflow-hidden bg-blush py-14 sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-16 h-72 w-72 rounded-full border border-ink/10"
        />
        <div className="shell relative z-10">
          <Reveal>
            <p className="eyebrow text-ink/60">{content.eyebrow}</p>
            <h1 className="mt-5 max-w-[900px] font-display text-[clamp(2.8rem,6.2vw,5.6rem)] font-medium leading-[0.95] tracking-[-0.05em] text-ink">
              {content.title}
            </h1>
            <p className="mt-7 max-w-[680px] text-[16px] leading-[1.8] text-ink/75 sm:text-[18px]">
              {content.intro}
            </p>
            <a href="/contacto/" className="btn btn-dark group mt-7">
              {content.cta}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>
      </section>

      <section className="shell grid gap-12 py-16 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-24">
        <Reveal>
          <p className="eyebrow text-ink/55">Cómo podemos ayudarte</p>
          <h2 className="mt-4 max-w-[420px] font-display text-[clamp(2rem,4vw,3.3rem)] leading-[1.05] tracking-[-0.035em]">
            Un trabajo pensado para las necesidades de tu empresa.
          </h2>
        </Reveal>
        <div className="space-y-8">
          {content.sections.map((section, index) => (
            <Reveal key={section.title} delay={index * 100}>
              <article className="border-t border-ink/20 pt-5">
                <h3 className="font-display text-[25px] leading-tight">{section.title}</h3>
                <p className="mt-3 max-w-[600px] text-[14px] leading-[1.8] text-ink/70">
                  {section.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-ink/20 bg-sky/60 py-14 sm:py-16">
        <div className="shell">
          <h2 className="font-display text-[clamp(2rem,4vw,3.1rem)] leading-tight">
            El trabajo puede incluir
          </h2>
          <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {content.points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-[14px] leading-[1.6]">
                <Check className="mt-0.5 h-4 w-4 shrink-0" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell flex flex-col gap-5 py-16 sm:flex-row sm:items-center sm:justify-between sm:py-20">
        <h2 className="max-w-[620px] font-display text-[clamp(2rem,4vw,3.2rem)] leading-tight">
          ¿Quieres hablar de este servicio?
        </h2>
        <a href="/contacto/" className="btn btn-dark group w-fit">
          Contactar
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </section>
    </>
  )
}
