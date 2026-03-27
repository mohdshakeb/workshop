import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, ChevronRight, CheckCircle, FileText } from 'lucide-react'

export default function FormsTab({ job }) {
  const [expanded, setExpanded] = useState({})
  const currentStage = job.stages.find((s) => s.status === 'in-progress')
  const completedStages = job.stages.filter((s) => s.status === 'completed')

  const toggle = (stageId) => {
    setExpanded((prev) => ({ ...prev, [stageId]: !prev[stageId] }))
  }

  return (
    <div>
      {/* Current stage form link */}
      {currentStage && (
        <div className="bg-accent/5 border border-accent/20 rounded-lg p-4 mb-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-navy">
                Active: {currentStage.name} Form
              </p>
              <p className="text-xs text-muted mt-0.5">
                Fill the inspection checklist for the current stage
              </p>
            </div>
            <Link
              to={`/jobs/${job.id}/form`}
              className="px-4 py-2 bg-accent text-white text-sm font-medium rounded-lg hover:bg-accent-light transition-colors"
            >
              Fill Form →
            </Link>
          </div>
        </div>
      )}

      {/* Completed stage forms (accordion) */}
      {completedStages.length === 0 ? (
        <p className="text-sm text-muted text-center py-8">No completed forms yet</p>
      ) : (
        <div className="space-y-2">
          {completedStages.map((stage) => {
            const isOpen = expanded[stage.id]

            return (
              <div key={stage.id} className="border border-border rounded-lg overflow-hidden">
                <button
                  onClick={() => toggle(stage.id)}
                  className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-bg transition-colors"
                >
                  {isOpen ? (
                    <ChevronDown size={16} className="text-muted" />
                  ) : (
                    <ChevronRight size={16} className="text-muted" />
                  )}
                  <CheckCircle size={16} className="text-success" />
                  <span className="text-sm font-medium text-navy">{stage.name}</span>
                  <span className="text-[11px] text-muted ml-auto">Completed</span>
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 border-t border-border bg-bg/50">
                    <div className="pt-3 space-y-2">
                      {/* Mock form data display */}
                      <div className="flex items-center gap-2 text-xs">
                        <FileText size={12} className="text-muted" />
                        <span className="text-muted">Checklist completed — all items passed</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-muted">Technician: {stage.technician}</span>
                      </div>
                      {stage.photos?.length > 0 && (
                        <div className="flex gap-2 mt-2">
                          {stage.photos.map((p, i) => (
                            <div
                              key={i}
                              className="w-16 h-16 bg-navy/5 rounded-lg flex items-center justify-center text-[10px] text-muted"
                            >
                              Photo {i + 1}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
