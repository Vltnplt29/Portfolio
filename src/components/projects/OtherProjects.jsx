import { useRef } from 'react'
import { otherProjects } from '../../data/projects'
import { StatusBadge } from './Badges'

// Carte qui s'incline en 3D en suivant la souris, avec un reflet lumineux
const TiltCard = ({ children, href }) => {
  const ref = useRef(null)

  const onMove = (e) => {
    const el = ref.current
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    el.style.setProperty('--rx', `${(0.5 - y) * 14}deg`)
    el.style.setProperty('--ry', `${(x - 0.5) * 18}deg`)
    el.style.setProperty('--mx', `${x * 100}%`)
    el.style.setProperty('--my', `${y * 100}%`)
  }
  const onLeave = () => {
    ref.current.style.setProperty('--rx', '0deg')
    ref.current.style.setProperty('--ry', '0deg')
  }

  const Tag = href ? 'a' : 'div'
  return (
    <div className="[perspective:1000px]">
      <Tag
        ref={ref}
        {...(href && { href, target: '_blank', rel: 'noopener noreferrer' })}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="tilt-card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface p-6"
      >
        <div className="tilt-glare pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="relative flex h-full flex-col [transform:translateZ(40px)]">{children}</div>
      </Tag>
    </div>
  )
}

const OtherProjects = () => (
  <div className="mx-auto max-w-6xl px-5 pt-28 sm:px-8">
    <div className="reveal mb-10 flex items-end justify-between gap-6">
      <h3 className="text-4xl font-medium tracking-tight sm:text-5xl">
        Et aussi<span className="font-serif font-normal text-accent italic">…</span>
      </h3>
      <span className="font-mono text-xs text-muted">{otherProjects.length} projets</span>
    </div>

    <div className="reveal grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {otherProjects.map((project) => (
        <TiltCard key={project.title} href={project.url}>
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-muted">{project.year}</span>
            <StatusBadge status={project.status} />
          </div>
          <h4 className="mt-8 text-2xl font-medium tracking-tight">
            {project.title}
            {project.url && <span className="ml-2 text-muted transition-colors group-hover:text-accent">↗</span>}
          </h4>
          <p className="text-sm text-accent/80">{project.context}</p>
          <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>
          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span key={tag} className="rounded-md bg-raised px-2 py-1 font-mono text-[11px] text-muted">
                {tag}
              </span>
            ))}
          </div>
        </TiltCard>
      ))}
    </div>
  </div>
)

export default OtherProjects
