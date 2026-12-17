import { StudioSeal } from './Brand'
import Reveal from './Reveal'
import { Quote, Star } from './Icons'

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
    <section className="postal-stripes grain relative overflow-hidden border-y border-ink py-20 sm:py-24 lg:py-28">
      <div className="shell relative z-10">
        <Reveal>
          <div className="mx-auto flex max-w-[880px] flex-col items-center text-center">
            <div className="inline-flex items-center gap-3 rounded-full border border-ink/20 bg-blush/85 px-3.5 py-1.5 backdrop-blur-sm">
              <span className="eyebrow text-ink/80">03</span>
              <span className="h-px w-6 bg-ink/25" />
              <span className="eyebrow text-ink/55">Testimonio</span>
            </div>
            <h2 className="mt-6 max-w-[780px] font-display text-[clamp(2.45rem,4.8vw,4.2rem)] font-medium leading-[1] tracking-[-0.04em] text-ink">
              Lo que pasa cuando todo habla <span className="italic">el mismo idioma.</span>
            </h2>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mx-auto mt-12 max-w-[940px] -rotate-[0.65deg] sm:mt-14">
            <div
              className="stamp-card relative bg-blush"
              style={{
                WebkitMaskImage: stampMask,
                maskImage: stampMask,
                filter: 'drop-shadow(12px 15px 0 rgba(31,37,71,0.14))',
              }}
            >
              <div className="relative m-3 border border-dashed border-ink/30 p-5 sm:m-5 sm:p-9 lg:m-6 lg:p-11">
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

                <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 pb-4">
                  <div className="flex items-center gap-2 font-mono text-[7px] uppercase tracking-[0.18em] text-ink/50 sm:text-[8px]">
                    <Star className="h-3 w-3 text-lilac" />
                    Testimonio / Nº 001
                  </div>
                  <span className="font-mono text-[7px] uppercase tracking-[0.18em] text-ink/40 sm:text-[8px]">
                    Para: tu próximo proyecto
                  </span>
                </div>

                <Quote className="mt-7 h-8 w-8 text-lilac sm:mt-8 sm:h-9 sm:w-9" />

                <blockquote className="mt-4 max-w-[760px] font-display text-[clamp(1.55rem,3.3vw,2.55rem)] font-medium leading-[1.22] tracking-[-0.025em] text-ink">
                  “RY CREATIVE no diseñó solo nuestra plataforma: ordenó la forma en que pensamos el
                  producto. Hoy tenemos un sistema que escala y una marca que,{' '}
                  <span className="italic">por fin, se siente nuestra.</span>”
                </blockquote>

                <div className="mt-9 flex flex-col items-start justify-between gap-7 border-t border-ink/15 pt-6 sm:mt-11 sm:flex-row sm:items-end">
                  <div className="flex items-center gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-ink/30 bg-sky font-display text-[17px] italic text-ink">
                      CM
                    </span>
                    <div>
                      <p className="font-display text-[22px] italic leading-none text-ink">
                        Carla Méndez
                      </p>
                      <p className="mt-2 font-mono text-[7px] uppercase leading-[1.6] tracking-[0.15em] text-ink/45 sm:text-[7.5px]">
                        Co-fundadora &amp; COO · Aluna
                        <br />
                        Plataforma + identidad visual
                      </p>
                    </div>
                  </div>

                  <div className="flex items-end gap-4 self-end">
                    <div className="hidden text-right sm:block">
                      <span className="block font-mono text-[7px] uppercase tracking-[0.16em] text-ink/35">
                        Recibido
                      </span>
                      <span className="mt-1 block font-mono text-[7.5px] uppercase tracking-[0.14em] text-ink/55">
                        Madrid · 15/03/2026
                      </span>
                    </div>
                    <StudioSeal className="h-[88px] w-[88px] sm:h-[96px] sm:w-[96px]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <p className="mx-auto mt-10 max-w-[520px] text-center font-mono text-[7.5px] uppercase leading-[1.7] tracking-[0.16em] text-ink/45 sm:text-[8px]">
            Una misma conversación: producto, interfaz y marca
          </p>
        </Reveal>
      </div>
    </section>
  )
}
