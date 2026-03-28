import { useState, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { PlusCircle, ChevronUp, ChevronDown, AlertCircle } from 'lucide-react'
import useStore from '../store/useStore'
import { STAGES, PHASES } from '../data/constants'
import StatusBadge from '../components/shared/StatusBadge'

const FILTER_PILLS = [
  { id: 'all', label: 'All' },
  ...PHASES.map((p) => ({ id: p.name, label: p.name, stageIds: p.stageIds })),
  { id: 'at-risk', label: 'At Risk', sla: 'at-risk' },
  { id: 'breached', label: 'Breached', sla: 'breached' },
]

export default function AllJobsPage() {
  const jobs = useStore((s) => s.jobs)
  const searchQuery = useStore((s) => s.searchQuery)
  const navigate = useNavigate()

  const [activeFilter, setActiveFilter] = useState('all')
  const [sortField, setSortField] = useState('id')
  const [sortDir, setSortDir] = useState('asc')

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortField(field)
      setSortDir('asc')
    }
  }

  const filteredJobs = useMemo(() => {
    let result = [...jobs]

    // Search filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        (j) =>
          j.id.toLowerCase().includes(q) ||
          j.customerName.toLowerCase().includes(q) ||
          j.componentType.toLowerCase().includes(q) ||
          j.machineModel.toLowerCase().includes(q)
      )
    }

    // Phase/SLA filter
    if (activeFilter !== 'all') {
      const pill = FILTER_PILLS.find((p) => p.id === activeFilter)
      if (pill?.stageIds) {
        result = result.filter((j) => pill.stageIds.includes(j.currentStage))
      } else if (pill?.sla) {
        result = result.filter((j) => j.slaStatus === pill.sla)
      }
    }

    // Sort
    result.sort((a, b) => {
      let aVal, bVal
      switch (sortField) {
        case 'id': aVal = a.id; bVal = b.id; break
        case 'component': aVal = a.componentType; bVal = b.componentType; break
        case 'customer': aVal = a.customerName; bVal = b.customerName; break
        case 'stage': aVal = a.currentStage; bVal = b.currentStage; break
        case 'sla': aVal = a.slaStatus; bVal = b.slaStatus; break
        case 'technician': aVal = a.assignedTechnician; bVal = b.assignedTechnician; break
        case 'tat': aVal = a.tatDays; bVal = b.tatDays; break
        case 'priority':
          const order = { critical: 0, high: 1, normal: 2, low: 3 }
          aVal = order[a.priority] ?? 4; bVal = order[b.priority] ?? 4; break
        default: aVal = a.id; bVal = b.id
      }
      if (typeof aVal === 'string') {
        return sortDir === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal)
      }
      return sortDir === 'asc' ? aVal - bVal : bVal - aVal
    })

    return result
  }, [jobs, searchQuery, activeFilter, sortField, sortDir])

  const SortIcon = ({ field }) => {
    if (sortField !== field) return null
    return sortDir === 'asc'
      ? <ChevronUp size={12} className="inline ml-0.5" />
      : <ChevronDown size={12} className="inline ml-0.5" />
  }

  const columns = [
    { id: 'id', label: 'Job ID' },
    { id: 'component', label: 'Component' },
    { id: 'customer', label: 'Customer' },
    { id: 'stage', label: 'Stage' },
    { id: 'sla', label: 'SLA Status' },
    { id: 'technician', label: 'Technician' },
    { id: 'tat', label: 'TAT' },
    { id: 'priority', label: 'Priority' },
  ]

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-heading font-bold text-navy">All Jobs</h2>
          <p className="text-sm text-muted mt-0.5">{filteredJobs.length} jobs</p>
        </div>
        <Link
          to="/jobs/new"
          className="flex items-center gap-2 px-4 py-2 bg-accent text-white text-sm font-medium rounded-lg hover:bg-accent-light transition-colors"
        >
          <PlusCircle size={16} />
          New Job
        </Link>
      </div>

      {/* Filter pills */}
      <div className="flex gap-1.5 mb-4 flex-wrap">
        {FILTER_PILLS.map((pill) => (
          <button
            key={pill.id}
            onClick={() => setActiveFilter(pill.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
              activeFilter === pill.id
                ? 'bg-accent text-white'
                : 'bg-card text-muted border border-border hover:text-navy'
            }`}
          >
            {pill.label}
          </button>
        ))}
      </div>

      {/* Table — desktop */}
      <div className="hidden md:block bg-card border border-border rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-bg border-b border-border">
              {columns.map((col) => (
                <th
                  key={col.id}
                  onClick={() => handleSort(col.id)}
                  className="px-4 py-2.5 text-left text-xs font-medium text-muted uppercase tracking-wider cursor-pointer hover:text-navy transition-colors select-none"
                >
                  {col.label}
                  <SortIcon field={col.id} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredJobs.map((job) => {
              const stageName = STAGES.find((s) => s.id === job.currentStage)?.name || '—'
              const needsApproval = job.stages.some(
                (s) => s.formStatus === 'pending' || s.formStatus === 'on-hold'
              )
              return (
                <tr
                  key={job.id}
                  onClick={() => navigate(needsApproval ? `/jobs/${job.id}?tab=forms` : `/jobs/${job.id}`)}
                  className="border-b border-border last:border-0 hover:bg-bg/50 cursor-pointer transition-colors"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-xs font-bold text-navy">{job.id}</span>
                      {needsApproval && (
                        <AlertCircle size={13} className="text-warning" />
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-navy">{job.componentType}</span>
                    <span className="text-muted ml-1.5 text-xs">— {job.machineModel}</span>
                  </td>
                  <td className="px-4 py-3 text-navy">{job.customerName}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-mono bg-navy/5 text-navy/60 w-5 h-5 rounded flex items-center justify-center">
                        {job.currentStage}
                      </span>
                      <span className="text-xs text-navy">{stageName}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3"><StatusBadge status={job.slaStatus} /></td>
                  <td className="px-4 py-3 text-xs text-muted">{job.assignedTechnician}</td>
                  <td className="px-4 py-3">
                    <span className={`font-mono text-xs font-medium ${
                      job.tatDays > job.targetTatDays ? 'text-error' : 'text-navy'
                    }`}>
                      {job.tatDays}/{job.targetTatDays}d
                    </span>
                  </td>
                  <td className="px-4 py-3"><StatusBadge status={job.priority} /></td>
                </tr>
              )
            })}
            {filteredJobs.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-12 text-center text-muted">
                  No jobs match your filters
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Card list — mobile */}
      <div className="md:hidden space-y-2">
        {filteredJobs.map((job) => {
          const stageName = STAGES.find((s) => s.id === job.currentStage)?.name || '—'
          const needsApproval = job.stages.some(
            (s) => s.formStatus === 'pending' || s.formStatus === 'on-hold'
          )
          return (
            <div
              key={job.id}
              onClick={() => navigate(needsApproval ? `/jobs/${job.id}?tab=forms` : `/jobs/${job.id}`)}
              className={`bg-card border rounded-lg p-3 cursor-pointer active:bg-bg/50 transition-colors ${
                needsApproval ? 'border-warning/40' : 'border-border'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-xs font-bold text-navy">{job.id}</span>
                  {needsApproval && <AlertCircle size={12} className="text-warning" />}
                </div>
                <StatusBadge status={job.slaStatus} size="xs" />
              </div>
              <p className="text-sm text-navy">{job.componentType} — {job.machineModel}</p>
              <p className="text-xs text-muted mt-0.5">{job.customerName}</p>
              <div className="flex items-center justify-between mt-2 pt-2 border-t border-border">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-mono bg-navy/5 text-navy/60 w-5 h-5 rounded flex items-center justify-center">
                    {job.currentStage}
                  </span>
                  <span className="text-[11px] text-muted">{stageName}</span>
                </div>
                <span className={`font-mono text-xs font-medium ${
                  job.tatDays > job.targetTatDays ? 'text-error' : 'text-navy'
                }`}>
                  {job.tatDays}/{job.targetTatDays}d
                </span>
              </div>
            </div>
          )
        })}
        {filteredJobs.length === 0 && (
          <p className="px-4 py-12 text-center text-muted">No jobs match your filters</p>
        )}
      </div>
    </div>
  )
}
