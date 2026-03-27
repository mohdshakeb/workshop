import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import useStore from '../store/useStore'
import JobHeader from '../components/JobDetail/JobHeader'
import StageProgressBar from '../components/JobDetail/StageProgressBar'
import TimelineTab from '../components/JobDetail/TimelineTab'
import FormsTab from '../components/JobDetail/FormsTab'
import PartsTab from '../components/JobDetail/PartsTab'
import DocumentsTab from '../components/JobDetail/DocumentsTab'

const TABS = [
  { id: 'timeline', label: 'Activity Log' },
  { id: 'forms', label: 'Forms' },
  { id: 'parts', label: 'Parts' },
  { id: 'documents', label: 'Documents' },
]

export default function JobDetailPage() {
  const { id } = useParams()
  const job = useStore((s) => s.jobs.find((j) => j.id === id))
  const [activeTab, setActiveTab] = useState('timeline')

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

  return (
    <div>
      {/* Back link */}
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-navy transition-colors mb-4"
      >
        <ArrowLeft size={16} />
        Back to Dashboard
      </Link>

      <JobHeader job={job} />
      <StageProgressBar stages={job.stages} />

      {/* Tab bar */}
      <div className="flex gap-1 bg-card border border-border rounded-lg p-1 mb-4 overflow-x-auto">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`relative px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap flex-shrink-0 ${
              activeTab === tab.id
                ? 'text-accent'
                : 'text-muted hover:text-navy'
            }`}
          >
            {tab.label}
            {activeTab === tab.id && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-accent/5 rounded-md"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.15 }}
        >
          {activeTab === 'timeline' && <TimelineTab job={job} />}
          {activeTab === 'forms' && <FormsTab job={job} />}
          {activeTab === 'parts' && <PartsTab job={job} />}
          {activeTab === 'documents' && <DocumentsTab />}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
