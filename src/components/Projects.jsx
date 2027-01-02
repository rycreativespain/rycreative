import { useRef, useState } from 'react'
import { EditorialImage } from './EditorialImage'
import Reveal from './Reveal'
import { ArrowRight, ArrowUpRight } from './Icons'
import { heroImages, projects, services } from '../data'

const webSoftwareCards = [
  {
    src: '/trabajos/web-1.jpg',
    alt: 'Captura de la tienda online Pa’La Jaba',
    href: 'https://palajaba.com',
  },
  {
    src: '/trabajos/web-2.jpg',
    alt: 'Captura de una aplicación para buscar y comprar productos',
    href: 'https://banderaexpress.com',
  },
  {
    src: '/trabajos/web-3.jpg',
    alt: 'Captura de la página web de Dari’s Dental',
    href: 'https://cudevdesarrollodesoftware.github.io/daris-dental/',
  },
]

const brandingCards = [
  { src: projects[1].image, alt: 'Imagen genérica de una identidad visual' },
  { src: services[1].image, alt: 'Imagen genérica de piezas de branding' },
  { src: heroImages.identity, alt: 'Imagen genérica de diseño de marca' },
]

function ProjectDeck({ title, cards, color }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const swipeStartX = useRef(null)

  const showNext = () => setActiveIndex((index) => (index + 1) % cards.length)
  const showPrevious = () => setActiveIndex((index) => (index - 1 + cards.length) % cards.length)

  function handleTouchStart(event) {
    swipeStartX.current = event.touches[0]?.clientX ?? null
  }

  function handleTouchEnd(event) {
    if (swipeStartX.current === null) return

    const endX = event.changedTouches[0]?.clientX
    if (endX === undefined) {
      swipeStartX.current = null
      return
    }

    const distance = endX - swipeStartX.current
    swipeStartX.current = null

    if (distance < -40) showNext()
    if (distance > 40) showPrevious()
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      showNext()
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      showPrevious()
    }
  }

  return (
    <div>
      <div
        role="group"
        aria-roledescription="carrusel"
        aria-label={`${title}: tarjeta ${activeIndex + 1} de ${cards.length}`}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => {
          swipeStartX.current = null
        }}
        className="group/deck relative mx-auto aspect-[0.76] w-full max-w-[250px] touch-pan-y cursor-grab select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink active:cursor-grabbing"
      >
        {cards.map((card, index) => {
          const position = (index - activeIndex + cards.length) % cards.length
          const cardContent = (
            <div className="h-full overflow-hidden rounded-[22px] border border-ink/40 p-1.5 shadow-[8px_10px_0_rgba(31,37,71,0.08)]">
              <EditorialImage
                src={card.src}
                alt={card.alt}
                variant="ui"
                className="h-full w-full rounded-[16px]"
                overlay={false}
              />
            </div>
          )

          return (
            <div
              key={card.src}
              aria-hidden={position !== 0}
              className={`absolute inset-[3%] rounded-[22px] transition-transform duration-500 ease-out ${
                position === 0
                  ? `z-30 rotate-[1.5deg] ${color.front}`
                  : position === 1
                    ? `z-20 rotate-[6deg] ${color.middle}`
                    : `z-10 rotate-[10deg] ${color.back}`
              }`}
              style={{
                transform: `translate(${position * 14}px, ${position * -8}px) rotate(${position === 0 ? 1.5 : position === 1 ? 6 : 10}deg) scale(${1 - position * 0.035})`,
              }}
            >
              {position === 0 && card.href ? (
                <a
                  href={card.href}
                  target="_blank"
                  rel="noreferrer"
                  className="block h-full rounded-[22px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                >
                  {cardContent}
                </a>
              ) : cardContent}
            </div>
          )
        })}
      </div>
      <div className="mt-3 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={showPrevious}
          aria-label={`Ver tarjeta anterior de ${title}`}
          className="grid h-7 w-7 place-items-center rounded-full border border-ink/30 text-ink transition-colors hover:bg-sky focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <ArrowRight className="h-3 w-3 rotate-180" />
        </button>
        <span aria-live="polite" className="font-mono text-[7px] uppercase tracking-[0.12em] text-ink/50">
          {activeIndex + 1} / {cards.length}
        </span>
        <button
          type="button"
          onClick={showNext}
          aria-label={`Ver siguiente tarjeta de ${title}`}
          className="grid h-7 w-7 place-items-center rounded-full border border-ink/30 text-ink transition-colors hover:bg-sky focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <ArrowRight className="h-3 w-3" />
        </button>
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="trabajo" className="relative overflow-hidden bg-blush pb-14 pt-6 sm:pb-16 sm:pt-6 lg:pb-20 lg:pt-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-16 h-64 w-64 rounded-full border border-ink/10"
      />

      <div className="shell relative z-10">
        <div className="mb-5 flex justify-end sm:mb-6">
          <a
            href="mailto:rycreative@gmail.com?subject=Quiero%20ver%20el%20portfolio%20completo"
            className="link-underline flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.15em] text-ink/65 transition-colors hover:text-ink"
          >
            Pedir portfolio completo
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-12">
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
            </div>
          </Reveal>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:mt-10 sm:gap-8 lg:mt-12 lg:gap-12">
          <Reveal delay={80}>
            <div className="flex flex-col">
              <ProjectDeck
                title="web y software"
                cards={webSoftwareCards}
                color={{
                  back: 'bg-[#e5edf4]',
                  middle: 'bg-[#dce8f0]',
                  front: 'bg-[#edf4f5]',
                }}
              />
              <h3 className="mt-3 font-display text-[17px] leading-[1.05] tracking-[-0.03em] text-ink sm:mt-4 sm:text-[22px]">
                Ejemplos de
                <br />
                WEB Y SOFTWARE
              </h3>
            </div>
          </Reveal>
          <Reveal delay={160}>
            <div className="flex flex-col">
              <ProjectDeck
                title="branding"
                cards={brandingCards}
                color={{
                  back: 'bg-[#f0e2e8]',
                  middle: 'bg-[#ead8e0]',
                  front: 'bg-[#f4e8ed]',
                }}
              />
              <h3 className="mt-3 font-display text-[17px] leading-[1.05] tracking-[-0.03em] text-ink sm:mt-4 sm:text-[22px]">
                Ejemplos de
                <br />
                BRANDING
              </h3>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
