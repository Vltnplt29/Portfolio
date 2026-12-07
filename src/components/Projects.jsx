import { lazy, Suspense, useCallback, useRef, useState } from 'react'
import { featuredProjects, prettyUrl } from '../data/projects'
import { useInView } from '../hooks/useInView'
import { StatusBadge, PrivateBadge } from './projects/Badges'
import CaseStudy from './projects/CaseStudy'
import OtherProjects from './projects/OtherProjects'

const ShowcaseScene = lazy(() => import('../three/ShowcaseScene'))

const Projects = () => {
  const [active, setActive] = useState(0)
  const [openId, setOpenId] = useState(null)
  const stage = useRef(null)
  const dragStart = useRef(null)
  const running = useInView(stage, '100px')

  const total = featuredProjects.length
  const go = useCallback((i) => setActive(((i % total) + total) % total), [total])
  const project = featuredProjects[active]
  const openProject = featuredProjects.find((p) => p.id === openId)
  const closeCase = useCallback(() => setOpenId(null), [])

  // Glisser à gauche / droite pour changer de projet
  const onPointerDown = (e) => (dragStart.current = e.clientX)
  const onPointerUp = (e) => {
    if (dragStart.current === null) return
    const dx = e.clientX - dragStart.current
    dragStart.current = null
    if (Math.abs(dx) > 60) go(active + (dx < 0 ? 1 : -1))
  }

  return (
    <section id="projets" className="relative py-24 sm:py-32" style={{ '--p': project.accent }}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="reveal grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <p className="font-mono text-xs text-accent uppercase">Travaux sélectionnés</p>
            <h2 className="mt-4 text-5xl font-medium tracking-tight sm:text-7xl">
              Projets <span className="font-serif font-normal italic">en ligne.</span>
            </h2>
          </div>
          <p className="max-w-md leading-relaxed text-muted md:justify-self-end">
            Des produits que j'ai conçus et développés de bout en bout. Le code est dans des dépôts
            privés : cliquez sur un écran pour l'étude de cas, ou visitez directement les sites.
          </p>
        </div>
      </div>

      {/* Scène 3D */}
      <div
        ref={stage}
        className="relative mt-10 h-[58svh] min-h-[380px] touch-pan-y outline-none select-none sm:h-[72svh] sm:min-h-[520px]"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(active + 1)
          if (e.key === 'ArrowLeft') go(active - 1)
          if (e.key === 'Enter') setOpenId(project.id)
        }}
        tabIndex={0}
        role="region"
        aria-roledescription="carrousel"
        aria-label={`Projet ${active + 1} sur ${total} : ${project.title}`}
      >
        <Suspense fallback={<div className="grid h-full place-items-center font-mono text-xs text-muted">Chargement de la scène…</div>}>
          <ShowcaseScene
            projects={featuredProjects}
            active={active}
            onSelect={go}
            onOpen={(i) => setOpenId(featuredProjects[i].id)}
            eventSource={stage}
            running={running && !openId}
          />
        </Suspense>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-ink to-transparent" />
      </div>

      {/* Infos du projet actif */}
      <div className="relative mx-auto -mt-16 max-w-6xl px-5 sm:-mt-28 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div key={project.id} className="swap-in">
            <div className="flex items-center gap-3 font-mono text-xs text-muted">
              <span className="text-[var(--p)]">{String(active + 1).padStart(2, '0')}</span>
              <span className="h-px w-10 bg-line" />
              <span>{String(total).padStart(2, '0')}</span>
              <span className="ml-3">{project.year}</span>
            </div>
            <h3 className="mt-4 text-[clamp(3rem,9vw,6.5rem)] leading-[0.9] font-medium tracking-[-0.045em]">
              {project.title}
            </h3>
            <p className="mt-3 font-serif text-2xl text-muted italic sm:text-3xl">{project.tagline}</p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <StatusBadge status={project.status} />
              {project.visibility === 'private' && <PrivateBadge />}
              {project.tags.slice(0, 4).map((tag) => (
                <span key={tag} className="rounded-md bg-raised px-2 py-1 font-mono text-[11px] text-muted">
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-[var(--p)] px-6 py-3 font-medium text-ink transition-transform hover:-translate-y-0.5"
                >
                  {prettyUrl(project.url)}
                  <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                </a>
              )}
              <button
                onClick={() => setOpenId(project.id)}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-ink/60 px-6 py-3 font-medium backdrop-blur transition-colors hover:border-paper"
              >
                Étude de cas →
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex gap-2">
              {featuredProjects.map((p, i) => (
                <button
                  key={p.id}
                  onClick={() => go(i)}
                  aria-label={`Voir ${p.title}`}
                  className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? 'w-10 bg-[var(--p)]' : 'w-4 bg-line hover:bg-muted'}`}
                />
              ))}
            </div>
            <button
              onClick={() => go(active - 1)}
              aria-label="Projet précédent"
              className="grid h-12 w-12 place-items-center rounded-full border border-line transition-colors hover:border-paper hover:bg-raised"
            >
              ←
            </button>
            <button
              onClick={() => go(active + 1)}
              aria-label="Projet suivant"
              className="grid h-12 w-12 place-items-center rounded-full border border-line transition-colors hover:border-paper hover:bg-raised"
            >
              →
            </button>
          </div>
        </div>
      </div>

      <OtherProjects />

      {openProject && <CaseStudy project={openProject} onClose={closeCase} />}
    </section>
  )
}

export default Projects
