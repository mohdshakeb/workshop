import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import TopBar from './TopBar'
import NotificationDrawer from './NotificationDrawer'
import ToastContainer from '../shared/Toast'

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-bg">
      <Sidebar />
      <div className="md:ml-60 flex flex-col min-h-screen">
        <TopBar />
        <main className="flex-1 p-4 md:p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
      <NotificationDrawer />
      <ToastContainer />
    </div>
  )
}
