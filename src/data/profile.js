import { asset } from '../utils/asset'

export const profile = {
  name: 'Valentin Philippart',
  role: 'Développeur full-stack',
  location: 'Ham-sur-Heure, Belgique',
  email: 'vltnplt@gmail.com',
  phone: '+32 476 08 33 78',
  phoneHref: 'tel:+32476083378',
  linkedin: 'https://www.linkedin.com/in/valentin-philippart/',
  github: 'https://github.com/Vltnplt29',
  cv: asset('/images/CV-Dev-2026.pdf'),
  available: true,
}

export const skills = [
  { group: 'Front-end', items: ['Vue 3', 'Nuxt', 'React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Pinia', 'PWA'] },
  { group: 'Back-end', items: ['Laravel', 'PHP', 'Node.js', 'Express', 'PostgreSQL', 'Supabase', 'API REST'] },
  { group: 'Outils', items: ['Git', 'GitHub Actions', 'Vite', 'pnpm', 'Turborepo', 'Vitest', 'Filament'] },
  { group: 'Autres', items: ['PineScript', 'Stripe', 'Web Push', 'Web3 (EVM, Solana)'] },
]

export const experiences = [
  {
    period: '2026',
    role: 'Projets full-stack',
    place: 'Indépendant',
    description: 'Conception et développement de Praxcard, Panda Wallet et Finwise, du modèle de données à l’interface.',
  },
  {
    period: '2025',
    role: 'Stage développeur front-end · 40 jours',
    place: 'Mon état des lieux',
    description: 'CRM sur-mesure pour des experts immobiliers : recueil des besoins, développement de l’interface, gestion des utilisateurs, automatisations.',
  },
  {
    period: '2025',
    role: 'Formation développeur front-end',
    place: 'Cepegra',
    description: 'Applications web modernes, gestion de projet, travail en équipe et bonnes pratiques professionnelles.',
  },
  {
    period: '2023 — 2024',
    role: 'Bachelier développeur d’applications comptables',
    place: 'HELHa, Montignies-sur-Sambre',
    description: 'Développement d’applications de gestion et de comptabilité.',
  },
  {
    period: '2021 — 2023',
    role: 'Ingénieur de gestion',
    place: 'Warocqué, Mons',
    description: 'Formation en gestion et management.',
  },
]
