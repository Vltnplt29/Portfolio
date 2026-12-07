import { useEffect } from 'react'
import { profile } from '../../data/profile'
import { StatusBadge, PrivateBadge } from './Badges'
import { prettyUrl } from '../../data/projects'

const CaseStudy = ({ project, onClose }) => {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div
      className="modal-in fixed inset-0 z-[70] flex items-end justify-center bg-ink/80 backdrop-blur-md sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-title"
    >
      <div
        className="modal-panel max-h-[94vh] w-full max-w-4xl overflow-y-auto rounded-t-3xl border border-line bg-surface sm:rounded-3xl"
        style={{ '--p': project.accent }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <img src={project.image} alt={`Aperçu de ${project.title}`} className="aspect-[16/9] w-full object-cover object-top" />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent" />
          <button
            onClick={onClose}
            autoFocus
            className="absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-ink/70 text-paper backdrop-blur transition-colors hover:bg-ink"
            aria-label="Fermer"
          >
            ✕
          </button>
        </div>

        <div className="relative -mt-20 p-6 sm:p-10">
          <div className="mb-4 flex flex-wrap gap-2">
            <StatusBadge status={project.status} />
            {project.visibility === 'private' && <PrivateBadge />}
          </div>
          <h3 id="case-title" className="text-5xl font-medium tracking-tight sm:text-6xl">
            {project.title}
          </h3>
          <p className="mt-2 font-serif text-2xl text-muted italic">{project.tagline}</p>

          <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-line py-6 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-muted">Rôle</dt>
              <dd className="mt-1">{project.role}</dd>
            </div>
            <div>
              <dt className="text-muted">Année</dt>
              <dd className="mt-1">{project.year}</dd>
            </div>
            {project.url && (
              <div>
                <dt className="text-muted">En ligne</dt>
                <dd className="mt-1">
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className="underline decoration-[var(--p)] underline-offset-4">
                    {prettyUrl(project.url)}
                  </a>
                </dd>
              </div>
            )}
          </dl>

          <p className="mt-8 text-lg leading-relaxed">{project.summary}</p>

          <h4 className="mt-10 mb-4 font-mono text-xs text-muted uppercase">Architecture</h4>
          <div className="grid gap-2 sm:grid-cols-3">
            {project.parts.map((part) => (
              <div key={part.name} className="rounded-xl border border-line bg-raised p-4">
                <div className="font-medium">{part.name}</div>
                <div className="mt-1 font-mono text-xs text-muted">{part.stack}</div>
              </div>
            ))}
          </div>

          <h4 className="mt-10 mb-4 font-mono text-xs text-muted uppercase">Ce que j'ai construit</h4>
          <ul className="space-y-3">
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed">
                <span className="mt-2.5 h-1 w-3 shrink-0 rounded-full bg-[var(--p)]" />
                <span className="text-paper/90">{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-line bg-raised p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted">
              Le code source est dans un dépôt privé. Je peux le présenter en détail lors d'un entretien.
            </p>
            <div className="flex shrink-0 gap-2">
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[var(--p)] px-4 py-2 text-sm font-medium text-ink"
                >
                  Visiter le site ↗
                </a>
              )}
              <a
                href={`mailto:${profile.email}?subject=${encodeURIComponent(`Présentation du projet ${project.title}`)}`}
                className="rounded-full border border-line px-4 py-2 text-sm font-medium transition-colors hover:border-paper"
              >
                Demander une présentation
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CaseStudy
