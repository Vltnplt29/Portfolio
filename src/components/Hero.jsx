import { lazy, Suspense, useRef } from 'react'
import { profile } from '../data/profile'
import { useInView } from '../hooks/useInView'

const HeroScene = lazy(() => import('../three/HeroScene'))

const stack = ['Vue 3', 'Laravel', 'TypeScript', 'React', 'PostgreSQL', 'Nuxt', 'Tailwind', 'Node.js', 'Pinia', 'Filament', 'Three.js', 'Turborepo', 'PWA']

const stats = [
  { value: '3', label: 'produits full-stack' },
  { value: '600+', label: 'contributions en 2026' },
  { value: '2', label: 'sites en production' },
  { value: '15+', label: 'dépôts privés' },
]

const Hero = () => {
  const section = useRef(null)
  const active = useInView(section)

  return (
    <>
      <section id="accueil" ref={section} className="relative h-[100svh] min-h-[620px] overflow-hidden">
        <div className="absolute inset-0">
          <Suspense fallback={null}>
            <HeroScene eventSource={section} active={active} />
          </Suspense>
        </div>

        <h1 className="sr-only">
          {profile.name}, {profile.role}
        </h1>

        {/* Calque d'interface par-dessus la 3D */}
        <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-between px-5 pt-28 pb-10 sm:px-8 sm:pt-32">
          <div className="hero-in flex flex-wrap items-center justify-between gap-4">
            {profile.available && (
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-ink/50 py-1.5 pr-4 pl-3 text-sm text-paper/80 backdrop-blur">
                <span className="dot-live h-2 w-2 rounded-full bg-accent" />
                Disponible pour un poste ou une mission
              </div>
            )}
            <span className="hidden font-mono text-xs text-muted uppercase sm:block">Belgique · {new Date().getFullYear()}</span>
          </div>

          <div className="hero-in grid gap-8 [animation-delay:200ms] md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="font-mono text-xs text-accent uppercase">{profile.role}</p>
              <p className="mt-3 max-w-md text-lg leading-relaxed text-paper/80 sm:text-xl">
                Je conçois des applications web{' '}
                <span className="font-serif text-2xl text-paper italic">de bout en bout</span>, de l'API
                Laravel à l'interface Vue ou React.
              </p>
            </div>
            <div className="pointer-events-auto flex flex-wrap gap-3">
              <a
                href="#projets"
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-ink transition-transform hover:-translate-y-0.5"
              >
                Voir les projets
                <span className="transition-transform group-hover:translate-y-0.5">↓</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center rounded-full border border-white/15 bg-ink/50 px-6 py-3 font-medium backdrop-blur transition-colors hover:border-paper"
              >
                Me contacter
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="relative border-y border-line">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 sm:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`reveal flex flex-col-reverse px-5 py-7 sm:px-8 ${i % 2 === 1 ? 'border-l border-line' : ''} ${i === 2 ? 'sm:border-l' : ''} ${i > 1 ? 'border-t border-line sm:border-t-0' : ''}`}
            >
              <dt className="mt-1 text-sm text-muted">{stat.label}</dt>
              <dd className="text-4xl font-medium tracking-tight">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="overflow-hidden border-b border-line py-4 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        <div className="animate-marquee flex w-max gap-10 font-mono text-sm text-muted">
          {[...stack, ...stack].map((item, i) => (
            <span key={i} className="flex items-center gap-10">
              {item}
              <span className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>
    </>
  )
}

export default Hero
