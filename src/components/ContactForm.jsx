import { useState } from 'react'
import { ArrowUpRight } from './Icons'

export default function ContactForm() {
  const [status, setStatus] = useState('idle')

  const handleSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)

    if (formData.get('bot-field')) return

    if (import.meta.env.DEV) {
      setStatus('error')
      return
    }

    setStatus('sending')

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData).toString(),
      })

      if (!response.ok) {
        throw new Error(`El servidor respondió con ${response.status}`)
      }

      form.reset()
      setStatus('success')
    } catch (error) {
      console.error('No se pudo enviar el formulario de contacto.', error)
      setStatus('error')
    }
  }

  return (
    <div>
      <div className="mb-5">
        <h3 className="font-display text-[27px] leading-tight text-blush">Cuéntanos tu proyecto</h3>
        <p className="mt-2 text-[12px] leading-[1.7] text-blush/70">
          Los campos marcados con * son obligatorios.
        </p>
      </div>

      <form
        name="contact"
        method="POST"
        action="/"
        data-netlify="true"
        netlify-honeypot="bot-field"
        onSubmit={handleSubmit}
        onChange={() => setStatus('idle')}
        className="space-y-4"
      >
        <input type="hidden" name="form-name" value="contact" />
        <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
          <label htmlFor="bot-field">No rellenes este campo</label>
          <input
            id="bot-field"
            name="bot-field"
            type="text"
            tabIndex="-1"
            autoComplete="off"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="mb-1.5 block text-[11px] font-semibold text-blush/90">
              Nombre *
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              className="w-full rounded-xl border border-blush/30 bg-blush/10 px-3.5 py-3 text-[13px] text-blush placeholder:text-blush/45"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="mb-1.5 block text-[11px] font-semibold text-blush/90">
              Email *
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="w-full rounded-xl border border-blush/30 bg-blush/10 px-3.5 py-3 text-[13px] text-blush placeholder:text-blush/45"
            />
          </div>
        </div>

        <div>
          <label htmlFor="project-type" className="mb-1.5 block text-[11px] font-semibold text-blush/90">
            Tipo de proyecto *
          </label>
          <select
            id="project-type"
            name="project-type"
            required
            defaultValue=""
            className="w-full rounded-xl border border-blush/30 bg-ink px-3.5 py-3 text-[13px] text-blush"
          >
            <option value="" disabled>
              Selecciona una opción
            </option>
            <option value="software">Desarrollo de software</option>
            <option value="identity">Identidad visual</option>
            <option value="product-design">Diseño UI/UX</option>
            <option value="combined">Proyecto combinado</option>
            <option value="other">Otro</option>
          </select>
        </div>

        <div>
          <label htmlFor="contact-message" className="mb-1.5 block text-[11px] font-semibold text-blush/90">
            Mensaje *
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows="4"
            required
            className="w-full resize-y rounded-xl border border-blush/30 bg-blush/10 px-3.5 py-3 text-[13px] text-blush"
          />
        </div>

        <div className="flex items-start gap-2.5">
          <input
            id="contact-privacy"
            name="privacy"
            type="checkbox"
            value="accepted"
            required
            className="mt-1 h-4 w-4 shrink-0 accent-lilac"
          />
          <label htmlFor="contact-privacy" className="text-[11px] leading-[1.6] text-blush/75">
            He leído y acepto la{' '}
            <a
              href="/politica-privacidad.html"
              className="link-underline-light font-semibold text-blush"
            >
              Política de privacidad
            </a>
            . *
          </label>
        </div>

        <button
          type="submit"
          disabled={status === 'sending'}
          className="btn btn-light group disabled:cursor-wait disabled:opacity-70"
        >
          {status === 'sending' ? 'Enviando…' : 'Enviar mensaje'}
          {status !== 'sending' && (
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          )}
        </button>

        <p
          role={status === 'error' ? 'alert' : 'status'}
          aria-live={status === 'error' ? 'assertive' : 'polite'}
          className="min-h-5 text-[11px] leading-[1.6] text-blush/85"
        >
          {status === 'success' && 'Gracias. Tu mensaje se ha enviado correctamente.'}
          {status === 'error' &&
            (import.meta.env.DEV
              ? 'El formulario aún no está conectado en desarrollo. Escríbenos a hola@rycreative.es.'
              : 'No se ha podido enviar el mensaje. Inténtalo de nuevo o escríbenos a hola@rycreative.es.')}
        </p>
      </form>
    </div>
  )
}
