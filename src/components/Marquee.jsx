import { Star } from './Icons'
import { marqueeItems } from '../data'

function MarqueeGroup({ hidden = false }) {
  return (
    <div className="marquee-group" aria-hidden={hidden ? 'true' : undefined}>
      {[...marqueeItems, ...marqueeItems].map((item, index) => (
        <div key={`${item}-${index}`} className="flex shrink-0 items-center">
          <span className="px-5 font-sans text-[10px] font-semibold uppercase leading-none tracking-[0.16em] text-ink sm:px-7 sm:text-[11.5px] lg:text-[12px]">
            {item}
          </span>
          <Star
            className={`h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4 ${
              index % 2 === 0 ? 'text-lilac' : 'text-blue'
            }`}
          />
        </div>
      ))}
    </div>
  )
}

export default function Marquee() {
  return (
    <section
      aria-label="Desarrollo Web & Software, Diseño de Logotipos, Sistemas de Identidad Visual, Brandbooks y Diseño UI/UX"
      className="marquee relative z-10 border-y border-ink bg-rose py-3.5 sm:py-4"
    >
      <div className="marquee-track">
        <MarqueeGroup />
        <MarqueeGroup hidden />
      </div>
    </section>
  )
}
