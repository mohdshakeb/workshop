import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, CheckCircle, Printer } from 'lucide-react'
import useStore from '../store/useStore'
import GateEntryForm from '../components/JobCreation/GateEntryForm'
import QRCodeDisplay from '../components/JobDetail/QRCodeDisplay'

export default function NewJobPage() {
  const [createdJobId, setCreatedJobId] = useState(null)
  const [formData, setFormData] = useState(null)
  const createJob = useStore((s) => s.createJob)
  const addToast = useStore((s) => s.addToast)
  const navigate = useNavigate()

  const handleSubmit = (data) => {
    const newId = createJob(data)
    setFormData(data)
    setCreatedJobId(newId)
  }

  const handlePrint = () => {
    addToast({ type: 'info', message: 'Print dialog would open in production' })
  }

  if (createdJobId) {
    return (
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="max-w-lg mx-auto mt-8"
      >
        <div className="bg-card border border-border rounded-lg p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={32} className="text-success" />
          </div>
          <h2 className="text-xl font-heading font-bold text-navy mb-1">Job Created</h2>
          <p className="font-mono text-2xl font-bold text-accent mb-6">{createdJobId}</p>

          <div className="flex justify-center mb-6">
            <QRCodeDisplay value={createdJobId} size={160} />
          </div>

          {formData && (
            <div className="text-sm text-muted mb-6">
              <p>{formData.machineModel} {formData.componentType}</p>
              <p>{formData.customerName}</p>
            </div>
          )}

          <div className="flex gap-3 justify-center">
            <button
              onClick={handlePrint}
              className="px-5 py-2.5 text-sm font-medium border border-border rounded-lg hover:bg-bg transition-colors flex items-center gap-2"
            >
              <Printer size={16} />
              Print Job Card
            </button>
            <button
              onClick={() => navigate(`/jobs/${createdJobId}`)}
              className="px-5 py-2.5 text-sm font-medium bg-accent text-white rounded-lg hover:bg-accent-light transition-colors"
            >
              Go to Job Details →
            </button>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <div className="max-w-2xl">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-navy transition-colors mb-4"
      >
        <ArrowLeft size={16} />
        Back to Dashboard
      </Link>

      <div className="mb-4">
        <h2 className="text-xl font-heading font-bold text-navy">New Job — Digital Gate Entry</h2>
        <p className="text-sm text-muted mt-0.5">Register a new component entering the workshop</p>
      </div>

      <GateEntryForm onSubmit={handleSubmit} />
    </div>
  )
}
