import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ChevronDown, ChevronRight, CheckCircle, XCircle, FileText,
  Camera, ShieldCheck, PauseCircle, Clock,
} from 'lucide-react'
import useStore from '../../store/useStore'

const CHECKLIST_FIELDS = [
  { id: 'casing_intact', label: 'External casing intact' },
  { id: 'no_oil_leak', label: 'No visible oil leak' },
  { id: 'bolts_present', label: 'All mounting bolts present' },
  { id: 'labels_readable', label: 'Labels/tags readable' },
]

const COMPONENT_FIELDS = [
  { id: 'cylinder_head', label: 'Cylinder Head' },
  { id: 'turbocharger', label: 'Turbocharger present' },
  { id: 'oil_pan', label: 'Oil Pan' },
  { id: 'wiring_harness', label: 'Wiring Harness intact' },
]

const PHOTO_FIELDS = [
  { id: 'photo_front', label: 'Front View' },
  { id: 'photo_left', label: 'Left Side' },
  { id: 'photo_damage', label: 'Damage Close-up' },
]

function conditionColor(value) {
  if (value === 'Good' || value === 'Yes') return 'text-success'
  if (value === 'Fair') return 'text-warning'
  return 'text-error'
}

function StatusBadge({ formStatus }) {
  if (formStatus === 'approved') {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-success bg-success/10 px-2 py-0.5 rounded-full">
        <ShieldCheck size={10} />
        Approved
      </span>
    )
  }
  if (formStatus === 'pending') {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-accent bg-accent/10 px-2 py-0.5 rounded-full">
        <Clock size={10} />
        Pending Approval
      </span>
    )
  }
  if (formStatus === 'on-hold') {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-error bg-error/10 px-2 py-0.5 rounded-full">
        <PauseCircle size={10} />
        On Hold
      </span>
    )
  }
  return <span className="text-[11px] text-muted">Completed</span>
}

