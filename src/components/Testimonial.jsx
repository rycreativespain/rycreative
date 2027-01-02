import Reveal from './Reveal'
import { Quote } from './Icons'
import { testimonials } from '../data'

function createStampMask(width = 1200, height = 760, step = 30, radius = 7) {
  const holes = []
  for (let x = step / 2; x < width; x += step) {
    holes.push(`<circle cx="${x}" cy="0" r="${radius}"/>`)
    holes.push(`<circle cx="${x}" cy="${height}" r="${radius}"/>`)
  }
  for (let y = step / 2; y < height; y += step) {
    holes.push(`<circle cx="0" cy="${y}" r="${radius}"/>`)
    holes.push(`<circle cx="${width}" cy="${y}" r="${radius}"/>`)
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none"><defs><mask id="stamp"><rect width="${width}" height="${height}" fill="white"/><g fill="black">${holes.join('')}</g></mask></defs><rect width="${width}" height="${height}" fill="white" mask="url(#stamp)"/></svg>`

  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}

const stampMask = createStampMask()

export default function Testimonial() {
  return (
    <section id="testimonio" className="postal-stripes grain relative overflow-hidden border-y border-ink py-14 sm:py-16 lg:py-20">
      <div className="shell relative z-10">
        <Reveal>
          <h2 className="mx-auto max-w-[780px] text-center font-display text-[clamp(2.45rem,4.8vw,4.2rem)] font-medium leading-[1] tracking-[-0.04em] text-ink">
            Lo que pasa cuando todo habla <span className="italic">el mismo idioma.</span>
          </h2>
        </Reveal>

        {testimonials.map((testimonial, index) => (
          <Reveal key={testimonial.id} delay={120 + index * 100}>
            <div className="mx-auto mt-8 max-w-[940px] -rotate-[0.65deg] sm:mt-10">
            <div
              className="stamp-card relative bg-blush"
              style={{
                WebkitMaskImage: stampMask,
                maskImage: stampMask,
                filter: 'drop-shadow(12px 15px 0 rgba(31,37,71,0.14))',
              }}
            >
              <div className="relative m-2 border border-dashed border-ink/30 p-4 sm:m-4 sm:p-7 lg:p-9">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 170 70"
                  className="pointer-events-none absolute right-5 top-8 hidden w-36 text-ink/15 sm:block lg:right-10 lg:top-10"
                  fill="none"
                >
                  <path
                    d="M8 20c20-9 37 9 57 0s38 9 58 0 31 8 39 4M8 36c20-9 37 9 57 0s38 9 58 0 31 8 39 4M8 52c20-9 37 9 57 0s38 9 58 0 31 8 39 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>

                <Quote className="mt-4 h-8 w-8 text-lilac sm:mt-6 sm:h-9 sm:w-9" />

                <blockquote className="mt-3 max-w-[760px] font-display text-[clamp(1.55rem,3.3vw,2.55rem)] font-medium leading-[1.22] tracking-[-0.025em] text-ink">
                  {testimonial.quote}
                </blockquote>

                <div className="mt-7 flex flex-col items-start justify-between gap-5 border-t border-ink/15 pt-5 sm:mt-8 sm:flex-row sm:items-end">
                  <div className="flex items-center gap-4">
                    {testimonial.image ? (
                      <img
                        src={testimonial.image}
                        alt={testimonial.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="h-12 w-12 shrink-0 rounded-full border border-ink/30 object-cover"
                      />
                    ) : (
                      <span
                        role="img"
                        aria-label={`Iniciales de ${testimonial.name}`}
                        className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-ink/30 bg-sky font-display text-[17px] italic text-ink"
                      >
                        {testimonial.initials}
                      </span>
                    )}
                    <div>
                      <p className="font-display text-[22px] italic leading-none text-ink">
                        {testimonial.name}
                      </p>
                      <p className="mt-2 font-mono text-[7px] uppercase leading-[1.6] tracking-[0.15em] text-ink/45 sm:text-[7.5px]">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>

                </div>
              </div>
            </div>
            </div>
          </Reveal>
        ))}

        <Reveal delay={160}>
          <p className="mx-auto mt-7 max-w-[520px] text-center font-mono text-[7.5px] uppercase leading-[1.7] tracking-[0.16em] text-ink/45 sm:text-[8px]">
            Una misma conversación: producto, interfaz y marca
          </p>
        </Reveal>
      </div>
    </section>
  )
}
