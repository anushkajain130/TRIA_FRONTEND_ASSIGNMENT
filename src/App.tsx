import { Outlet, Link } from 'react-router-dom'
import { ThemeToggle } from '@/components/ThemeToggle'

export default function App() {
  return (
    <div>
      <nav className="app-shell-nav">
        <div className="app-shell-inner" style={{ display: 'flex', alignItems: 'center', gap: 16, justifyContent: 'space-between' }}>
          <Link to="/" style={{ fontWeight: 700, letterSpacing: 0.2, color: 'var(--text)' }}>
            Tria Contacts
          </Link>
          <ThemeToggle />
        </div>
      </nav>
      <Outlet />
    </div>
  )
}
