import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { authApi } from '../api/client'
import { Cpu, Eye, EyeOff } from 'lucide-react'
import toast from 'react-hot-toast'
import './Login.css'

export default function Login() {
  const [tab, setTab] = useState('login')
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ email: '', name: '', password: '' })
  const { login } = useAuth()
  const navigate = useNavigate()

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      let data
      if (tab === 'login') {
        data = await authApi.login(form.email, form.password)
      } else {
        if (!form.name.trim()) { toast.error('Name is required'); setLoading(false); return }
        data = await authApi.register(form.email, form.name, form.password)
      }
      login(data)
      toast.success(`Welcome, ${data.name}!`)
      navigate('/')
    } catch (err) {
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-bg" />
      <div className="login-card fade-in">
        <div className="login-logo">
          <div className="login-logo-icon"><Cpu size={20} /></div>
          <div>
            <div className="login-logo-name">ExamAI</div>
            <div className="login-logo-sub">AI-Powered Evaluation Platform</div>
          </div>
        </div>

        <div className="login-tabs">
          <button
            className={`login-tab${tab === 'login' ? ' active' : ''}`}
            onClick={() => setTab('login')}
          >Sign In</button>
          <button
            className={`login-tab${tab === 'register' ? ' active' : ''}`}
            onClick={() => setTab('register')}
          >Create Account</button>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {tab === 'register' && (
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                placeholder="Dr. Ananya Sharma"
                value={form.name}
                onChange={set('name')}
                required
              />
            </div>
          )}
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              placeholder="teacher@school.edu"
              value={form.email}
              onChange={set('email')}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <div className="pw-wrap">
              <input
                type={showPw ? 'text' : 'password'}
                placeholder="••••••••"
                value={form.password}
                onChange={set('password')}
                required
                minLength={6}
                style={{ paddingRight: '42px' }}
              />
              <button type="button" className="pw-toggle" onClick={() => setShowPw(v => !v)}>
                {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          <button className="btn btn-primary login-submit" disabled={loading}>
            {loading
              ? <span className="spinner" style={{ width:16,height:16,border:'2px solid rgba(255,255,255,0.3)',borderTopColor:'#fff',borderRadius:'50%',display:'inline-block' }} />
              : tab === 'login' ? 'Sign In' : 'Create Account'
            }
          </button>
        </form>

        <p className="login-note">
          Each teacher account has its own private API key and exam data.
        </p>
      </div>
    </div>
  )
}
