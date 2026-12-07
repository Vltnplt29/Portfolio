import { asset } from '../utils/asset'

// Toutes les données des projets sont ici : modifiez ce fichier pour mettre à jour le portfolio.
//
// status     : 'live' (en ligne) | 'dev' (en développement) | 'done' (terminé) | 'archived'
// visibility : 'private' (code non public) | 'public'
// accent     : couleur du projet (lumières de la scène 3D, détails de l'interface)
// image      : capture affichée sur l'écran 3D (format 16:10, 1440x900)
// url        : site en ligne (les dépôts étant privés, il n'y a pas de lien vers le code)

export const featuredProjects = [
  {
    id: 'praxcard',
    title: 'Praxcard',
    tagline: 'Cartes de fidélité digitales dans le Wallet',
    year: '2026',
    role: 'Conception & développement full-stack',
    status: 'live',
    visibility: 'private',
    accent: '#8b5cf6',
    image: asset('/images/praxcard-desktop.png'),
    url: 'https://praxcard.com',
    summary:
      "SaaS B2B qui permet aux commerces de lancer leur programme de fidélité directement dans Apple Wallet et Google Wallet, sans application à télécharger, et de le piloter depuis un tableau de bord.",
    parts: [
      { name: 'API', stack: 'Laravel 11 · PostgreSQL' },
      { name: 'Dashboard enseignes', stack: 'Vue 3 · Tailwind · Chart.js' },
      { name: 'Application client (PWA)', stack: 'Vue 3 · TypeScript · Pinia' },
    ],
    highlights: [
      'Cartes ajoutées en 2 clics dans Apple Wallet et Google Wallet, sans application ni compte à créer',
      'Architecture multi-tenant avec isolation stricte des données par entreprise et contrôle d’accès par rôles',
      'Cartes multi-types (points, timbres, cashback, coupons) et cartes cadeaux à attribution automatique via 12 déclencheurs configurables',
      'Tableaux de bord KPI : métriques clients, ROI des campagnes, analyses de cohorte',
      'Notifications Web Push sans application native, facturation Stripe, outils RGPD (journal d’audit, export de données)',
      'Plus de 100 tests automatisés côté API',
    ],
    stats: [
      { value: '3', label: 'applications' },
      { value: '650+', label: 'commits' },
      { value: '100+', label: 'tests' },
    ],
    tags: ['Vue', 'TypeScript', 'Laravel', 'PostgreSQL', 'Stripe', 'PWA'],
  },
  {
    id: 'panda-wallet',
    title: 'Panda Wallet',
    tagline: 'Wallet crypto non-custodial multichaîne',
    year: '2026',
    role: 'Architecture & développement',
    status: 'dev',
    visibility: 'private',
    accent: '#a3e635',
    image: asset('/images/panda-wallet-cover.png'),
    summary:
      "Monorepo TypeScript qui pose les fondations d'un wallet multichaîne (EVM, Solana) : un moteur isolé, réutilisable, et une extension Chrome qui s'appuie dessus.",
    parts: [
      { name: 'Extension Chrome', stack: 'React · Manifest V3 · Service worker' },
      { name: 'Moteur', stack: 'TypeScript · keyring · vault · adaptateurs EVM / Solana' },
      { name: 'Outillage', stack: 'pnpm · Turborepo · Vitest · CI GitHub Actions' },
    ],
    highlights: [
      'Découpage en paquets à responsabilité unique (keyring, coffre chiffré, sécurité, adaptateurs réseau) avec vérification automatique des frontières de dépendances',
      'Gestion des phrases de récupération BIP39 et dérivation des clés dans le service worker, jamais dans l’interface',
      'Interface séparée du moteur : les composants React n’ont aucun accès aux secrets',
      'Pipeline de validation complet en CI : lint, typecheck, tests, format',
      'Projet en développement et non audité : aucune utilisation avec des fonds réels',
    ],
    stats: [
      { value: '19', label: 'paquets' },
      { value: '100%', label: 'TypeScript' },
      { value: 'CI', label: 'validée' },
    ],
    tags: ['TypeScript', 'React', 'Monorepo', 'Web3', 'Sécurité'],
  },
  {
    id: 'finwise',
    title: 'Finwise',
    tagline: 'Plateforme de formation au trading',
    year: '2025 — 2026',
    role: 'Développement full-stack',
    status: 'live',
    visibility: 'private',
    accent: '#2ef07f',
    image: asset('/images/finwise-desktop.png'),
    url: 'https://finwise.trade',
    summary:
      "Académie de trading en chapitres débloqués par quiz, actualités des marchés mondiaux et calendrier économique de la semaine, avec espace membre et back-office dédié.",
    parts: [
      { name: 'Frontend', stack: 'Vue 3 · Pinia · Tailwind 4' },
      { name: 'API & back-office', stack: 'Laravel 13 · Sanctum · Filament 5' },
    ],
    highlights: [
      'Authentification SPA par cookie de session (Sanctum) et gestion des rôles et permissions',
      'Formules d’abonnement et accès aux fonctionnalités contrôlé par un middleware dédié',
      'Actualités financières et calendrier économique, avec les clés d’API gardées côté serveur',
      'Back-office Filament pour gérer utilisateurs, formules et fonctionnalités',
    ],
    stats: [
      { value: '2', label: 'applications' },
      { value: 'Live', label: 'démo en ligne' },
    ],
    tags: ['Vue', 'Laravel', 'Filament', 'API REST'],
  },
]

export const otherProjects = [
  {
    title: 'CRM sur-mesure',
    context: 'Stage · Mon état des lieux',
    description: 'CRM pour experts immobiliers : analyse des besoins, interface complète, gestion des utilisateurs et automatisation de tâches.',
    year: '2025',
    tags: ['Front-end', 'CRM'],
    status: 'done',
    visibility: 'private',
  },
  {
    title: 'Urbex Chronicles',
    context: 'CMS d’application mobile',
    description: 'MVP réalisé en 12 jours après l’abandon de Strapi. Projet clôturé.',
    year: '2025',
    tags: ['Nuxt', 'Laravel'],
    status: 'archived',
    visibility: 'private',
    url: 'https://tubular-stroopwafel-1c150b.netlify.app/',
    image: asset('/images/urbex-chronicles.png'),
  },
  {
    title: 'CS2 Investment Tracker',
    context: 'Suivi d’investissements en skins',
    description: 'Suivi de la valeur d’un inventaire Counter-Strike 2 dans le temps.',
    year: '2026',
    tags: ['Vue 3', 'Node.js', 'Supabase'],
    status: 'dev',
    visibility: 'private',
  },
  {
    title: 'ToldFx',
    context: 'Indicateur TradingView',
    description: 'Affiche les plus hauts et plus bas des bougies 4h sur une plage horaire choisie.',
    year: '2025',
    tags: ['PineScript'],
    status: 'done',
    visibility: 'private',
  },
  {
    title: 'Tec on Me',
    context: 'Géolocalisation',
    description: 'Trouve les arrêts TEC dans un rayon d’un kilomètre autour de soi.',
    year: '2025',
    tags: ['JavaScript', 'API'],
    status: 'done',
    visibility: 'private',
  },
  {
    title: 'Cadavre exquis',
    context: 'Jeu web',
    description: 'Le jeu d’écriture collaboratif, version navigateur.',
    year: '2025',
    tags: ['JavaScript'],
    status: 'done',
    visibility: 'private',
  },
]

export const statusLabels = {
  live: 'En ligne',
  dev: 'En développement',
  done: 'Terminé',
  archived: 'Archivé',
}

export const prettyUrl = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '')
