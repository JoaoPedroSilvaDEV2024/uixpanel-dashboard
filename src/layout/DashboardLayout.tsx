import { Link, useLocation } from 'react-router-dom'
import Header from '../components/Header'

export default function DashboardLayout({ children }: any) {
  const location = useLocation()

  const isActive = (path: string) => location.pathname === path

  return (
    <div className="d-flex">

      {/* Sidebar */}
      <aside className="p-3 vh-100 text-white" style={{ width: '250px' }}>
        <h4>UIXPanel</h4>

        <ul className="list-unstyled mt-4">

          <li className={`mb-2 ${isActive('/') ? 'active' : ''}`}>
            <Link to="/" className="nav-link text-white">Dashboard</Link>
          </li>

        </ul>
      </aside>

      {/* Conteúdo */}
      <main className="flex-grow-1 p-4">
        <Header />
        {children}
      </main>

    </div>
  )
}