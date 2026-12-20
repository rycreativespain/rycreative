import Breadcrumbs from '../components/Breadcrumbs'
import Services from '../components/Services'
import { ArrowUpRight } from '../components/Icons'

export default function ServicesPage() {
  return (
    <>
      <Breadcrumbs items={[{ href: '/servicios/', label: 'Servicios' }]} />
      <Services />
      <section className="shell pb-20 lg:pb-28">
        <div className="flex flex-col gap-4 border-t border-ink/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-[25px] leading-tight">¿Buscas una página web?</h2>
            <p className="mt-2 max-w-[560px] text-[13px] leading-[1.7] text-ink/70">
              Diseñamos páginas para presentar los servicios de tu empresa y facilitar el contacto.
            </p>
          </div>
          <a
            href="/servicios/diseno-web/"
            className="group inline-flex items-center gap-2 text-[12px] font-semibold text-ink"
          >
            Diseño de páginas web
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </section>
    </>
  )
}
