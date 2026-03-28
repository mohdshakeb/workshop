import { useState } from 'react'
import {
  PlayCircle, CheckCircle, Camera, FileText, Edit, AlertTriangle,
  Package, Bell, ShieldCheck, RefreshCw
} from 'lucide-react'
import useStore from '../../store/useStore'
import StatusBadge from '../shared/StatusBadge'
import { timeAgo, formatShortDate, formatDuration } from '../../utils/time'

const AUDIT_ICONS = {
  'stage-start': PlayCircle,
  'stage-complete': CheckCircle,
  'photo': Camera,
  'form-submit': FileText,
  'field-edit': Edit,
  'system': AlertTriangle,
  'parts': Package,
  'approval': ShieldCheck,
  'priority-change': RefreshCw,
}

const AUDIT_COLORS = {
  'stage-start': 'text-blue-500',
  'stage-complete': 'text-success',
  'photo': 'text-muted',
  'form-submit': 'text-accent',
  'field-edit': 'text-warning',
  'system': 'text-error',
  'parts': 'text-blue-500',
  'approval': 'text-success',
  'priority-change': 'text-warning',
}

const FILTERS = ['All', 'Stage changes', 'Edits']

export default function TimelineTab({ job }) {
  const [filter, setFilter] = useState('All')
  const advanceStage = useStore((s) => s.advanceStage)
  const currentStage = job.stages.find((s) => s.status === 'in-progress')

  const filteredLog = job.auditLog
    .slice()
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .filter((entry) => {
      if (filter === 'All') return true
      if (filter === 'Stage changes') return entry.type === 'stage-start' || entry.type === 'stage-complete'
      if (filter === 'Edits') return entry.type === 'field-edit' || entry.type === 'form-submit'
      return true
    })

  const handleAdvance = () => {
    if (window.confirm(`Complete "${currentStage?.name}" and move to next stage?`)) {
      advanceStage(job.id)
    }
  }

  return (
    <div>
      {/* Filter bar */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between mb-4">
        <div className="flex gap-1.5">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                filter === f
                  ? 'bg-accent text-white'
                  : 'bg-bg text-muted hover:text-navy'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {currentStage && (
          <button
            onClick={handleAdvance}
            className="px-4 py-2 bg-accent text-white text-sm font-medium rounded-lg hover:bg-accent-light transition-colors"
          >
            Complete {currentStage.name} →
          </button>
        )}
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />

        <div className="space-y-0.5">
          {filteredLog.map((entry, i) => {
            const Icon = AUDIT_ICONS[entry.type] || Bell
            const colorClass = AUDIT_COLORS[entry.type] || 'text-muted'
            const isStageEntry = entry.type === 'stage-start' || entry.type === 'stage-complete'

            // Calculate duration for stage-complete entries
            let duration = null
            if (entry.type === 'stage-complete') {
              const stageName = entry.action.replace('Stage completed: ', '')
              const matchedStage = job.stages.find(s => s.name === stageName)
              if (matchedStage?.startedAt && matchedStage?.completedAt) {
                duration = formatDuration(matchedStage.startedAt, matchedStage.completedAt)
              }
            }

            return (
              <div
                key={i}
                className={`relative flex items-start gap-3 ${
                  isStageEntry ? 'py-3 pl-0' : 'py-2 pl-4'
                }`}
              >
                {/* Icon dot */}
                <div
                  className={`relative z-10 flex-shrink-0 ${
                    isStageEntry ? 'w-8 h-8' : 'w-6 h-6 ml-1'
                  } rounded-full bg-card border border-border flex items-center justify-center`}
                >
                  <Icon size={isStageEntry ? 14 : 11} className={colorClass} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <p className={`${isStageEntry ? 'text-sm font-medium text-navy' : 'text-xs text-navy/80'}`}>
                    {entry.action}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[11px] text-muted">{entry.user}</span>
                    {entry.role && entry.role !== 'System' && (
                      <span className="text-[10px] bg-navy/5 text-navy/60 px-1.5 py-0.5 rounded">
                        {entry.role}
                      </span>
                    )}
                    <span className="text-[10px] text-muted" title={formatShortDate(entry.timestamp)}>
                      {timeAgo(entry.timestamp)}
                    </span>
                    {duration && (
                      <span className="text-[10px] font-medium text-accent bg-accent/10 px-1.5 py-0.5 rounded">
                        {duration}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
