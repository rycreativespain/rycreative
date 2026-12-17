const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function ArrowUpRight({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...base}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

export function ArrowRight({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...base}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  )
}

export function ArrowUp({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...base}>
      <path d="M12 20V5M6 11l6-6 6 6" />
    </svg>
  )
}

export function ChevronDown({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...base}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

export function Menu({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...base}>
      <path d="M4 7h16M4 12h16M4 17h10" />
    </svg>
  )
}

export function Close({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...base}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  )
}

export function Globe({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...base}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
    </svg>
  )
}

export function Code({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...base}>
      <path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M13.5 4l-3 16" />
    </svg>
  )
}

export function PenNib({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...base}>
      <path d="m12 3 5.5 5.5L13 20H6.8L3 13.2 12 3Z" />
      <path d="M7.5 16.5 13 11M11.5 8.5h.01" />
    </svg>
  )
}

export function BookOpen({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...base}>
      <path d="M12 6.5C10.2 5.2 7.8 4.7 4 5v14c3.8-.3 6.2.2 8 1.5 1.8-1.3 4.2-1.8 8-1.5V5c-3.8-.3-6.2.2-8 1.5Z" />
      <path d="M12 6.5V20M8 9h1M15 9h1M8 12h1M15 12h1" />
    </svg>
  )
}

export function LayoutGrid({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...base}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
      <path d="M3.5 9.5h17M9.5 9.5v11M15 9.5v11" />
    </svg>
  )
}

export function Compass({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...base}>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2.1 4.9-4.9 2.1 2.1-4.9 4.9-2.1Z" />
    </svg>
  )
}

export function Cube({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...base}>
      <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
      <path d="m4 7.5 8 4.5 8-4.5M12 12v9" />
    </svg>
  )
}

export function Cursor({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...base}>
      <path d="m5 3 6.5 18 2.2-7.3L21 11.5 5 3Z" />
    </svg>
  )
}

export function Layers({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...base}>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
    </svg>
  )
}

export function Star({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M12 1.8c.6 6.5 3.7 9.6 10.2 10.2-6.5.6-9.6 3.7-10.2 10.2C11.4 15.7 8.3 12.6 1.8 12 8.3 11.4 11.4 8.3 12 1.8Z" />
    </svg>
  )
}

export function Asterisk({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...base}>
      <path d="M12 3v18M3.8 7.5l16.4 9M20.2 7.5l-16.4 9" />
    </svg>
  )
}

export function Quote({ className = 'h-8 w-8' }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className} fill="currentColor">
      <path d="M4 19.3C4 12.7 7.5 8.4 13.4 6l1.4 2.7c-3.5 2.1-5.4 4.5-5.7 7.1 2.9-.2 5 1.5 5 4.4 0 2.8-2.1 4.8-4.9 4.8-3.3 0-5.2-2.3-5.2-5.7Zm14.7 0c0-6.6 3.5-10.9 9.4-13.3l1.4 2.7c-3.5 2.1-5.4 4.5-5.7 7.1 2.9-.2 5 1.5 5 4.4 0 2.8-2.1 4.8-4.9 4.8-3.3 0-5.2-2.3-5.2-5.7Z" />
    </svg>
  )
}

export function Check({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...base}>
      <path d="m4.5 12.5 5 5 10-11" />
    </svg>
  )
}

export function Mail({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...base}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  )
}

export function MapPin({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...base}>
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  )
}

export function Plus({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...base}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

export function Copy({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...base}>
      <rect x="8" y="8" width="12" height="12" rx="2" />
      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
    </svg>
  )
}

export function Sparkle({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none">
      <path
        d="M12 2.5c.4 5.2 2.3 7.1 7.5 7.5-5.2.4-7.1 2.3-7.5 7.5-.4-5.2-2.3-7.1-7.5-7.5 5.2-.4 7.1-2.3 7.5-7.5Z"
        fill="currentColor"
      />
      <path
        d="M19 15.5c.2 2.1 1 2.9 3.1 3.1-2.1.2-2.9 1-3.1 3.1-.2-2.1-1-2.9-3.1-3.1 2.1-.2 2.9-1 3.1-3.1Z"
        fill="currentColor"
      />
    </svg>
  )
}
