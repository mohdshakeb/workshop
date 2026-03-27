import { CheckCircle } from 'lucide-react'
import StatusBadge from '../shared/StatusBadge'

export default function PartsTab({ job }) {
  const { parts } = job
  const received = parts.filter((p) => p.status === 'received').length
  const total = parts.length
  const percent = total > 0 ? Math.round((received / total) * 100) : 0
  const allReceived = total > 0 && received === total

  if (total === 0) {
    return <p className="text-sm text-muted text-center py-8">No parts tracked for this job</p>
  }

  return (
    <div>
      {/* Summary bar */}
      <div className="bg-card border border-border rounded-lg p-4 mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-navy">
            {received} of {total} parts received ({percent}%)
          </span>
          {allReceived && (
            <span className="flex items-center gap-1.5 text-sm text-success font-medium">
              <CheckCircle size={16} />
              Ready for Assembly
            </span>
          )}
        </div>
        <div className="w-full h-2 bg-bg rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${percent}%`,
              backgroundColor: allReceived ? 'var(--color-success)' : 'var(--color-accent)',
            }}
          />
        </div>
      </div>

      {/* Parts table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-bg border-b border-border text-xs text-muted uppercase tracking-wider">
              <th className="px-4 py-2.5 text-left font-medium">Part No</th>
              <th className="px-4 py-2.5 text-left font-medium">Part Name</th>
              <th className="px-4 py-2.5 text-center font-medium">Qty</th>
              <th className="px-4 py-2.5 text-left font-medium">Status</th>
              <th className="px-4 py-2.5 text-left font-medium">ETA</th>
            </tr>
          </thead>
          <tbody>
            {parts.map((part, i) => (
              <tr
                key={i}
                className="border-b border-border last:border-0 hover:bg-bg/50 transition-colors"
              >
                <td className="px-4 py-3 font-mono text-xs font-medium text-navy">{part.partNo}</td>
                <td className="px-4 py-3 text-navy">{part.name}</td>
                <td className="px-4 py-3 text-center font-mono">{part.qty}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={part.status} />
                </td>
                <td className="px-4 py-3 text-xs text-muted">
                  {part.eta || '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
