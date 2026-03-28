import { motion } from 'framer-motion'
import { Check, X, Clock, Pause } from 'lucide-react'
import { STAGES } from '../../data/constants'

export default function StageProgressBar({ stages }) {
  // Check if any completed stage has a pending/on-hold form
  // If so, the in-progress stage after it should look "waiting" not "active"
  const hasPendingForm = stages.some(
    (s) => s.status === 'completed' && (s.formStatus === 'pending' || s.formStatus === 'on-hold')
  )

  return (
    <div className="bg-card rounded-lg border border-border p-4 mb-6 overflow-x-auto">
      <div className="flex items-start min-w-[700px]">
        {STAGES.map((stage, i) => {
          const jobStage = stages.find((s) => s.id === stage.id)
          const status = jobStage?.status || 'pending'
          const formStatus = jobStage?.formStatus
          const isLast = i === STAGES.length - 1

          // Visual state: completed but form not approved
          const isAwaitingApproval = status === 'completed' && formStatus === 'pending'
          const isOnHold = status === 'completed' && formStatus === 'on-hold'
          const isFullyCompleted = status === 'completed' && !isAwaitingApproval && !isOnHold

          // In-progress stage should look "waiting" if a prior form is pending/on-hold
          const isWaiting = status === 'in-progress' && hasPendingForm

          // Connector line color
          const connectorDone = isFullyCompleted

          return (
            <div key={stage.id} className="flex-1 flex flex-col items-center relative">
              {/* Connector line */}
              {!isLast && (
                <div
                  className={`absolute top-3 left-1/2 w-full h-0.5 ${
                    connectorDone ? 'bg-success' : 'bg-border'
                  }`}
                />
              )}

              {/* Dot */}
              <div className="relative z-10">
                {isAwaitingApproval && (
                  <div className="w-6 h-6 rounded-full bg-warning flex items-center justify-center">
                    <Clock size={12} className="text-white" strokeWidth={3} />
                  </div>
                )}
                {isOnHold && (
                  <div className="w-6 h-6 rounded-full bg-error flex items-center justify-center">
                    <Pause size={12} className="text-white" strokeWidth={3} />
                  </div>
                )}
                {isFullyCompleted && (
                  <div className="w-6 h-6 rounded-full bg-success flex items-center justify-center">
                    <Check size={12} className="text-white" strokeWidth={3} />
                  </div>
                )}
                {status === 'in-progress' && !isWaiting && (
                  <motion.div
                    animate={{ scale: [1, 1.25, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-7 h-7 rounded-full bg-accent flex items-center justify-center shadow-sm"
                  >
                    <div className="w-2.5 h-2.5 rounded-full bg-white" />
                  </motion.div>
                )}
                {isWaiting && (
                  <div className="w-6 h-6 rounded-full border-2 border-border bg-card" />
                )}
                {status === 'blocked' && (
                  <div className="w-6 h-6 rounded-full bg-error flex items-center justify-center">
                    <X size={12} className="text-white" strokeWidth={3} />
                  </div>
                )}
                {status === 'pending' && (
                  <div className="w-6 h-6 rounded-full border-2 border-border bg-card" />
                )}
              </div>

              {/* Label */}
              <p
                className={`text-[9px] mt-1.5 text-center leading-tight max-w-[60px] ${
                  isAwaitingApproval
                    ? 'text-warning font-medium'
                    : isOnHold
                      ? 'text-error font-medium'
                      : status === 'in-progress' && !isWaiting
                        ? 'text-accent font-bold'
                        : isFullyCompleted
                          ? 'text-success font-medium'
                          : 'text-muted'
                }`}
                title={stage.name}
              >
                {stage.name}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
