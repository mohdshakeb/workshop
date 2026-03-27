import { FileText } from 'lucide-react'
import useStore from '../../store/useStore'

const MOCK_DOCUMENTS = [
  { name: 'Technical Report', date: '2026-03-19' },
  { name: 'AFA Report', date: '2026-03-20' },
  { name: 'Estimation Document', date: '2026-03-20' },
  { name: 'Test Report', date: '2026-03-25' },
  { name: 'Customer Approval', date: '2026-03-21' },
]

export default function DocumentsTab() {
  const addToast = useStore((s) => s.addToast)

  return (
    <div className="space-y-2">
      {MOCK_DOCUMENTS.map((doc, i) => (
        <div
          key={i}
          className="flex items-center gap-3 bg-card border border-border rounded-lg px-4 py-3"
        >
          <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
            <FileText size={18} className="text-accent" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-navy">{doc.name}</p>
            <p className="text-[11px] text-muted">Uploaded {doc.date}</p>
          </div>
          <button
            onClick={() => addToast({ type: 'info', message: 'Document preview not available in demo' })}
            className="px-3 py-1.5 text-xs font-medium text-accent bg-accent/5 rounded-lg hover:bg-accent/10 transition-colors"
          >
            View
          </button>
        </div>
      ))}
    </div>
  )
}
