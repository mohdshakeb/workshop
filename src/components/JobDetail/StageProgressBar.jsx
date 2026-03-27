import { motion } from 'framer-motion'
import { Check, X } from 'lucide-react'
import { STAGES } from '../../data/constants'

export default function StageProgressBar({ stages }) {
  return (
    <div className="bg-card rounded-lg border border-border p-4 mb-6 overflow-x-auto">
      <div className="flex items-start min-w-[700px]">
        {STAGES.map((stage, i) => {
          const jobStage = stages.find((s) => s.id === stage.id)
          const status = jobStage?.status || 'pending'
          const isLast = i === STAGES.length - 1

          return (
            <div key={stage.id} className="flex-1 flex flex-col items-center relative">
              {/* Connector line */}
              {!isLast && (
                <div
                  className={`absolute top-3 left-1/2 w-full h-0.5 ${
                    status === 'completed' ? 'bg-success' : 'bg-border'
                  }`}
                />
              )}

              {/* Dot */}
              <div className="relative z-10">
                {status === 'completed' && (
                  <div className="w-6 h-6 rounded-full bg-success flex items-center justify-center">
                    <Check size={12} className="text-white" strokeWidth={3} />
                  </div>
                )}
                {status === 'in-progress' && (
                  <motion.div
                    animate={{ scale: [1, 1.25, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-7 h-7 rounded-full bg-accent flex items-center justify-center shadow-sm"
                  >
                    <div className="w-2.5 h-2.5 rounded-full bg-white" />
                  </motion.div>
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
                  status === 'in-progress'
                    ? 'text-accent font-bold'
                    : status === 'completed'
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
