import { EditorialImage } from './EditorialImage'
import Reveal from './Reveal'
import { ArrowUpRight, Star } from './Icons'
import { projects } from '../data'

function ProjectCard({ project, index }) {
  return (
    <Reveal delay={index * 100}>
      <article className="project-card group">
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-2 translate-y-2 rounded-[20px] border border-ink/50 transition-transform duration-500 ease-out group-hover:translate-x-2.5 group-hover:translate-y-2.5"
            style={{ backgroundColor: project.color }}
          />
          <div className="relative overflow-hidden rounded-[20px] border border-ink bg-blush">
            <EditorialImage
              src={project.image}
              alt={project.imageAlt}
              variant={project.fallback}
              className="project-media aspect-[4/3] w-full"
            />
            <div className="absolute left-3 top-3 flex items-center gap-2">
              <span className="rounded-full border border-ink/20 bg-blush/90 px-2.5 py-1 font-mono text-[6.5px] uppercase tracking-[0.16em] text-ink/60 backdrop-blur-sm">
                Caso / {project.number}
              </span>
            </div>
            <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3">
              <span className="rounded-full border border-blush/25 bg-ink/55 px-2.5 py-1 font-mono text-[6.5px] uppercase tracking-[0.15em] text-blush/85 backdrop-blur-sm">
                {project.year}
              </span>
              <a
                href="#contacto"
                aria-label={`Hablemos sobre un proyecto como ${project.name}`}
                className="project-arrow grid h-10 w-10 place-items-center rounded-full border border-ink/20 bg-blush text-ink"
              >
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between gap-4 border-b border-ink/20 pb-3">
            <span className="font-mono text-[7.5px] uppercase tracking-[0.16em] text-ink/40">
              Nº {project.number} / {project.year}
            </span>
            <div className="flex flex-wrap justify-end gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-ink/20 px-2 py-0.5 font-mono text-[6.5px] uppercase tracking-[0.1em] text-ink/50"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-4 flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-[32px] font-medium leading-none tracking-[-0.03em] text-ink">
                {project.name}
              </h3>
              <p className="mt-2 text-[12.5px] font-medium text-ink/60">{project.category}</p>
            </div>
            <span className="mt-1 hidden h-2 w-2 shrink-0 rounded-full sm:block" style={{ backgroundColor: project.color }} />
          </div>
          <p className="mt-3 max-w-[340px] font-display text-[17px] italic leading-[1.4] text-ink/55">
            {project.note}
          </p>
        </div>
      </article>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="portafolio" className="relative overflow-hidden bg-blush py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-8 -translate-x-1/2 font-display text-[20vw] font-semibold leading-none tracking-[-0.08em] text-ink/[0.035]"
      >
        04
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-16 h-64 w-64 rounded-full border border-ink/10"
      />

      <div className="shell relative z-10">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/20 pt-4">
            <div className="flex items-center gap-3">
              <span className="eyebrow text-ink/80">04</span>
              <span className="h-px w-9 bg-ink/25" />
              <span className="eyebrow text-ink/55">Trabajo reciente</span>
            </div>
            <a
              href="mailto:hola@rycreative.es?subject=Quiero%20ver%20el%20portfolio%20completo"
              className="link-underline flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.15em] text-ink/50 transition-colors hover:text-ink"
            >
              Pedir portfolio completo
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-16">
          <Reveal delay={80}>
            <h2 className="max-w-[760px] font-display text-[clamp(2.7rem,5vw,4.6rem)] font-medium leading-[0.98] tracking-[-0.045em] text-ink">
              Diseño y código,
              <br />
              <span className="italic">en la misma mesa.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <div className="lg:pb-1">
              <p className="max-w-[390px] text-[13.5px] leading-[1.75] text-ink/60">
                Casos donde estrategia, interfaz e identidad se pensaron juntos. Menos piezas
                sueltas. Más sistemas que funcionan.
              </p>
              <span className="mt-5 flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.16em] text-ink/40">
                <Star className="h-3 w-3 text-lilac" />
                Selección 2025 — 2026
              </span>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <Reveal>
          <div className="mt-16 flex flex-col items-start justify-between gap-5 border-t border-ink/20 pt-5 sm:flex-row sm:items-center">
            <p className="max-w-[480px] font-display text-[22px] italic leading-[1.3] text-ink/70">
              ¿Tu proyecto podría estar aquí?
            </p>
            <a
              href="#contacto"
              className="group flex items-center gap-3 text-[12px] font-semibold text-ink"
            >
              Hablemos
              <span className="grid h-10 w-10 place-items-center rounded-full border border-ink/60 transition-all duration-300 group-hover:bg-ink group-hover:text-blush">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
