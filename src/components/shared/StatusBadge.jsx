const STATUS_CONFIG = {
  'on-track':    { dot: 'bg-success', text: 'text-success', label: 'On Track' },
  'at-risk':     { dot: 'bg-warning', text: 'text-warning', label: 'At Risk' },
  'breached':    { dot: 'bg-error',   text: 'text-error',   label: 'Breached' },
  'completed':   { dot: 'bg-success', text: 'text-success', label: 'Completed' },
  'in-progress': { dot: 'bg-accent',  text: 'text-accent',  label: 'In Progress' },
  'pending':     { dot: 'bg-muted',   text: 'text-muted',   label: 'Pending' },
  'blocked':     { dot: 'bg-error',   text: 'text-error',   label: 'Blocked' },
  'received':    { dot: 'bg-success', text: 'text-success', label: 'Received' },
  'ordered':     { dot: 'bg-blue-500', text: 'text-blue-500', label: 'Ordered' },
  'delayed':     { dot: 'bg-error',   text: 'text-error',   label: 'Delayed' },
  'low':         { dot: 'bg-muted',   text: 'text-muted',   label: 'Low' },
  'normal':      { dot: 'bg-success', text: 'text-success', label: 'Normal' },
  'high':        { dot: 'bg-warning', text: 'text-warning', label: 'High' },
  'critical':    { dot: 'bg-error',   text: 'text-error',   label: 'Critical' },
}

export default function StatusBadge({ status, label, size = 'sm' }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG['pending']
  const displayLabel = label || config.label

  const dotSize = size === 'xs' ? 'w-1.5 h-1.5' : 'w-2 h-2'
  const textSize = size === 'xs' ? 'text-[10px]' : 'text-xs'

  return (
    <span className={`inline-flex items-center gap-1.5 ${textSize} font-medium`}>
      <span className={`${dotSize} rounded-full ${config.dot} flex-shrink-0`} />
      <span className={config.text}>{displayLabel}</span>
    </span>
  )
}
