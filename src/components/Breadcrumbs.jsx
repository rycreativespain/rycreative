export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Migas de pan" className="shell pt-6 sm:pt-8">
      <ol className="flex flex-wrap items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-ink/60">
        <li>
          <a className="link-underline hover:text-ink" href="/">
            Inicio
          </a>
        </li>
        {items.map((item, index) => {
          const current = index === items.length - 1
          return (
            <li key={item.href} className="flex items-center gap-2">
              <span aria-hidden="true">/</span>
              {current ? (
                <span aria-current="page">{item.label}</span>
              ) : (
                <a className="link-underline hover:text-ink" href={item.href}>
                  {item.label}
                </a>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
