import { EditorialImage } from './EditorialImage'
import Reveal from './Reveal'
import { ArrowRight, ArrowUpRight, Star } from './Icons'
import { heroImages } from '../data'

function BrowserMockup() {
  return (
    <div className="overflow-hidden rounded-[18px] border-[1.5px] border-ink bg-blush shadow-[15px_17px_0_rgba(31,37,71,0.1)]">
      <div className="flex h-8 items-center gap-1.5 border-b border-ink bg-sky px-2.5 sm:h-9 sm:px-3">
        <span className="h-1.5 w-1.5 rounded-full bg-ink sm:h-2 sm:w-2" />
        <span className="h-1.5 w-1.5 rounded-full bg-lilac sm:h-2 sm:w-2" />
        <span className="h-1.5 w-1.5 rounded-full bg-blue sm:h-2 sm:w-2" />
        <span className="mx-auto flex items-center gap-1 rounded-full border border-ink/20 bg-blush/80 px-2.5 py-0.5 font-mono text-[5.5px] uppercase tracking-[0.1em] text-ink/55 sm:text-[6px]">
          <span className="h-1 w-1 rounded-full bg-ink/40" />
          www.rycreative.com
        </span>
        <span className="font-mono text-[7px] text-ink/55">↗</span>
      </div>

      <div className="grid grid-cols-[42px_1fr] sm:grid-cols-[58px_1fr]">
        <aside className="flex min-h-[208px] flex-col bg-ink px-1.5 py-2.5 sm:min-h-[238px] sm:px-2.5 sm:py-3">
          <span className="px-1 font-display text-[13px] font-semibold italic leading-none text-blush sm:text-[15px]">
            RY<span className="text-lilac">.</span>
            <span className="mt-0.5 block font-mono text-[4px] font-normal not-italic tracking-[0.08em] text-blush/70 sm:text-[5px]">
              creative
            </span>
          </span>
          <div className="mt-4 space-y-1.5">
            <div className="flex items-center gap-1 rounded-[4px] bg-blush/12 px-1 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-lilac" />
              <span className="h-[2px] flex-1 rounded-full bg-blush/45" />
            </div>
            <div className="flex items-center gap-1 px-1 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-blush/30" />
              <span className="h-[2px] flex-1 rounded-full bg-blush/18" />
            </div>
            <div className="flex items-center gap-1 px-1 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-blush/30" />
              <span className="h-[2px] flex-1 rounded-full bg-blush/18" />
            </div>
            <div className="flex items-center gap-1 px-1 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-blush/30" />
              <span className="h-[2px] flex-1 rounded-full bg-blush/18" />
            </div>
          </div>
          <div className="mt-auto flex items-center gap-1 border-t border-blush/10 px-1 pt-2">
            <span className="h-3.5 w-3.5 rounded-full bg-rose" />
            <span className="h-[2px] w-4 rounded-full bg-blush/30" />
          </div>
        </aside>

        <div className="bg-[#fffaf5] p-2.5 sm:p-3.5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-[15px] font-medium leading-[0.92] text-ink sm:text-[19px]">
              Diseñemos tu
              <br />
              <span className="text-[1.08em]">WEB IDEAL</span>
            </h3>
            <span className="mt-1 flex shrink-0 items-center gap-1 rounded-full border border-ink/20 bg-blush px-1.5 py-0.5 font-mono text-[5px] uppercase tracking-[0.12em] text-ink/60 sm:text-[5.5px]">
              <span className="h-1 w-1 rounded-full bg-lilac" />
              Diseño
            </span>
          </div>

          <div className="mt-2 grid grid-cols-2 gap-1.5 sm:mt-3 sm:gap-2">
            <div className="min-h-[68px] rounded-[8px] border border-ink/15 bg-sky px-2 py-1.5 sm:min-h-[78px] sm:px-2.5 sm:py-2">
              <span className="block font-mono text-[5px] uppercase tracking-[0.12em] text-ink/55 sm:text-[5.5px]">
                Para tu negocio
              </span>
              <ul className="mt-1 font-display text-[9px] leading-[1.2] text-ink sm:text-[11px]">
                <li>- software de ventas</li>
                <li>- web</li>
                <li>- presencia digital</li>
              </ul>
            </div>
            <div className="min-h-[68px] rounded-[8px] border border-ink/15 bg-rose px-2 py-1.5 sm:min-h-[78px] sm:px-2.5 sm:py-2">
              <span className="block font-mono text-[5px] uppercase tracking-[0.12em] text-ink/55 sm:text-[5.5px]">
                Para ti
              </span>
              <ul className="mt-1 font-display text-[9px] leading-[1.2] text-ink sm:text-[11px]">
                <li>- portfolio creativo</li>
                <li>- proyectos personales</li>
              </ul>
            </div>
          </div>

          <div className="mt-1.5 px-1 sm:mt-2">
            <div className="font-mono text-[4.5px] uppercase tracking-[0.14em] text-ink/45 sm:text-[5px]">
              Actividad
            </div>
            <svg viewBox="0 0 220 46" className="mt-0.5 h-8 w-full sm:h-10" aria-hidden="true">
              <path d="M0 12h220M0 25h220M0 38h220" stroke="#1F2547" strokeOpacity="0.08" />
              <path
                d="M2 34c15 1 21-12 35-10s19 9 33 5 20-13 34-10 19 9 31 4 22-14 35-10 20 14 31 8 12-10 17-9"
                fill="none"
                stroke="#1F2547"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M2 34c15 1 21-12 35-10s19 9 33 5 20-13 34-10 19 9 31 4 22-14 35-10 20 14 31 8 12-10 17-9v36H2Z"
                fill="#83A6CE"
                fillOpacity="0.22"
              />
            </svg>
          </div>

          <div className="mt-1 flex items-center gap-1.5 rounded-[8px] border border-ink/15 bg-sky/60 px-2 py-1">
            <span className="grid h-3.5 w-3.5 place-items-center rounded-full bg-blue font-display text-[6px] font-semibold text-ink">
              R
            </span>
            <span className="font-mono text-[4.5px] uppercase tracking-[0.1em] text-ink/55 sm:text-[5px]">
              Nuevo proyecto
            </span>
            <span className="ml-auto h-[2px] w-8 rounded-full bg-ink/15 sm:w-12" />
          </div>
        </div>
      </div>
    </div>
  )
}

