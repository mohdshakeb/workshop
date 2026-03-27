import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { User } from 'lucide-react'
import StatusBadge from '../shared/StatusBadge'
import { timeAgo } from '../../utils/time'

export default function JobCard({ job }) {
  const currentStage = job.stages.find((s) => s.id === job.currentStage)
  const daysInStage = currentStage?.startedAt
    ? Math.max(0, Math.round((Date.now() - new Date(currentStage.startedAt).getTime()) / 86400000))
    : 0

  return (
    <Link to={`/jobs/${job.id}`}>
      <motion.div
        layout
        whileHover={{ y: -2 }}
        transition={{ duration: 0.15 }}
        className="bg-card rounded-lg p-3 shadow-sm border border-border hover:border-accent/30 cursor-pointer transition-colors mb-2"
      >
        {/* Job ID + SLA */}
        <div className="flex items-center justify-between mb-1.5">
          <span className="font-mono text-xs font-bold text-navy">{job.id}</span>
          <StatusBadge status={job.slaStatus} size="xs" />
        </div>

        {/* Component + Model */}
        <p className="text-[11px] text-muted truncate">
          {job.componentType} — {job.machineModel}
        </p>

        {/* Customer */}
        <p className="text-xs font-medium text-navy mt-1 truncate">{job.customerName}</p>

        {/* Footer: technician + days */}
        <div className="flex items-center justify-between mt-2 pt-2 border-t border-border">
          <div className="flex items-center gap-1.5">
            <div className="w-5 h-5 rounded-full bg-navy/10 flex items-center justify-center">
              <User size={10} className="text-navy/60" />
            </div>
            <span className="text-[10px] text-muted truncate max-w-[80px]">
              {job.assignedTechnician}
            </span>
          </div>
          <span className="text-[10px] font-mono text-muted">{daysInStage}d</span>
        </div>
      </motion.div>
    </Link>
  )
}
