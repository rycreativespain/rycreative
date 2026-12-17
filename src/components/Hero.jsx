import { EditorialImage } from './EditorialImage'
import { StudioSeal } from './Brand'
import Reveal from './Reveal'
import { ArrowRight, ArrowUpRight, Asterisk, Star } from './Icons'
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
          atlas.rycreative.studio
        </span>
        <span className="font-mono text-[7px] text-ink/55">↗</span>
      </div>

      <div className="grid grid-cols-[42px_1fr] sm:grid-cols-[58px_1fr]">
        <aside className="flex min-h-[208px] flex-col bg-ink px-1.5 py-2.5 sm:min-h-[238px] sm:px-2.5 sm:py-3">
          <span className="px-1 font-display text-[13px] font-semibold italic leading-none text-blush sm:text-[15px]">
            a<span className="text-lilac">.</span>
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

        <div className="p-2.5 sm:p-3.5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="font-mono text-[5.5px] uppercase tracking-[0.16em] text-ink/45 sm:text-[6px]">
                Overview / Q2
              </span>
              <p className="mt-0.5 font-display text-[14px] font-medium leading-none text-ink sm:text-[18px]">
                Buen día, Atlas.
              </p>
            </div>
            <span className="flex items-center gap-1 rounded-full border border-ink/20 bg-blush px-1.5 py-0.5 font-mono text-[5px] uppercase tracking-[0.12em] text-ink/60 sm:text-[5.5px]">
              <span className="h-1 w-1 rounded-full bg-lilac" />
              Live
            </span>
          </div>

          <div className="mt-2.5 grid grid-cols-2 gap-1.5 sm:mt-3 sm:gap-2">
            <div className="rounded-[8px] border border-ink/15 bg-sky px-2 py-1.5 sm:px-2.5 sm:py-2">
              <span className="font-mono text-[5px] uppercase tracking-[0.12em] text-ink/45 sm:text-[5.5px]">
                Ingresos
              </span>
              <div className="mt-0.5 flex items-end justify-between">
                <span className="font-display text-[15px] leading-none text-ink sm:text-[18px]">
                  24.8k
                </span>
                <span className="font-mono text-[5px] text-ink/55 sm:text-[6px]">+18%</span>
              </div>
            </div>
            <div className="rounded-[8px] border border-ink/15 bg-rose px-2 py-1.5 sm:px-2.5 sm:py-2">
              <span className="font-mono text-[5px] uppercase tracking-[0.12em] text-ink/45 sm:text-[5.5px]">
                Proyectos
              </span>
              <div className="mt-0.5 flex items-end justify-between">
                <span className="font-display text-[15px] leading-none text-ink sm:text-[18px]">
                  128
                </span>
                <span className="font-mono text-[5px] text-ink/55 sm:text-[6px]">+12</span>
              </div>
            </div>
          </div>

          <div className="mt-1.5 rounded-[8px] border border-ink/15 bg-blush px-2 py-1.5 sm:mt-2 sm:px-2.5 sm:py-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[5px] uppercase tracking-[0.12em] text-ink/45 sm:text-[5.5px]">
                Actividad
              </span>
              <span className="font-mono text-[5px] text-ink/50 sm:text-[5.5px]">Últimos 6 meses</span>
            </div>
            <svg viewBox="0 0 220 52" className="mt-1.5 h-9 w-full sm:h-11" aria-hidden="true">
              <path d="M0 13h220M0 27h220M0 41h220" stroke="#1F2547" strokeOpacity="0.08" />
              <path
                d="M2 44c14-2 22-12 34-10s20 8 33 4 22-19 35-17 19 11 32 7 20-16 33-13 18 13 30 8 20-17 30-14"
                fill="none"
                stroke="#1F2547"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <path
                d="M2 44c14-2 22-12 34-10s20 8 33 4 22-19 35-17 19 11 32 7 20-16 33-13 18 13 30 8 20-17 30-14V52H2Z"
                fill="#83A6CE"
                fillOpacity="0.28"
              />
              <circle cx="169" cy="18" r="2.5" fill="#C58CDB" stroke="#1F2547" strokeWidth="1" />
            </svg>
          </div>

          <div className="mt-1.5 flex items-center justify-between rounded-[8px] border border-ink/15 bg-sky/60 px-2 py-1.5">
            <div className="flex items-center gap-1.5">
              <span className="grid h-4 w-4 place-items-center rounded-full bg-blue text-[5px] font-bold text-ink">
                A
              </span>
              <div>
                <span className="block font-mono text-[5px] uppercase tracking-[0.1em] text-ink/55 sm:text-[5.5px]">
                  Nuevo proyecto
                </span>
                <span className="block h-[2px] w-10 rounded-full bg-ink/15 sm:w-14" />
              </div>
            </div>
            <span className="rounded-full bg-ink px-1.5 py-0.5 font-mono text-[4.5px] uppercase tracking-[0.1em] text-blush sm:text-[5px]">
              Abrir
            </span>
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

      <div className="absolute left-0 top-[2%] z-10 hidden w-[51%] -rotate-[6deg] transition-transform duration-700 ease-out group-hover/collage:-rotate-[7.5deg] sm:block">
        <div className="rounded-[16px] border border-ink/60 bg-rose p-1.5 shadow-[9px_11px_0_rgba(31,37,71,0.08)]">
          <EditorialImage
            src={heroImages.identity}
            alt="Piezas impresas de un sistema de identidad visual"
            variant="brand"
            className="aspect-[4/5] rounded-[11px]"
          />
          <div className="flex items-center justify-between gap-2 px-1.5 py-2">
            <span className="font-mono text-[6px] uppercase tracking-[0.16em] text-ink/60">
              Aluna / 2025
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
          Software / 01
        </span>
        <BrowserMockup />
      </div>

      <div className="absolute bottom-[3%] left-0 z-30 w-[49%] -rotate-[3deg] rounded-[14px] border border-ink/60 bg-blush p-1.5 shadow-[9px_11px_0_rgba(31,37,71,0.1)] transition-transform duration-700 ease-out group-hover/collage:-rotate-[4.5deg] group-hover/collage:-translate-y-1">
        <EditorialImage
          src={heroImages.stationery}
          alt="Papelería y piezas de marca sobre una mesa"
          variant="identity"
          className="aspect-[4/3] rounded-[9px]"
        />
        <div className="flex items-center justify-between px-1.5 py-1.5">
          <span className="font-mono text-[5.5px] uppercase tracking-[0.16em] text-ink/55">
            Brand book
          </span>
          <span className="font-mono text-[7px] text-ink/60">↗</span>
        </div>
      </div>

      <div className="absolute bottom-[15%] right-[5%] z-30 w-[36%] rotate-[5deg] rounded-[14px] border border-ink/60 bg-blush p-3 shadow-[8px_10px_0_rgba(31,37,71,0.1)] transition-transform duration-700 ease-out group-hover/collage:rotate-[3deg] group-hover/collage:-translate-y-1.5 sm:p-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[5.5px] uppercase tracking-[0.16em] text-ink/55">
            Logotipo
          </span>
          <Asterisk className="h-3 w-3 text-ink/45" />
        </div>
        <div className="relative mt-2 grid h-[72px] place-items-center sm:h-[86px]">
          <span className="absolute h-12 w-12 rounded-full border border-lilac/55 sm:h-14 sm:w-14" />
          <span className="relative font-display text-[50px] font-medium italic leading-none tracking-[-0.08em] text-ink sm:text-[64px]">
            a<span className="text-lilac">.</span>
          </span>
        </div>
        <div className="mt-2 flex gap-1">
          {['#1F2547', '#C58CDB', '#83A6CE', '#E5C9D7'].map((color) => (
            <span
              key={color}
              className="h-1.5 flex-1 rounded-full"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>

      <StudioSeal className="absolute -bottom-1 right-0 z-40 h-[88px] w-[88px] sm:h-24 sm:w-24 lg:h-[108px] lg:w-[108px]" />

      <span
        aria-hidden="true"
        className="absolute right-[4%] top-[1%] hidden items-center gap-1.5 font-mono text-[7px] uppercase tracking-[0.18em] text-ink/45 sm:flex"
      >
        <span className="h-1 w-1 rounded-full bg-ink/40" />
        Collage / 01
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

      <div className="shell relative z-10 grid gap-10 pb-16 pt-10 sm:pt-14 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-8 lg:pb-20 lg:pt-12 xl:gap-12">
        <div className="relative z-20">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <span className="pulse-dot h-2 w-2 rounded-full bg-lilac" />
              <span className="eyebrow text-ink/80">// Software &amp; Identidad Visual</span>
              <span className="hidden h-px w-12 bg-ink/20 sm:block" />
              <span className="eyebrow text-ink/45">ES / UE</span>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 font-display text-[clamp(3.4rem,7.5vw,6.15rem)] font-medium leading-[0.83] tracking-[-0.055em] text-ink sm:mt-8">
              <span className="block">Código con</span>
              <span className="relative inline-block italic">
                criterio.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 320 18"
                  className="absolute -bottom-1 left-0 w-full text-lilac"
                  fill="none"
                >
                  <path
                    d="M4 13c61-8 121-8 181-3 46 4 89 3 131-4"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="mt-1 block sm:mt-2">Marcas con</span>
              <span className="relative inline-block italic">
                alma.
                <Star className="absolute -right-7 top-1 h-5 w-5 text-lilac sm:-right-10 sm:h-7 sm:w-7" />
              </span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-7 max-w-[510px] text-pretty text-[14px] leading-[1.75] text-ink/68 sm:text-[15.5px]">
              Estudio boutique de software e identidad visual. Diseñamos plataformas a medida,
              logotipos y sistemas de marca que hacen que tu negocio se vea —y funcione— como debe, en España y en toda Europa.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <a href="#servicios" className="btn btn-outline group">
                Ver servicios
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a href="#contacto" className="btn btn-dark group">
                Hablemos de tu proyecto
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-ink/15 pt-5">
              <span className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.15em] text-ink/55 sm:text-[9px]">
                <Asterisk className="h-3.5 w-3.5 text-lilac" />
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
