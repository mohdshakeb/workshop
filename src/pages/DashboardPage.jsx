import KPIStrip from '../components/Dashboard/KPIStrip'
import PipelineBoard from '../components/Dashboard/PipelineBoard'

export default function DashboardPage() {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-heading font-bold text-navy">Workshop Command Center</h2>
        <p className="text-sm text-muted mt-0.5">Real-time overview of all workshop operations</p>
      </div>
      <KPIStrip />
      <PipelineBoard />
    </div>
  )
}
