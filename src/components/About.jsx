import Reveal from './Reveal'
import { ArrowUpRight, Star } from './Icons'
import { aboutPeople } from '../data'

const principles = ['Dos miradas, un equipo', 'Trato directo', 'Cuidar el conjunto']

function PersonCard({ person, index }) {
  const hasPhoto = person.image && !person.image.startsWith('[TODO')

  return (
    <Reveal delay={index * 100}>
      <article className="h-full rounded-[22px] border border-ink/70 bg-blush p-5 shadow-[8px_9px_0_rgba(31,37,71,0.12)] sm:p-7">
        <div className="flex items-center gap-4 sm:gap-5">
          {hasPhoto ? (
            <img
              src={person.image}
              alt={person.imageAlt}
              loading="lazy"
              decoding="async"
              className="h-[76px] w-[76px] rounded-full border border-ink/30 object-cover sm:h-[88px] sm:w-[88px]"
            />
          ) : (
            <div
              role="img"
              aria-label={`Placeholder de foto de ${person.name}`}
              className="grid h-[76px] w-[76px] shrink-0 place-items-center rounded-full border border-ink/30 bg-sky font-display text-[25px] italic text-ink sm:h-[88px] sm:w-[88px] sm:text-[29px]"
            >
              {person.initials}
            </div>
          )}
          <div className="min-w-0">
            <h3 className="font-display text-[25px] font-medium leading-[1.05] tracking-[-0.03em] text-ink sm:text-[30px]">
              {person.name}
            </h3>
            <p className="mt-2 font-mono text-[8px] uppercase leading-[1.6] tracking-[0.12em] text-ink/65 sm:text-[9px]">
              {person.role}
            </p>
          </div>
        </div>

        <p className="mt-6 min-h-[3.5rem] text-[13px] leading-[1.7] text-ink/75">
          {person.contribution}
        </p>
        {!hasPhoto && (
          <p className="mt-4 border-t border-ink/15 pt-3 font-mono text-[8px] leading-[1.6] text-ink/65">
            {person.image}
          </p>
        )}

        {person.links.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-3 border-t border-ink/15 pt-4">
            {person.links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline text-[11px] font-semibold text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </article>
    </Reveal>
  )
}

export default function About() {
  return (
    <section
      id="quienes-somos"
      className="relative overflow-hidden border-y border-ink bg-rose py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-20 h-72 w-72 rounded-full border border-ink/10"
      />
      <div className="shell relative z-10">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
          <Reveal delay={80}>
            <h2 className="max-w-[780px] font-display text-[clamp(2.7rem,5vw,4.6rem)] font-medium leading-[0.98] tracking-[-0.045em] text-ink">
              Desarrollo y marca,
              <br />
              <span className="italic">en la misma mesa.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="max-w-[440px] text-[13.5px] leading-[1.8] text-ink/75">
              Fundamos RY Creative para reunir desarrollo de producto e identidad visual en un
              mismo estudio. Desde [TODO: ciudad/país], trabajamos juntos en cada proyecto y hablamos
              contigo directamente, sin intermediarios. Empezamos en [TODO: año de fundación].
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:mt-14">
          {aboutPeople.map((person, index) => (
            <PersonCard key={person.id} person={person} index={index} />
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-12 border-y border-ink/20 py-5 sm:mt-14 sm:py-6">
            <div className="mb-4 flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.15em] text-ink/65">
              <Star className="h-3 w-3 text-ink" />
              Lo que nos guía
            </div>
            <ul className="grid gap-3 sm:grid-cols-3 sm:gap-4">
              {principles.map((principle) => (
                <li
                  key={principle}
                  className="font-display text-[20px] leading-tight text-ink sm:text-[22px]"
                >
                  {principle}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <a
            href="#contacto"
            className="btn btn-dark group mt-8"
          >
            Hablemos de tu proyecto
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
