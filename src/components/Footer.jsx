import { profile } from '../data/profile'

const Footer = () => (
  <footer className="border-t border-line">
    <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-10 text-sm text-muted sm:flex-row sm:items-center sm:px-8">
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <nav className="flex gap-6">
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
          GitHub
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
          LinkedIn
        </a>
        <a href={`mailto:${profile.email}`} className="hover:text-paper">
          Email
        </a>
        <a href="#accueil" className="hover:text-paper">
          Haut de page ↑
        </a>
      </nav>
    </div>
  </footer>
)

export default Footer
