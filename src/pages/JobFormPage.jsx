import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import useStore from '../store/useStore'
import InspectionForm from '../components/Forms/InspectionForm'

export default function JobFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const job = useStore((s) => s.jobs.find((j) => j.id === id))
  const advanceStage = useStore((s) => s.advanceStage)
  const addToast = useStore((s) => s.addToast)

  if (!job) {
    return (
      <div className="text-center py-12">
        <p className="text-muted text-lg">Job not found</p>
        <Link to="/" className="text-accent text-sm mt-2 inline-block hover:underline">
          Back to Dashboard
        </Link>
      </div>
    )
  }

  const currentStage = job.stages.find((s) => s.status === 'in-progress')

  const handleSubmit = () => {
    advanceStage(job.id)
    navigate(`/jobs/${job.id}`)
  }

  const handleSaveDraft = () => {
    addToast({ type: 'info', message: 'Draft saved' })
  }

  return (
    <div>
      {/* Back link */}
      <Link
        to={`/jobs/${job.id}`}
        className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-navy transition-colors mb-4"
      >
        <ArrowLeft size={16} />
        Back to Job Detail
      </Link>

      {/* Form header */}
      <div className="bg-card border border-border rounded-lg p-4 mb-4">
        <h2 className="text-lg font-heading font-bold text-navy">
          {currentStage?.name || 'Inspection'} — {job.machineModel} {job.componentType}
        </h2>
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-sm text-muted">
          <span>Job: <span className="font-mono font-medium text-navy">{job.id}</span></span>
          <span>Technician: {job.assignedTechnician}</span>
          <span>Stage {currentStage?.id || '—'}</span>
        </div>
      </div>

      <InspectionForm onSubmit={handleSubmit} onSaveDraft={handleSaveDraft} />
    </div>
  )
}
