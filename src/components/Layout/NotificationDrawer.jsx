import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, AlertCircle, AlertTriangle, CheckCircle, PlusCircle, Package } from 'lucide-react'
import useStore from '../../store/useStore'
import { timeAgo } from '../../utils/time'

const NOTIF_CONFIG = {
  'sla-breach':     { icon: AlertCircle,    border: 'border-error',   iconColor: 'text-error' },
  'sla-warning':    { icon: AlertTriangle,  border: 'border-warning', iconColor: 'text-warning' },
  'stage-complete': { icon: CheckCircle,    border: 'border-success', iconColor: 'text-success' },
  'new-job':        { icon: PlusCircle,     border: 'border-blue-500', iconColor: 'text-blue-500' },
  'parts-delay':    { icon: Package,        border: 'border-accent',  iconColor: 'text-accent' },
}

export default function NotificationDrawer() {
  const isOpen = useStore((s) => s.isNotificationDrawerOpen)
  const closeDrawer = useStore((s) => s.closeNotificationDrawer)
  const notifications = useStore((s) => s.notifications)
  const navigate = useNavigate()

  const handleClick = (notif) => {
    if (notif.jobId) {
      navigate(`/jobs/${notif.jobId}`)
    }
    closeDrawer()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-black/20 z-[49]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full md:w-[360px] bg-card shadow-lg z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <h2 className="font-heading text-lg font-bold text-navy">Notifications</h2>
              <button
                onClick={closeDrawer}
                className="p-1.5 rounded-lg hover:bg-bg transition-colors"
              >
                <X size={18} className="text-muted" />
              </button>
            </div>

            {/* Notification list */}
            <div className="flex-1 overflow-y-auto">
              {notifications.length === 0 ? (
                <p className="text-muted text-sm text-center py-12">No notifications</p>
              ) : (
                notifications.map((notif, i) => {
                  const config = NOTIF_CONFIG[notif.type] || NOTIF_CONFIG['new-job']
                  const Icon = config.icon

                  return (
                    <button
                      key={i}
                      onClick={() => handleClick(notif)}
                      className={`w-full text-left px-5 py-3.5 border-l-[3px] ${config.border} hover:bg-bg transition-colors flex items-start gap-3 border-b border-border`}
                    >
                      <Icon size={16} className={`${config.iconColor} flex-shrink-0 mt-0.5`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-navy leading-snug">{notif.message}</p>
                        <p className="text-[11px] text-muted mt-1">{timeAgo(notif.timestamp)}</p>
                      </div>
                    </button>
                  )
                })
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
