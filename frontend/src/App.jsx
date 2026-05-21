import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider, useAuth } from './context/AuthContext'
import Login from './pages/Login'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Exams from './pages/Exams'
import ExamDetail from './pages/ExamDetail'
import Evaluate from './pages/Evaluate'
import Results from './pages/Results'
import Settings from './pages/Settings'

function Protected({ children }) {
  const { teacher, loading } = useAuth()
  if (loading) return (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'center', height:'100vh', color:'var(--text3)' }}>
      Loading…
    </div>
  )
  return teacher ? children : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            style: { background:'var(--bg3)', color:'var(--text)', border:'1px solid var(--border2)', fontSize:'13px' },
            success: { iconTheme: { primary:'var(--green)', secondary:'var(--bg3)' } },
            error: { iconTheme: { primary:'var(--red)', secondary:'var(--bg3)' } },
          }}
        />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Protected><Layout /></Protected>}>
            <Route index element={<Dashboard />} />
            <Route path="exams" element={<Exams />} />
            <Route path="exams/:id" element={<ExamDetail />} />
            <Route path="evaluate" element={<Evaluate />} />
            <Route path="results/:examId" element={<Results />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
