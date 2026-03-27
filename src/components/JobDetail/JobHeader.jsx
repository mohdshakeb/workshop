import { User } from 'lucide-react'
import StatusBadge from '../shared/StatusBadge'
import QRCodeDisplay from './QRCodeDisplay'

export default function JobHeader({ job }) {
  const partsReceived = job.parts.filter((p) => p.status === 'received').length
  const partsTotal = job.parts.length
  const partsPercent = partsTotal > 0 ? Math.round((partsReceived / partsTotal) * 100) : 0

  return (
    <div className="bg-card rounded-lg border border-border p-5 mb-4">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 md:gap-6">
        {/* Left: ID + component info */}
        <div className="flex-1">
          <div className="flex items-center gap-2 md:gap-3 mb-2 flex-wrap">
            <h1 className="text-xl md:text-2xl font-mono font-bold text-navy">{job.id}</h1>
            <span className="text-xs font-medium bg-navy/5 text-navy px-2.5 py-1 rounded-lg">
              {job.componentType}
            </span>
            <StatusBadge status={job.priority} />
          </div>
          <p className="text-sm text-muted">
            {job.machineModel} &middot; SN: {job.serialNumber}
          </p>
        </div>

        {/* Middle: customer + tech */}
        <div className="flex-1">
          <p className="text-sm font-medium text-navy">{job.customerName}</p>
          <p className="text-xs text-muted mt-1">Branch: {job.branchCode}</p>
          <div className="flex items-center gap-1.5 mt-2">
            <div className="w-5 h-5 rounded-full bg-navy/10 flex items-center justify-center">
              <User size={10} className="text-navy/60" />
            </div>
            <span className="text-xs text-muted">{job.assignedTechnician}</span>
          </div>
        </div>

        {/* Right: QR + SLA */}
        <div className="flex flex-row md:flex-col items-center md:items-end gap-2">
          <StatusBadge status={job.slaStatus} />
          <QRCodeDisplay value={job.id} size={72} />
        </div>
      </div>

      {/* Metric pills */}
      <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t border-border">
        <div className="flex items-center gap-2 bg-bg rounded-lg px-3 py-1.5">
          <span className="text-[11px] text-muted">TAT:</span>
          <span className={`text-sm font-mono font-bold ${
            job.tatDays > job.targetTatDays ? 'text-error' : 'text-navy'
          }`}>
            {job.tatDays}/{job.targetTatDays} days
          </span>
        </div>
        {partsTotal > 0 && (
          <div className="flex items-center gap-2 bg-bg rounded-lg px-3 py-1.5">
            <span className="text-[11px] text-muted">Parts:</span>
            <span className={`text-sm font-mono font-bold ${
              partsPercent === 100 ? 'text-success' : 'text-navy'
            }`}>
              {partsPercent}% received
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
