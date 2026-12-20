import ContactForm from '../components/ContactForm'

export default function ContactPage() {
  return (
    <>
      <section className="shell grid gap-12 py-14 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:py-24">
        <div>
          <p className="eyebrow text-ink/60">Contacto</p>
          <h1 className="mt-5 font-display text-[clamp(3rem,6vw,5.5rem)] font-medium leading-[0.92] tracking-[-0.05em]">
            Hablemos de tu proyecto
          </h1>
          <p className="mt-6 max-w-[460px] text-[15px] leading-[1.8] text-ink/75">
            Cuéntanos qué necesita tu negocio: una página web, una identidad visual, software a
            medida o varias de estas cosas. Te responderemos por email.
          </p>
          <a
            href="mailto:hola@rycreative.es"
            className="mt-6 inline-block font-semibold text-ink underline underline-offset-4"
          >
            hola@rycreative.es
          </a>
        </div>
        <div className="rounded-[24px] border border-ink bg-ink p-5 text-blush sm:p-8">
          <ContactForm />
        </div>
      </section>
    </>
  )
}
