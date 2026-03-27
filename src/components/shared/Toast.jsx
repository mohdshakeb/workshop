import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, AlertTriangle, XCircle, Info, X } from 'lucide-react'
import useStore from '../../store/useStore'

const TOAST_ICONS = {
  success: CheckCircle,
  warning: AlertTriangle,
  error: XCircle,
  info: Info,
}

const TOAST_COLORS = {
  success: 'border-success text-success',
  warning: 'border-warning text-warning',
  error: 'border-error text-error',
  info: 'border-blue-500 text-blue-500',
}

function ToastItem({ toast }) {
  const removeToast = useStore((s) => s.removeToast)
  const Icon = TOAST_ICONS[toast.type] || Info

  useEffect(() => {
    const timer = setTimeout(() => removeToast(toast.id), 4000)
    return () => clearTimeout(timer)
  }, [toast.id, removeToast])

  return (
    <motion.div
      initial={{ opacity: 0, x: 40, y: -8 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      exit={{ opacity: 0, x: 40 }}
      transition={{ duration: 0.2 }}
      className={`bg-card border-l-4 ${TOAST_COLORS[toast.type]} rounded-lg shadow-sm px-4 py-3 flex items-start gap-3 min-w-[320px] max-w-[420px]`}
    >
      <Icon size={18} className="flex-shrink-0 mt-0.5" />
      <p className="text-sm text-navy flex-1">{toast.message}</p>
      <button
        onClick={() => removeToast(toast.id)}
        className="text-muted hover:text-navy flex-shrink-0"
      >
        <X size={14} />
      </button>
    </motion.div>
  )
}

export default function ToastContainer() {
  const toasts = useStore((s) => s.toasts)

  return (
    <div className="fixed top-4 right-4 z-[60] flex flex-col gap-2">
      <AnimatePresence>
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} />
        ))}
      </AnimatePresence>
    </div>
  )
}
