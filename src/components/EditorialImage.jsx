import { useState } from 'react'
import { heroMetrics } from '../data'

function FallbackArt({ variant = 'brand' }) {
  if (variant === 'software') {
    return (
      <div className="absolute inset-0 overflow-hidden bg-ink p-4 sm:p-6">
        <div className="flex h-full flex-col rounded-[14px] border border-blush/15 bg-blush p-3">
          <div className="flex items-center gap-1.5 border-b border-ink/15 pb-2">
            <span className="h-1.5 w-1.5 rounded-full bg-ink" />
            <span className="h-1.5 w-1.5 rounded-full bg-lilac" />
            <span className="h-1.5 w-1.5 rounded-full bg-blue" />
            <span className="ml-auto font-mono text-[6px] uppercase tracking-[0.14em] text-ink/50">
              rycreative.app / dashboard
            </span>
          </div>
          <div className="mt-3 grid flex-1 grid-cols-[28%_1fr] gap-2.5">
            <div className="flex flex-col gap-2 rounded-lg bg-ink p-2">
              <div className="h-3 w-3 rounded-full bg-lilac" />
              <div className="mt-1 h-1 w-3/4 rounded-full bg-blush/35" />
              <div className="h-1 w-full rounded-full bg-blush/15" />
              <div className="h-1 w-4/5 rounded-full bg-blush/15" />
              <div className="mt-auto h-6 rounded bg-blush/10" />
            </div>
            <div className="flex flex-col gap-2">
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg border border-ink/15 bg-sky p-2">
                  <div className="h-1 w-8 rounded bg-ink/30" />
                  <div className="mt-2 break-words font-mono text-[7px] leading-tight text-ink">
                    {heroMetrics.revenue}
                  </div>
                </div>
                <div className="rounded-lg border border-ink/15 bg-rose p-2">
                  <div className="h-1 w-8 rounded bg-ink/30" />
                  <div className="mt-2 font-mono text-[7px] leading-tight text-ink">—</div>
                </div>
              </div>
              <div className="flex flex-1 items-end gap-1 rounded-lg border border-ink/15 bg-blush p-2.5">
                {[28, 52, 38, 68, 44, 76, 58, 88, 64].map((height, index) => (
                  <div
                    key={height}
                    className={`flex-1 rounded-t-sm ${index % 3 === 0 ? 'bg-lilac' : 'bg-blue'}`}
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (variant === 'logo') {
    return (
      <div className="paper-grid absolute inset-0 overflow-hidden bg-rose">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-lilac/60 blur-2xl" />
        <div className="absolute left-5 top-5 font-mono text-[7px] uppercase tracking-[0.2em] text-ink/50">
          Exploración 03 / 12
        </div>
        <div className="absolute inset-0 grid place-items-center">
          <span className="font-display text-[7rem] italic leading-none tracking-[-0.1em] text-ink sm:text-[9rem]">
            n<span className="text-lilac">.</span>
          </span>
        </div>
        <div className="absolute bottom-5 left-5 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-ink" />
          <span className="font-mono text-[7px] uppercase tracking-[0.16em] text-ink/60">
            Marca / Ry Creative
          </span>
        </div>
      </div>
    )
  }

  if (variant === 'identity') {
    return (
      <div className="absolute inset-0 overflow-hidden bg-blue">
        <div className="absolute inset-x-0 top-0 h-1/2 bg-rose" />
        <div className="absolute left-1/2 top-1/2 grid h-[55%] w-[70%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-ink/20 bg-blush shadow-[10px_12px_0_rgba(31,37,71,0.15)]">
          <span className="font-display text-[7rem] font-semibold leading-none tracking-[-0.08em] text-ink">
            A<span className="text-lilac">.</span>
          </span>
        </div>
        <div className="absolute bottom-5 left-5 flex gap-1.5">
          {['#1F2547', '#C58CDB', '#83A6CE', '#FCE9F0'].map((color) => (
            <span
              key={color}
              className="h-5 w-5 rounded-full border border-ink/25"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
        <span className="absolute bottom-6 right-5 font-mono text-[7px] uppercase tracking-[0.18em] text-blush/80">
          Sistema / [TODO: año real]
        </span>
      </div>
    )
  }

  if (variant === 'ui') {
    return (
      <div className="absolute inset-0 overflow-hidden bg-sky p-5">
        <div className="absolute -left-8 -top-8 h-28 w-28 rounded-full bg-lilac/70" />
        <div className="relative grid h-full grid-cols-[34%_1fr] gap-2">
          <div className="flex flex-col gap-2 rounded-xl border border-ink/25 bg-blush p-2">
            <div className="h-4 w-4 rounded-full bg-ink" />
            <div className="mt-2 h-1.5 w-3/4 rounded bg-ink/25" />
            <div className="h-1.5 w-full rounded bg-ink/15" />
            <div className="h-1.5 w-5/6 rounded bg-ink/15" />
            <div className="mt-auto h-8 rounded-lg bg-lilac/70" />
          </div>
          <div className="flex flex-col gap-2">
            <div className="h-1/2 rounded-xl border border-ink/25 bg-blush p-3">
              <div className="h-1.5 w-12 rounded bg-ink/25" />
              <div className="mt-3 h-8 w-4/5 rounded bg-ink" />
              <div className="mt-2 h-1.5 w-3/5 rounded bg-ink/20" />
            </div>
            <div className="grid flex-1 grid-cols-2 gap-2">
              <div className="rounded-xl border border-ink/25 bg-rose" />
              <div className="rounded-xl border border-ink/25 bg-blue" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="absolute inset-0 overflow-hidden bg-rose">
      <div className="absolute inset-0 paper-grid opacity-50" />
      <div className="absolute left-1/2 top-1/2 h-[52%] w-[52%] -translate-x-1/2 -translate-y-1/2 rotate-[-7deg] rounded-[20px] border border-ink/30 bg-blush p-5 shadow-[12px_12px_0_rgba(31,37,71,0.13)]">
        <span className="font-mono text-[6px] uppercase tracking-[0.2em] text-ink/50">
          Aluna / Identidad
        </span>
        <span className="mt-3 block font-display text-6xl font-semibold leading-none text-ink">
          A<span className="text-lilac">.</span>
        </span>
        <div className="absolute bottom-4 left-5 right-5 flex gap-1">
          {['#1F2547', '#C58CDB', '#83A6CE', '#E5C9D7'].map((color) => (
            <span key={color} className="h-3 flex-1 rounded-full" style={{ backgroundColor: color }} />
          ))}
        </div>
      </div>
    </div>
  )
}

export function EditorialImage({
  src,
  alt,
  variant = 'brand',
  className = '',
  imageClassName = '',
  priority = false,
  overlay = true,
  children,
}) {
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)

  return (
    <div className={`relative overflow-hidden bg-rose ${className}`}>
      <FallbackArt variant={variant} />
      {!failed && (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imageClassName}`}
        />
      )}
      {overlay && (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 via-ink/0 to-ink/0" />
      )}
      {children}
    </div>
  )
}
