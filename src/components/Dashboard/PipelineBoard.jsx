import { useMemo } from 'react'
import * as LucideIcons from 'lucide-react'
import useStore from '../../store/useStore'
import { STAGES, PHASES } from '../../data/constants'
import JobCard from './JobCard'

function StageSubHeader({ stage, jobCount }) {
  const Icon = LucideIcons[stage.icon] || LucideIcons.Circle

  return (
    <div className="flex items-center gap-1.5 mb-1.5 mt-3 first:mt-0">
      <Icon size={12} className="text-muted flex-shrink-0" />
      <span className="text-[11px] font-medium text-muted truncate">{stage.name}</span>
      {jobCount > 0 && (
        <span className="text-[10px] font-mono bg-navy/5 text-navy px-1.5 py-0.5 rounded-full ml-auto">
          {jobCount}
        </span>
      )}
    </div>
  )
}

export default function PipelineBoard() {
  const jobs = useStore((s) => s.jobs)

  const pipelineData = useMemo(() => {
    return PHASES.map((phase) => {
      const stages = phase.stageIds.map((sid) => {
        const stage = STAGES.find((s) => s.id === sid)
        const stageJobs = jobs.filter((j) => j.currentStage === sid)
        return { ...stage, jobs: stageJobs }
      })
      const totalJobs = stages.reduce((sum, s) => sum + s.jobs.length, 0)
      return { ...phase, stages, totalJobs }
    })
  }, [jobs])

  return (
    <div className="flex overflow-x-auto pb-2 md:pb-0 md:grid md:grid-cols-5 gap-3">
      {pipelineData.map((phase) => (
        <div key={phase.name} className="min-w-[260px] md:min-w-0 bg-bg rounded-lg border border-border overflow-hidden flex-shrink-0 md:flex-shrink-1">
          {/* Phase header */}
          <div className="bg-card px-3 py-2.5 border-b border-border flex items-center justify-between">
            <h3 className="text-xs font-heading font-bold text-navy uppercase tracking-wide">
              {phase.name}
            </h3>
            <span className="text-[10px] font-mono bg-accent/10 text-accent px-2 py-0.5 rounded-full font-bold">
              {phase.totalJobs}
            </span>
          </div>

          {/* Stages with jobs */}
          <div className="p-2 min-h-[200px]">
            {phase.stages.map((stage) => (
              <div key={stage.id}>
                <StageSubHeader stage={stage} jobCount={stage.jobs.length} />
                {stage.jobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            ))}

            {phase.totalJobs === 0 && (
              <p className="text-[11px] text-muted/50 text-center py-8">No active jobs</p>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
