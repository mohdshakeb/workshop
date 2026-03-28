import { TrendingUp, Clock, CheckCircle, Wrench } from 'lucide-react'
import useStore from '../../store/useStore'

export default function KPIStrip() {
  const jobs = useStore((s) => s.jobs)

  const activeJobs = jobs.filter((j) => j.currentStage < 14).length
  const totalJobs = jobs.length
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
      target: `Total this month: ${totalJobs}`,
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
          className="bg-card rounded-lg p-4 shadow-sm border border-border"
        >
          {/* Header: Label (top left) + Icon (top right) */}
          <div className="flex items-start justify-between mb-3">
            <p className="text-xs text-muted font-semibold uppercase tracking-wide">
              {card.label}
            </p>
            <card.icon
              size={32}
              className="text-muted/40 flex-shrink-0"
              strokeWidth={1.5}
            />
          </div>

          {/* Body: Count + Progress/Target */}
          {card.ring != null ? (
            <div className="flex flex-col md:flex-row md:items-baseline md:gap-3">
              <p className="text-3xl font-mono font-bold text-navy">{card.value}</p>
              <div className="w-full md:flex-1 md:max-w-[140px] mt-2 md:mt-0">
                <div className="h-1.5 bg-muted/20 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${card.ring}%`,
                      backgroundColor: card.color
                    }}
                  />
                </div>
                {card.target && (
                  <p className="text-xs text-muted/80 mt-1">{card.target}</p>
                )}
              </div>
            </div>
          ) : (
            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between md:gap-2">
              <p className="text-3xl font-mono font-bold text-navy">{card.value}</p>
              {card.target && (
                <p className="text-xs text-muted/80 mt-1 md:mt-0">{card.target}</p>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
