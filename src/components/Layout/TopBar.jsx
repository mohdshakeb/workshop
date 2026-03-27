import { useLocation } from 'react-router-dom'
import { Search, Bell, User, Menu } from 'lucide-react'
import useStore from '../../store/useStore'

function getBreadcrumb(pathname) {
  if (pathname === '/') return [{ label: 'Dashboard' }]
  if (pathname === '/jobs') return [{ label: 'Dashboard', to: '/' }, { label: 'All Jobs' }]
  if (pathname === '/jobs/new') return [{ label: 'Dashboard', to: '/' }, { label: 'New Job' }]

  const jobMatch = pathname.match(/^\/jobs\/([^/]+)/)
  if (jobMatch) {
    const crumbs = [{ label: 'Dashboard', to: '/' }, { label: `Job ${jobMatch[1]}` }]
    if (pathname.endsWith('/form')) {
      crumbs.push({ label: 'Inspection Form' })
    }
    return crumbs
  }

  return [{ label: 'Dashboard' }]
}

export default function TopBar() {
  const location = useLocation()
  const crumbs = getBreadcrumb(location.pathname)
  const searchQuery = useStore((s) => s.searchQuery)
  const setSearchQuery = useStore((s) => s.setSearchQuery)
  const toggleNotificationDrawer = useStore((s) => s.toggleNotificationDrawer)
  const toggleSidebar = useStore((s) => s.toggleSidebar)
  const notifications = useStore((s) => s.notifications)

  return (
    <header className="h-14 bg-card border-b border-border flex items-center justify-between px-4 md:px-6">
      {/* Left side: hamburger + breadcrumb */}
      <div className="flex items-center gap-3">
        {/* Hamburger — mobile only */}
        <button
          onClick={toggleSidebar}
          className="p-1.5 rounded-lg hover:bg-bg transition-colors md:hidden"
        >
          <Menu size={20} className="text-navy" />
        </button>

        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-sm">
          {crumbs.map((crumb, i) => (
            <span key={i} className="flex items-center gap-1.5">
              {i > 0 && <span className="text-muted">/</span>}
              {i === crumbs.length - 1 ? (
                <span className="font-medium text-navy">{crumb.label}</span>
              ) : (
                <span className="text-muted hidden md:inline">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3 md:gap-4">
        {/* Search — hidden on mobile */}
        <div className="relative hidden md:block">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="text"
            placeholder="Search jobs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 pr-4 py-1.5 text-sm bg-bg border border-border rounded-lg w-56 focus:outline-none focus:border-accent transition-colors"
          />
        </div>

        {/* Notification bell */}
        <button
          onClick={toggleNotificationDrawer}
          className="relative p-2 rounded-lg hover:bg-bg transition-colors"
        >
          <Bell size={20} className="text-navy" />
          {notifications.length > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-accent text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              {notifications.length > 9 ? '9+' : notifications.length}
            </span>
          )}
        </button>

        {/* User info */}
        <div className="flex items-center gap-3 pl-3 md:pl-4 border-l border-border">
          <div className="hidden md:block">
            <p className="text-sm font-medium text-navy leading-tight">Workshop Admin</p>
            <p className="text-[11px] text-muted leading-tight">Chennai Branch</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
            <User size={16} className="text-accent" />
          </div>
        </div>
      </div>
    </header>
  )
}
