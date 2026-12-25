import { useId } from 'react'
import { studioConfig } from '../data'

export function Logo({ light = false, className = '' }) {
  return (
    <a
      href="#inicio"
      aria-label="RY Creative, volver al inicio"
      className={`group inline-flex items-end gap-2.5 ${className}`}
    >
      <span
        className={`font-display text-[30px] font-semibold leading-[0.72] tracking-[-0.085em] transition-colors duration-300 ${
          light ? 'text-blush' : 'text-ink'
        }`}
      >
        ry creative<span className="text-lilac transition-transform duration-500 group-hover:inline-block group-hover:-translate-y-0.5">.</span>
      </span>
      <span
        className={`mb-[1px] hidden font-mono text-[7px] font-medium uppercase leading-[1.3] tracking-[0.16em] sm:block ${
          light ? 'text-blush/65' : 'text-ink/55'
        }`}
      >
        software
        <br />e identidad
      </span>
    </a>
  )
}

export function StudioSeal({
  className = '',
  light = false,
  label = `RY CREATIVE · SOFTWARE & IDENTIDAD · DESDE ${studioConfig.foundingYear} · `,
  foundingYear = studioConfig.foundingYear,
}) {
  const rawId = useId()
  const pathId = `seal-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`
  const ring = light ? '#FCE9F0' : '#1F2547'
  const fill = light ? '#1F2547' : '#FCE9F0'
  const accent = light ? '#C58CDB' : '#C58CDB'

  return (
    <div
      aria-hidden="true"
      className={`grid place-items-center rounded-full drop-shadow-[0_10px_18px_rgba(31,37,71,0.18)] transition-transform duration-700 ease-out hover:rotate-[10deg] ${className}`}
    >
      <svg viewBox="0 0 120 120" className="h-full w-full overflow-visible">
        <circle cx="60" cy="60" r="57" fill={fill} stroke={ring} strokeWidth="1.5" />
        <circle
          cx="60"
          cy="60"
          r="45"
          fill="none"
          stroke={ring}
          strokeWidth="0.8"
          strokeDasharray="1.5 3.5"
          opacity="0.55"
        />
        <defs>
          <path
            id={pathId}
            d="M60,60 m-50,0 a50,50 0 1,1 100,0 a50,50 0 1,1 -100,0"
          />
        </defs>
        <text
          fill={ring}
          fontFamily="JetBrains Mono, monospace"
          fontSize="6.2"
          fontWeight="500"
          letterSpacing="1.1"
        >
          <textPath href={`#${pathId}`} startOffset="0%">
            {label}
          </textPath>
        </text>
        <g transform="translate(54 53.5) scale(0.5)">
          <path
            d="M12 1.8c.6 6.5 3.7 9.6 10.2 10.2-6.5.6-9.6 3.7-10.2 10.2C11.4 15.7 8.3 12.6 1.8 12 8.3 11.4 11.4 8.3 12 1.8Z"
            fill={accent}
          />
        </g>
        <text
          x="60"
          y="78"
          textAnchor="middle"
          fill={ring}
          fontFamily="JetBrains Mono, monospace"
          fontSize="5.3"
          fontWeight="500"
          letterSpacing="0.8"
        >
          EST. {foundingYear}
        </text>
      </svg>
    </div>
  )
}