function HeroCollage() {
  return (
    <div className="group/collage relative mx-auto h-[480px] w-full max-w-[545px] sm:h-[555px] lg:h-[590px]">
      <div
        aria-hidden="true"
        className="absolute -right-4 top-[8%] h-[74%] w-[74%] rounded-full border border-ink/10"
      />
      <div
        aria-hidden="true"
        className="absolute right-[8%] top-[1%] h-32 w-32 rounded-full bg-lilac/25 blur-3xl"
      />

      <div className="absolute left-0 top-[2%] z-10 hidden w-[51%] -rotate-[6deg] transition-transform duration-700 ease-out group-hover/collage:-rotate-[7.5deg] sm:block lg:hidden">
        <div className="rounded-[16px] border border-ink/60 bg-rose p-1.5 shadow-[9px_11px_0_rgba(31,37,71,0.08)]">
          <EditorialImage
            src={heroImages.identity}
            alt="Piezas impresas de un sistema de identidad visual"
            variant="brand"
            className="aspect-[4/5] rounded-[11px]"
          />
          <div className="flex items-center justify-between gap-2 px-1.5 py-2">
            <span className="font-mono text-[6px] uppercase tracking-[0.16em] text-ink/60">
              Aluna / [TODO: año real]
            </span>
            <div className="flex gap-1">
              {['#1F2547', '#C58CDB', '#83A6CE', '#FCE9F0'].map((color) => (
                <span
                  key={color}
                  className="h-2 w-2 rounded-full border border-ink/20"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-2 border border-ink/10 bg-sky/85 backdrop-blur-sm"
        />
      </div>

      <div className="absolute right-0 top-[5%] z-20 w-[90%] rotate-[1.8deg] transition-transform duration-700 ease-out group-hover/collage:-translate-y-1 group-hover/collage:rotate-[1deg] sm:w-[86%]">
        <span className="absolute -top-3 left-4 z-10 rounded-full border border-ink bg-blush px-2.5 py-0.5 font-mono text-[6px] uppercase tracking-[0.16em] text-ink/60">
          Software
        </span>
        <BrowserMockup />
      </div>

      <a
        href="#servicio-complete-business"
        aria-label="Ver el pack completo"
        className="absolute bottom-[3%] left-0 z-30 w-[57%] -rotate-[3deg] rounded-[14px] border border-ink/60 bg-blush p-1.5 shadow-[9px_11px_0_rgba(31,37,71,0.1)] transition-transform duration-300 ease-out hover:-translate-y-2 hover:shadow-[11px_15px_0_rgba(31,37,71,0.14)] active:scale-[0.97] active:bg-sky focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink group-hover/collage:-rotate-[4.5deg]"
      >
        <div className="relative min-h-[160px] overflow-hidden rounded-[10px] border border-ink/45 bg-sky px-3 py-3 sm:min-h-[190px] sm:px-4 sm:py-4">
          <span aria-hidden="true" className="absolute -top-5 left-[38%] h-12 w-12 rounded-full bg-lilac/70" />
          <span aria-hidden="true" className="absolute -right-8 top-[32%] h-28 w-28 rounded-full bg-ink/80" />
          <span aria-hidden="true" className="absolute right-0 top-[62%] h-7 w-[55%] bg-blue" />
          <span aria-hidden="true" className="absolute -bottom-6 -left-5 h-16 w-16 rounded-full bg-blue" />
          <div className="relative z-10">
            <h3 className="font-display text-[25px] font-medium leading-[0.88] tracking-[-0.04em] text-ink sm:text-[30px]">
              Kit
              <br />
              Completo
            </h3>
            <p className="mt-2 max-w-[135px] font-display text-[12px] leading-[1.2] text-ink/80 sm:text-[14px]">
              todos nuestros servicios en el mismo pack
            </p>
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 48 22"
            className="absolute bottom-3 right-3 z-10 h-5 w-11 text-ink"
            fill="none"
          >
            <path d="m2 18 10-13 8 13 9-13 7 13 10-13" stroke="currentColor" strokeWidth="2.5" />
          </svg>
        </div>
      </a>

      <a
        href="#servicio-branding"
        aria-label="Ver identidad visual y branding"
        className="absolute bottom-[15%] right-[5%] z-30 w-[46%] rotate-[5deg] rounded-[14px] border border-ink/60 bg-blush p-2.5 shadow-[8px_10px_0_rgba(31,37,71,0.1)] transition-transform duration-300 ease-out hover:-translate-y-2 hover:shadow-[10px_14px_0_rgba(31,37,71,0.14)] active:scale-[0.97] active:bg-sky focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink group-hover/collage:rotate-[3deg] sm:p-4"
      >
        <div className="min-h-[155px] rounded-[10px] bg-[#fffaf5] p-2.5 sm:min-h-[180px] sm:p-3">
          <h3 className="font-display text-[17px] font-medium leading-[0.98] tracking-[-0.04em] text-ink sm:text-[20px]">
            diseño de marca
          </h3>
          <p className="mt-1 font-display text-[10px] leading-[1.1] text-ink/65 sm:text-[11px]">
            para negocios o personal
          </p>
          <div className="relative mx-auto my-1 grid h-[66px] w-[88px] place-items-center sm:my-2 sm:h-[78px]">
            <svg aria-hidden="true" viewBox="0 0 74 66" className="h-[58px] w-[66px] text-ink sm:h-[68px] sm:w-[76px]" fill="none">
              <path
                d="M12 59c3-13 4-32 6-47 9-6 21-3 22 7 1 9-10 15-23 16 12 0 21 8 28 20M29 17c8 12 18 19 32 14-6 10-11 19-15 29"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 -rotate-[4deg] bg-lilac/75 px-1.5 font-display text-[10px] italic leading-none text-ink sm:text-[11px]">
              creative
            </span>
          </div>
          <div className="flex justify-center gap-1.5">
            {[
              ['#1F2547', 'w-9'],
              ['#C58CDB', 'w-9'],
              ['#83A6CE', 'w-7'],
            ].map(([color, width]) => (
              <span key={color} className={`h-1.5 rounded-full ${width}`} style={{ backgroundColor: color }} />
            ))}
          </div>
        </div>
      </a>

      <span
        aria-hidden="true"
        className="absolute right-[4%] top-[1%] hidden items-center gap-1.5 font-mono text-[7px] uppercase tracking-[0.18em] text-ink/45 sm:flex"
      >
        <span className="h-1 w-1 rounded-full bg-ink/40" />
      </span>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="inicio" className="grain relative overflow-hidden bg-blush">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/4 h-80 w-80 rounded-full border border-ink/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-[42%] hidden h-24 w-24 paper-grid opacity-45 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-sky/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-sky/50 blur-3xl"
      />

      <div className="shell relative z-10 grid gap-10 pb-16 pt-10 sm:pt-14 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-8 lg:pb-20 lg:pt-12 xl:gap-12">
        <div className="relative z-20">
          <Reveal delay={80}>
            <h1 className="relative isolate font-display text-[clamp(2.8rem,10.8vw,4.6rem)] font-medium leading-[0.94] tracking-[-0.055em] text-ink sm:text-[clamp(3.5rem,7vw,6.15rem)] sm:leading-[0.88]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-1 top-[43%] z-0 h-28 w-16"
              >
                <span className="absolute right-3 top-1 h-2 w-2 rounded-full bg-lilac/35" />
                <span className="absolute right-8 top-6 h-3 w-3 rounded-full bg-sky/50" />
                <span className="absolute right-1 top-12 h-1.5 w-1.5 rounded-full bg-rose/65" />
                <span className="absolute right-6 top-16 h-2.5 w-2.5 rounded-full bg-blue/35" />
                <span className="absolute right-0 top-24 h-2 w-2 rounded-full bg-lilac/25" />
              </span>
              <span className="block">
                <span className="relative inline-block">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 120 12"
                    className="absolute -bottom-[0.02em] left-0 z-0 h-[0.2em] w-full text-lilac/70"
                    fill="none"
                  >
                    <path
                      d="M2 8c25-6 56-3 116-5"
                      stroke="currentColor"
                      strokeWidth="8"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="relative z-10">Diseño</span>
                </span>{' '}
                web,
              </span>
              <span className="block italic">software</span>
              <span className="block">y branding para ti</span>
              <span className="block">
                y{' '}
                <span className="relative inline-block">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 180 12"
                    className="absolute -bottom-[0.02em] left-0 z-0 h-[0.2em] w-full text-lilac/70"
                    fill="none"
                  >
                    <path
                      d="M2 8c40-6 88-3 176-5"
                      stroke="currentColor"
                      strokeWidth="8"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="relative z-10 italic">negocio.</span>
                </span>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-7 max-w-[510px] text-pretty text-[14px] leading-[1.75] text-ink/68 sm:text-[15.5px]">
              Ayudamos a pequeñas y medianas empresas a presentar mejor lo que hacen, con páginas
              web, software a medida e identidad visual.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <a href="#contacto" className="btn btn-dark group w-full sm:w-auto">
                Cuéntanos qué necesitas
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-ink/15 pt-5">
              <span className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.15em] text-ink/55 sm:text-[9px]">
                <Star className="h-3.5 w-3.5 text-lilac" />
                Diseño + código bajo el mismo techo
              </span>
              <span className="hidden h-3.5 w-px bg-ink/20 sm:block" />
              <span className="font-mono text-[8px] uppercase tracking-[0.15em] text-ink/45 sm:text-[9px]">
                España · Remoto en toda Europa
              </span>
              <a
                href="#servicios"
                className="ml-auto hidden items-center gap-2 font-mono text-[8px] uppercase tracking-[0.15em] text-ink/45 transition-colors hover:text-ink lg:flex"
              >
                Scroll
                <ArrowRight className="h-3 w-3 rotate-90" />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={180} className="relative">
          <HeroCollage />
        </Reveal>
      </div>
    </section>
  )
}
