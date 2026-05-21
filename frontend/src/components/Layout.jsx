import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
  LayoutDashboard, BookOpen, FlaskConical, BarChart2,
  Settings, LogOut, Cpu
} from 'lucide-react'
import './Layout.css'

const NAV = [
  { to: '/',        icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/exams',   icon: BookOpen,        label: 'My Exams' },
  { to: '/evaluate',icon: FlaskConical,    label: 'Evaluate' },
  { to: '/settings',icon: Settings,        label: 'Settings' },
]

export default function Layout() {
  const { teacher, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/login') }

  const initials = teacher?.name
    ? teacher.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
    : 'T'

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-mark">
            <Cpu size={16} />
          </div>
          <div>
            <div className="logo-name">ExamAI</div>
            <div className="logo-sub">Evaluation Platform</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-label">Workspace</div>
          {NAV.map(({ to, icon: Icon, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
            >
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="teacher-row">
            <div className="avatar">{initials}</div>
            <div className="teacher-info">
              <div className="teacher-name">{teacher?.name}</div>
              <div className="teacher-sub">Teacher</div>
            </div>
          </div>
          <button className="logout-btn" onClick={handleLogout} title="Log out">
            <LogOut size={15} />
          </button>
        </div>
      </aside>

      <main className="main-area">
        <Outlet />
      </main>
    </div>
  )
}
