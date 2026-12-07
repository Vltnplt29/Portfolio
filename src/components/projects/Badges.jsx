import { statusLabels } from '../../data/projects'

const base =
  'inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] tracking-wide text-muted uppercase backdrop-blur'

export const StatusBadge = ({ status }) => (
  <span className={base}>
    <span
      className={`h-1.5 w-1.5 rounded-full ${
        status === 'live' ? 'dot-live bg-accent' : status === 'dev' ? 'bg-amber-400' : 'bg-muted'
      }`}
    />
    {statusLabels[status]}
  </span>
)

export const PrivateBadge = () => (
  <span className={base}>
    <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
    Dépôt privé
  </span>
)

