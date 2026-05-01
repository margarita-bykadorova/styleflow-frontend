import { Outlet } from "react-router-dom"
import Header from "../../components/Header"

export default function HomeLayout() {
  return (
    <div className="site-wrapper">
      <Header variant="home" />
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  )
}
