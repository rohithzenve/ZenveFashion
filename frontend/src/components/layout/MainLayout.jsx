import { Outlet } from 'react-router-dom'
import Topbar from './Topbar'
import Footer from './Footer'
import ScrollToTop from './ScrollToTop'

function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Topbar />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}

export default MainLayout