import Reveal from './Reveal'
import { ArrowUpRight, Star } from './Icons'
import { processSteps } from '../data'

export default function Process() {
  return (
    <section id="proceso" className="relative overflow-hidden border-y border-ink bg-sky py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(31,37,71,0.22)_0.7px,transparent_0.7px)] [background-size:20px_20px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-20 h-72 w-72 rounded-full border border-ink/10"
      />
      <Star
        aria-hidden="true"
        className="pointer-events-none absolute right-[7%] top-20 hidden h-9 w-9 text-lilac lg:block"
      />

      <div className="shell relative z-10">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/20 pt-4">
            <div className="flex items-center gap-3">
              <span className="eyebrow text-ink/80">05</span>
              <span className="h-px w-9 bg-ink/25" />
              <span className="eyebrow text-ink/55">Proceso</span>
            </div>
            <span className="font-mono text-[8px] uppercase tracking-[0.15em] text-ink/40">
              De la idea al deploy
            </span>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-16">
          <Reveal delay={80}>
            <h2 className="max-w-[760px] font-display text-[clamp(2.7rem,5vw,4.6rem)] font-medium leading-[0.98] tracking-[-0.045em] text-ink">
              Un proceso claro,
              <br />
              <span className="italic">sin cajas negras.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <div className="lg:pb-1">
              <p className="max-w-[390px] text-[13.5px] leading-[1.75] text-ink/60">
                Trabajamos en ciclos cortos, con entregables visibles y una sola conversación de
                principio a fin. Sabes qué está pasando y por qué.
              </p>
              <span className="mt-5 flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.16em] text-ink/40">
                <Star className="h-3 w-3 text-lilac" />
                Un equipo · Cero intermediarios
              </span>
            </div>
          </Reveal>
        </div>

        <div className="relative mt-14 lg:mt-16">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[13px] top-2 w-px bg-ink/20 lg:left-0 lg:top-[13px] lg:h-px lg:w-full"
          />
          <div className="grid gap-0 lg:grid-cols-5">
            {processSteps.map((step, index) => (
              <Reveal key={step.number} delay={index * 80}>
                <div className="group relative pb-9 pl-11 last:pb-0 lg:pb-0 lg:pl-0 lg:pr-6 lg:pt-11">
                  <span className="absolute left-0 top-0 z-10 grid h-[27px] w-[27px] place-items-center rounded-full border border-ink bg-blush font-mono text-[7px] font-medium tracking-[0.08em] text-ink transition-colors duration-300 group-hover:bg-lilac lg:top-0">
                    {step.number}
                  </span>
                  <div className="border-t border-ink/20 pt-4 lg:border-t-0 lg:pt-0">
                    <span className="font-mono text-[7px] uppercase tracking-[0.17em] text-ink/40">
                      Paso {step.number}
                    </span>
                    <h3 className="mt-2 font-display text-[27px] font-medium leading-none tracking-[-0.025em] text-ink sm:text-[30px]">
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-[210px] text-[12.5px] leading-[1.65] text-ink/60">
                      {step.text}
                    </p>
                    <div className="mt-5 h-[2px] w-full max-w-[190px] overflow-hidden bg-ink/10">
                      <div className="h-full w-0 bg-lilac transition-all duration-700 ease-out group-hover:w-full" />
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={120}>
          <div className="mt-14 flex flex-col items-start justify-between gap-5 border-t border-ink/20 pt-5 sm:flex-row sm:items-center lg:mt-16">
            <p className="max-w-[540px] font-display text-[22px] italic leading-[1.3] text-ink/70">
              Sin handoffs eternos. Sin sorpresas. Solo trabajo bien hecho.
            </p>
            <a
              href="#contacto"
              className="group flex items-center gap-2 text-[12px] font-semibold text-ink transition-colors hover:text-ink/65"
            >
              Empezar un proyecto
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
