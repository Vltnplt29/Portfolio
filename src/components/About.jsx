import { profile, skills, experiences } from '../data/profile'
import { asset } from '../utils/asset'

const About = () => {
  return (
    <section id="parcours" className="border-t border-line bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-16 lg:grid-cols-12">
          {/* Présentation */}
          <div className="reveal lg:col-span-5">
            <p className="font-mono text-xs text-accent uppercase">Parcours</p>
            <h2 className="mt-4 text-5xl font-medium tracking-tight sm:text-6xl">
              Du code
              <br />
              <span className="font-serif font-normal italic">au produit.</span>
            </h2>

            <div className="mt-10 flex items-center gap-4">
              <img
                src={asset("/images/photo-profil.png")}
                alt={`Portrait de ${profile.name}`}
                className="h-16 w-16 rounded-full border border-line object-cover grayscale"
              />
              <div>
                <div className="font-medium">{profile.name}</div>
                <div className="text-sm text-muted">{profile.location}</div>
              </div>
            </div>

            <div className="mt-8 space-y-4 leading-relaxed text-muted">
              <p>
                Formé à la gestion puis au développement, j'aime comprendre le métier avant d'écrire
                la première ligne. C'est ce qui m'a permis de livrer un CRM sur-mesure pendant mon
                stage chez <span className="text-paper">Mon état des lieux</span>, puis de concevoir
                seul des plateformes complètes comme Praxcard.
              </p>
              <p>
                J'attache de l'importance à l'architecture, à la sécurité des données et à des
                interfaces claires. Je cherche aujourd'hui une équipe où mettre ça à profit.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={profile.cv}
                download
                className="rounded-full bg-paper px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-accent"
              >
                Télécharger le CV
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-line px-5 py-2.5 text-sm font-medium transition-colors hover:border-paper"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          {/* Expérience + compétences */}
          <div className="lg:col-span-7">
            <ol className="reveal">
              {experiences.map((exp) => (
                <li
                  key={exp.role}
                  className="grid gap-1 border-b border-line py-6 first:pt-0 sm:grid-cols-[7rem_1fr] sm:gap-6"
                >
                  <span className="font-mono text-xs text-muted sm:pt-1">{exp.period}</span>
                  <div>
                    <h3 className="font-medium">{exp.role}</h3>
                    <p className="text-sm text-accent/80">{exp.place}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{exp.description}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="reveal mt-14 grid gap-8 sm:grid-cols-2">
              {skills.map((group) => (
                <div key={group.group}>
                  <h3 className="mb-3 font-mono text-xs text-muted uppercase">{group.group}</h3>
                  <ul className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li key={item} className="rounded-md border border-line bg-ink px-2.5 py-1 text-sm">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
