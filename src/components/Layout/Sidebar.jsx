import { NavLink } from 'react-router-dom'
import { LayoutDashboard, List, PlusCircle, X } from 'lucide-react'
import useStore from '../../store/useStore'

const NAV_ITEMS = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/jobs', icon: List, label: 'All Jobs' },
]

export default function Sidebar() {
  const isSidebarOpen = useStore((s) => s.isSidebarOpen)
  const closeSidebar = useStore((s) => s.closeSidebar)

  const handleNavClick = () => {
    // Close sidebar on mobile after navigation
    closeSidebar()
  }

  return (
    <>
      {/* Mobile backdrop */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-[39] md:hidden"
          onClick={closeSidebar}
        />
      )}

      <aside
        className={`w-60 bg-navy text-white flex flex-col h-screen fixed left-0 top-0 z-40 transition-transform duration-200 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0`}
      >
        {/* Logo */}
        <div className="px-5 py-5 border-b border-white/10 flex items-center justify-between">
          <div>
            <h1 className="font-heading text-lg font-bold tracking-tight">
              GMMCO <span className="text-accent">Workshop</span>
            </h1>
            <p className="text-[11px] text-white/40 mt-0.5">Platform</p>
          </div>
          <button
            onClick={closeSidebar}
            className="p-1.5 rounded-lg hover:bg-white/10 transition-colors md:hidden"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 px-3 space-y-1">
          {NAV_ITEMS.map(({ to, icon: Icon, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={handleNavClick}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-white/10 text-white border-l-2 border-accent -ml-0.5 pl-[10px]'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* New Job CTA */}
        <div className="px-3 py-4 border-t border-white/10">
          <NavLink
            to="/jobs/new"
            onClick={handleNavClick}
            className="flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-accent hover:bg-accent/90 text-white text-sm font-medium rounded-lg transition-colors"
          >
            <PlusCircle size={18} />
            New Job
          </NavLink>
        </div>
      </aside>
    </>
  )
}
