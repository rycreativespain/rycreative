import Diagnostic from '../components/Diagnostic'
import { ArrowUpRight } from '../components/Icons'

export default function DiagnosticPage() {
  return (
    <>
      <Diagnostic />
      <section className="shell grid gap-8 py-16 sm:py-20 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <h2 className="font-display text-[clamp(2rem,4vw,3.2rem)] leading-tight">
            Una conversación de 30 minutos, sin compromiso
          </h2>
          <p className="mt-4 max-w-[650px] text-[14px] leading-[1.8] text-ink/70">
            Cuéntanos qué quieres revisar y cómo podemos ponernos en contacto contigo. Acordaremos
            por email el momento de la sesión.
          </p>
        </div>
        <a href="/contacto/" className="btn btn-dark group w-fit">
          Solicitar diagnóstico
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </section>
    </>
  )
}
