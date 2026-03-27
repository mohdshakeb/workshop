import { TrendingUp, Clock, CheckCircle, Wrench } from 'lucide-react'
import useStore from '../../store/useStore'
import ProgressRing from '../shared/ProgressRing'

export default function KPIStrip() {
  const jobs = useStore((s) => s.jobs)

  const activeJobs = jobs.filter((j) => j.currentStage < 14).length
  const avgTat = jobs.length > 0
    ? (jobs.reduce((sum, j) => sum + j.tatDays, 0) / jobs.length).toFixed(1)
    : 0
  const onTimeRate = jobs.length > 0
    ? Math.round((jobs.filter((j) => j.slaStatus !== 'breached').length / jobs.length) * 100)
    : 0
  const bayUtilization = 82 // Mock

  const cards = [
    {
      label: 'Active Jobs',
      value: activeJobs,
      target: null,
      icon: Wrench,
      color: 'var(--color-accent)',
      ring: null,
    },
    {
      label: 'Avg TAT',
      value: `${avgTat}d`,
      target: 'Target: ≤14 days',
      icon: Clock,
      color: 'var(--color-warning)',
      ring: null,
    },
    {
      label: 'On-Time Rate',
      value: `${onTimeRate}%`,
      target: 'Target: ≥85%',
      icon: CheckCircle,
      color: onTimeRate >= 85 ? 'var(--color-success)' : 'var(--color-warning)',
      ring: onTimeRate,
    },
    {
      label: 'Bay Utilization',
      value: `${bayUtilization}%`,
      target: 'Target: ≥80%',
      icon: TrendingUp,
      color: 'var(--color-success)',
      ring: bayUtilization,
    },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6">
      {cards.map((card) => (
        <div
          key={card.label}
          className="bg-card rounded-lg p-4 shadow-sm border border-border flex items-center gap-4"
        >
          {card.ring != null ? (
            <div className="relative flex-shrink-0">
              <ProgressRing value={card.ring} size={52} strokeWidth={4} color={card.color} />
              <span
                className="absolute inset-0 flex items-center justify-center text-xs font-mono font-bold"
                style={{ color: card.color }}
              >
                {card.ring}
              </span>
            </div>
          ) : (
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: `${card.color}15` }}
            >
              <card.icon size={20} style={{ color: card.color }} />
            </div>
          )}
          <div>
            <p className="text-2xl font-mono font-bold text-navy">{card.value}</p>
            <p className="text-xs text-muted font-medium">{card.label}</p>
            {card.target && (
              <p className="text-[10px] text-muted/60 mt-0.5">{card.target}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
