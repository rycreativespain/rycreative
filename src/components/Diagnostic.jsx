import Reveal from './Reveal'
import { ArrowUpRight, Compass, Cube, Cursor, Layers, Star } from './Icons'
import { painPoints } from '../data'

const icons = {
  cube: Cube,
  cursor: Cursor,
  compass: Compass,
  layers: Layers,
}

export default function Diagnostic() {
  return (
    <section className="on-dark relative overflow-hidden bg-ink py-20 text-blush sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14] [background-image:linear-gradient(to_right,#FCE9F0_1px,transparent_1px),linear-gradient(to_bottom,#FCE9F0_1px,transparent_1px)] [background-size:72px_72px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-lilac/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 bottom-16 h-56 w-56 rounded-full border border-blush/10"
      />
      <Star
        aria-hidden="true"
        className="pointer-events-none absolute right-[7%] top-20 hidden h-12 w-12 text-lilac/70 lg:block"
      />

      <div className="shell relative z-10">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-blush/20 pt-4">
            <div className="flex items-center gap-3">
              <span className="eyebrow text-blush/80">02</span>
              <span className="h-px w-9 bg-blush/25" />
              <span className="eyebrow text-blush/55">Diagnóstico</span>
            </div>
            <span className="font-mono text-[8px] uppercase tracking-[0.15em] text-blush/35">
              ¿Te reconoces?
            </span>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-16">
          <Reveal delay={80}>
            <h2 className="max-w-[780px] font-display text-[clamp(2.7rem,5.2vw,4.8rem)] font-medium leading-[0.98] tracking-[-0.045em] text-blush">
              Dinos si este es el <span className="italic text-lilac">punto</span>
              <br className="hidden sm:block" /> en el que está tu proyecto...
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <div className="lg:pb-1">
              <p className="max-w-[390px] text-[13.5px] leading-[1.75] text-blush/60">
                No hace falta tenerlo todo resuelto. Solo reconocer el síntoma. Si te identificas con
                una o más de estas escenas, hay un punto de partida.
              </p>
              <div className="mt-5 flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.16em] text-blush/35">
                <span className="h-1 w-1 rounded-full bg-lilac" />
                Software / Producto / Identidad
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:gap-5 xl:grid-cols-4 xl:gap-4">
          {painPoints.map((point, index) => {
            const Icon = icons[point.icon]
            return (
              <Reveal key={point.id} delay={index * 90} className={point.offset}>
                <article
                  className="diag-card group relative flex min-h-[285px] flex-col rounded-[18px] border-[1.5px] border-ink p-5 shadow-[8px_10px_0_rgba(0,0,0,0.16)] sm:min-h-[300px] sm:p-6 xl:min-h-[320px]"
                  style={{ '--rotate': point.rotate, backgroundColor: point.color }}
                >
                  <div
                    aria-hidden="true"
                    className="absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-2 border border-ink/10 bg-blush/60 backdrop-blur-sm"
                  />
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-mono text-[7px] uppercase tracking-[0.18em] text-ink/50">
                      {point.tag} / {point.number}
                    </span>
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-ink/25 bg-blush/40 text-ink transition-transform duration-500 group-hover:rotate-[-6deg]">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>
                  <div className="mt-8">
                    <h3 className="font-display text-[25px] font-medium leading-[1.05] tracking-[-0.025em] text-ink sm:text-[27px]">
                      {point.title}
                    </h3>
                    <p className="mt-3.5 text-[13px] leading-[1.7] text-ink/65">{point.text}</p>
                  </div>
                  <div className="mt-auto flex items-center justify-between border-t border-ink/15 pt-4">
                    <span className="font-mono text-[7px] uppercase tracking-[0.14em] text-ink/35">
                      Punto de partida
                    </span>
                    <span className="font-mono text-[8px] text-ink/45">0{index + 1}</span>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={120}>
          <div className="mt-14 flex flex-col items-center text-center">
            <a href="#contacto" className="btn btn-light group px-6 sm:px-7">
              Reservar diagnóstico
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <p className="mt-3.5 font-mono text-[7.5px] uppercase tracking-[0.16em] text-blush/35 sm:text-[8px]">
              30 minutos · Sin compromiso
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
