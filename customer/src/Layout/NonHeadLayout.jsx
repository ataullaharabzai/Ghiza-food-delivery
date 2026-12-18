import { Outlet } from 'react-router-dom'
import Footer from '../components/Footer'

function NonHeadLayout() {
  return (
    <div>
        <Outlet />
        <Footer />
    </div>
  )
}

export default NonHeadLayout