import { useState } from 'react'
import { profile } from '../data/profile'

const Contact = () => {
  const [form, setForm] = useState({ name: '', message: '' })
  const [copied, setCopied] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = `Contact portfolio : ${form.name}`
    const body = `${form.message}\n\n${form.name}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const field =
    'w-full rounded-xl border border-line bg-ink px-4 py-3 text-paper placeholder:text-muted/60 outline-none transition-colors focus:border-accent'

  return (
    <section id="contact" className="relative overflow-hidden border-t border-line py-24 sm:py-32">
      <div className="pointer-events-none absolute -bottom-60 left-1/2 h-120 w-200 -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <p className="reveal font-mono text-xs text-accent uppercase">Contact</p>
        <h2 className="reveal mt-4 text-[clamp(2.75rem,8vw,6.5rem)] leading-[0.95] font-medium tracking-[-0.04em]">
          Un poste, un projet ?
          <br />
          <span className="font-serif font-normal italic text-accent">Parlons-en.</span>
        </h2>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <div className="reveal space-y-px overflow-hidden rounded-2xl border border-line bg-line">
            <button
              onClick={copyEmail}
              className="group flex w-full items-center justify-between bg-ink p-6 text-left transition-colors hover:bg-surface"
            >
              <div>
                <div className="font-mono text-xs text-muted uppercase">Email</div>
                <div className="mt-1 text-lg sm:text-xl">{profile.email}</div>
              </div>
              <span className="font-mono text-xs text-muted group-hover:text-accent">
                {copied ? 'Copié ✓' : 'Copier'}
              </span>
            </button>
            <a href={profile.phoneHref} className="group flex items-center justify-between bg-ink p-6 transition-colors hover:bg-surface">
              <div>
                <div className="font-mono text-xs text-muted uppercase">Téléphone</div>
                <div className="mt-1 text-lg sm:text-xl">{profile.phone}</div>
              </div>
              <span className="text-muted group-hover:text-accent">↗</span>
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between bg-ink p-6 transition-colors hover:bg-surface">
              <div>
                <div className="font-mono text-xs text-muted uppercase">LinkedIn</div>
                <div className="mt-1 text-lg sm:text-xl">valentin-philippart</div>
              </div>
              <span className="text-muted group-hover:text-accent">↗</span>
            </a>
            <div className="bg-ink p-6">
              <div className="font-mono text-xs text-muted uppercase">Localisation</div>
              <div className="mt-1 text-lg sm:text-xl">{profile.location}</div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="reveal flex flex-col gap-4">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm text-muted">
                Votre nom
              </label>
              <input
                id="name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={field}
                placeholder="Nom, entreprise"
              />
            </div>
            <div className="flex flex-1 flex-col">
              <label htmlFor="message" className="mb-2 block text-sm text-muted">
                Message
              </label>
              <textarea
                id="message"
                required
                rows="6"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${field} flex-1 resize-none`}
                placeholder="Parlez-moi du poste ou du projet…"
              />
            </div>
            <button
              type="submit"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 font-medium text-ink transition-transform hover:-translate-y-0.5"
            >
              Envoyer depuis ma messagerie
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
