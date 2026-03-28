import { useState, useMemo } from 'react'
import { useParams, Link, useSearchParams } from 'react-router-dom'
import { ArrowLeft, AlertCircle } from 'lucide-react'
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
  const [searchParams] = useSearchParams()
  const job = useStore((s) => s.jobs.find((j) => j.id === id))

  const initialTab = searchParams.get('tab') || 'timeline'
  const [activeTab, setActiveTab] = useState(
    TABS.some((t) => t.id === initialTab) ? initialTab : 'timeline'
  )

  const pendingStages = useMemo(() => {
    if (!job) return []
    return job.stages.filter(
      (s) => s.formStatus === 'pending' || s.formStatus === 'on-hold'
    )
  }, [job])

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

      {/* Approval alert banner */}
      {pendingStages.length > 0 && activeTab !== 'forms' && (
        <button
          onClick={() => setActiveTab('forms')}
          className="w-full flex items-center gap-3 bg-warning/10 border border-warning/20 rounded-lg px-4 py-3 mb-4 text-left hover:bg-warning/15 transition-colors"
        >
          <AlertCircle size={18} className="text-warning flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-navy">
              {pendingStages.length === 1 ? '1 form needs attention' : `${pendingStages.length} forms need attention`}
            </p>
            <p className="text-xs text-muted mt-0.5">
              {pendingStages.map((s) => s.name).join(', ')} — {pendingStages.some((s) => s.formStatus === 'on-hold') ? 'on hold' : 'pending approval'}
            </p>
          </div>
          <span className="text-xs font-medium text-warning whitespace-nowrap">Review →</span>
        </button>
      )}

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
            <span className="relative z-10 flex items-center gap-1.5">
              {tab.label}
              {tab.id === 'forms' && pendingStages.length > 0 && (
                <span className="w-2 h-2 rounded-full bg-warning" />
              )}
            </span>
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