function CompletedFormView({ formData }) {
  const fd = formData
  if (!fd || Object.keys(fd).length === 0) {
    return (
      <div className="flex items-center gap-2 text-xs">
        <FileText size={12} className="text-muted" />
        <span className="text-muted">Checklist completed — all items passed</span>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* General Condition */}
      <div>
        <h4 className="text-[11px] font-semibold text-navy/60 uppercase tracking-wider mb-2">General Condition</h4>
        <div className="space-y-1.5">
          {CHECKLIST_FIELDS.map((field) => (
            <div key={field.id} className="flex items-center gap-2 text-xs">
              {fd[field.id]
                ? <CheckCircle size={13} className="text-success flex-shrink-0" />
                : <XCircle size={13} className="text-error flex-shrink-0" />
              }
              <span className={fd[field.id] ? 'text-navy' : 'text-error'}>{field.label}</span>
            </div>
          ))}
        </div>
        {fd.general_remarks && (
          <div className="mt-2 px-3 py-2 bg-navy/5 rounded text-xs text-navy/70 italic">
            {fd.general_remarks}
          </div>
        )}
      </div>

      {/* Component Verification */}
      <div>
        <h4 className="text-[11px] font-semibold text-navy/60 uppercase tracking-wider mb-2">Component Verification</h4>
        <div className="grid grid-cols-2 gap-2">
          {COMPONENT_FIELDS.map((field) => (
            <div key={field.id} className="flex items-center justify-between text-xs bg-navy/5 px-3 py-1.5 rounded">
              <span className="text-navy/70">{field.label}</span>
              <span className={`font-medium ${conditionColor(fd[field.id])}`}>{fd[field.id] || '—'}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Photo Evidence */}
      <div>
        <h4 className="text-[11px] font-semibold text-navy/60 uppercase tracking-wider mb-2">Photo Evidence</h4>
        <div className="flex gap-2">
          {PHOTO_FIELDS.map((field) => (
            <div
              key={field.id}
              className={`w-20 h-14 rounded-lg flex flex-col items-center justify-center text-[10px] border ${
                fd[field.id]
                  ? 'bg-success/5 border-success/20 text-success'
                  : 'bg-navy/5 border-border text-muted'
              }`}
            >
              <Camera size={12} />
              <span className="mt-0.5">{fd[field.id] ? field.label : 'Not taken'}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Sign-off */}
      <div className="flex items-center gap-4 text-xs text-muted pt-1 border-t border-border">
        {fd.supervisor && <span>Supervisor: <span className="text-navy font-medium">{fd.supervisor}</span></span>}
        {fd.submittedBy && <span>Submitted by: <span className="text-navy font-medium">{fd.submittedBy}</span></span>}
      </div>
    </div>
  )
}

function ApprovalActions({ job, stage }) {
  const [showHoldInput, setShowHoldInput] = useState(false)
  const [holdReason, setHoldReason] = useState('')
  const approveForm = useStore((s) => s.approveForm)
  const holdForm = useStore((s) => s.holdForm)

  const handleApprove = () => {
    approveForm(job.id, stage.id)
  }

  const handleHold = () => {
    if (!holdReason.trim()) return
    holdForm(job.id, stage.id, holdReason.trim())
    setShowHoldInput(false)
    setHoldReason('')
  }

  return (
    <div className="mt-3 pt-3 border-t border-border">
      {stage.formStatus === 'on-hold' && stage.holdReason && (
        <div className="flex items-start gap-2 mb-3 px-3 py-2 bg-error/5 border border-error/15 rounded-lg">
          <PauseCircle size={14} className="text-error flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-medium text-error">Hold Reason</p>
            <p className="text-xs text-navy/70 mt-0.5">{stage.holdReason}</p>
          </div>
        </div>
      )}

      <div className="flex items-center gap-2">
        <button
          onClick={handleApprove}
          className="px-4 py-1.5 text-xs font-medium text-white bg-success rounded-lg hover:bg-success/90 transition-colors"
        >
          {stage.formStatus === 'on-hold' ? 'Mark Completed' : 'Approve'}
        </button>

        {stage.formStatus !== 'on-hold' && !showHoldInput && (
          <button
            onClick={() => setShowHoldInput(true)}
            className="px-4 py-1.5 text-xs font-medium text-error bg-error/10 rounded-lg hover:bg-error/20 transition-colors"
          >
            Hold
          </button>
        )}
      </div>

      {showHoldInput && (
        <div className="mt-2 flex gap-2">
          <input
            type="text"
            value={holdReason}
            onChange={(e) => setHoldReason(e.target.value)}
            placeholder="Reason for hold..."
            className="flex-1 px-3 py-1.5 text-xs border border-border rounded-lg focus:outline-none focus:ring-1 focus:ring-accent"
            autoFocus
          />
          <button
            onClick={handleHold}
            disabled={!holdReason.trim()}
            className="px-3 py-1.5 text-xs font-medium text-white bg-error rounded-lg hover:bg-error/90 transition-colors disabled:opacity-40"
          >
            Confirm
          </button>
          <button
            onClick={() => { setShowHoldInput(false); setHoldReason('') }}
            className="px-3 py-1.5 text-xs text-muted hover:text-navy transition-colors"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  )
}

export default function FormsTab({ job }) {
  const [expanded, setExpanded] = useState({})

  // Priority: pending/on-hold forms first, then in-progress stage
  const pendingStage = job.stages.find((s) => s.status === 'completed' && (s.formStatus === 'pending' || s.formStatus === 'on-hold'))
  const inProgressStage = job.stages.find((s) => s.status === 'in-progress')
  const activeStage = pendingStage || inProgressStage
  const isPendingReview = !!pendingStage

  const completedStages = job.stages.filter((s) => s.status === 'completed')

  const toggle = (stageId) => {
    setExpanded((prev) => ({ ...prev, [stageId]: !prev[stageId] }))
  }

  const handleReviewClick = () => {
    if (pendingStage) {
      setExpanded((prev) => ({ ...prev, [pendingStage.id]: true }))
      // Scroll to the stage after a brief delay to allow expansion animation
      setTimeout(() => {
        const element = document.getElementById(`form-stage-${pendingStage.id}`)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 100)
    }
  }

  return (
    <div>
      {/* Active form link */}
      {activeStage && (
        <div className={`rounded-lg p-4 mb-4 ${
          isPendingReview
            ? 'bg-warning/5 border border-warning/20'
            : 'bg-accent/5 border border-accent/20'
        }`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-navy">
                Active: {activeStage.name} Form
              </p>
              <p className="text-xs text-muted mt-0.5">
                {isPendingReview
                  ? 'Review and approve the submitted checklist'
                  : 'Fill the inspection checklist for the current stage'}
              </p>
            </div>
            {isPendingReview ? (
              <button
                onClick={handleReviewClick}
                className="px-4 py-2 bg-warning text-white text-sm font-medium rounded-lg hover:bg-warning/90 transition-colors"
              >
                Review →
              </button>
            ) : (
              <Link
                to={`/jobs/${job.id}/form`}
                className="px-4 py-2 bg-accent text-white text-sm font-medium rounded-lg hover:bg-accent-light transition-colors"
              >
                Fill Form →
              </Link>
            )}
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
            const needsAction = stage.formStatus === 'pending' || stage.formStatus === 'on-hold'

            return (
              <div
                id={`form-stage-${stage.id}`}
                key={stage.id}
                className={`border rounded-lg overflow-hidden ${
                  needsAction ? 'border-accent/30 bg-accent/[0.02]' : 'border-border'
                }`}
              >
                <button
                  onClick={() => toggle(stage.id)}
                  className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-bg transition-colors"
                >
                  {isOpen ? (
                    <ChevronDown size={16} className="text-muted" />
                  ) : (
                    <ChevronRight size={16} className="text-muted" />
                  )}
                  {stage.formStatus === 'pending' ? (
                    <Clock size={16} className="text-warning" />
                  ) : stage.formStatus === 'on-hold' ? (
                    <PauseCircle size={16} className="text-error" />
                  ) : (
                    <CheckCircle size={16} className="text-success" />
                  )}
                  <span className="text-sm font-medium text-navy">{stage.name}</span>
                  <span className="ml-auto">
                    <StatusBadge formStatus={stage.formStatus} />
                  </span>
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 border-t border-border bg-bg/50">
                    <div className="pt-3">
                      <CompletedFormView formData={stage.formData} />
                      {needsAction && <ApprovalActions job={job} stage={stage} />}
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
