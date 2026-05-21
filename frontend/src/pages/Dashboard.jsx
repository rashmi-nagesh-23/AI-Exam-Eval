import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { examApi } from '../api/client'
import { useAuth } from '../context/AuthContext'
import PageHeader from '../components/PageHeader'
import { BookOpen, FlaskConical, CheckCircle, Plus, ChevronRight } from 'lucide-react'
import './Dashboard.css'

function gradeClass(pct) {
  if (pct >= 80) return 'grade-A'
  if (pct >= 65) return 'grade-B'
  if (pct >= 50) return 'grade-C'
  if (pct >= 40) return 'grade-D'
  return 'grade-F'
}

function gradeLetter(pct) {
  if (pct >= 90) return 'A+'
  if (pct >= 80) return 'A'
  if (pct >= 70) return 'B+'
  if (pct >= 65) return 'B'
  if (pct >= 55) return 'C+'
  if (pct >= 50) return 'C'
  if (pct >= 40) return 'D'
  return 'F'
}

export default function Dashboard() {
  const [exams, setExams] = useState([])
  const [loading, setLoading] = useState(true)
  const { teacher } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    examApi.list()
      .then(setExams)
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const total = exams.length
  const active = exams.filter(e => e.is_active).length
  const withKey = exams.filter(e => e.has_answer_key).length

  return (
    <div className="page fade-in">
      <PageHeader
        title={`Welcome back, ${teacher?.name?.split(' ')[0] || 'Teacher'} 👋`}
        subtitle="Here's an overview of your examination workspace."
        actions={
          <button className="btn btn-primary" onClick={() => navigate('/exams')}>
            <Plus size={15} /> New Exam
          </button>
        }
      />

      <div className="dashboard-content">
        {/* Stats */}
        <div className="stat-grid">
          <div className="stat-card">
            <div className="stat-icon" style={{ background:'var(--accent-dim)', color:'var(--accent2)' }}>
              <BookOpen size={18} />
            </div>
            <div className="stat-value">{total}</div>
            <div className="stat-label">Total Exams</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background:'var(--green-dim)', color:'var(--green)' }}>
              <CheckCircle size={18} />
            </div>
            <div className="stat-value">{active}</div>
            <div className="stat-label">Active Exams</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background:'var(--purple-dim)', color:'var(--purple)' }}>
              <FlaskConical size={18} />
            </div>
            <div className="stat-value">{withKey}</div>
            <div className="stat-label">Ready to Evaluate</div>
          </div>
        </div>

        {/* Recent exams */}
        <div className="section-header">
          <div className="section-title">Recent Exams</div>
          <Link to="/exams" className="section-link">View all <ChevronRight size={13} /></Link>
        </div>

        {loading ? (
          <div className="empty"><p>Loading…</p></div>
        ) : exams.length === 0 ? (
          <div className="empty">
            <BookOpen size={40} />
            <p>No exams yet. Create your first exam to get started.</p>
            <button className="btn btn-primary btn-sm" onClick={() => navigate('/exams')}>
              <Plus size={14} /> Create Exam
            </button>
          </div>
        ) : (
          <div className="exam-list">
            {exams.slice(0, 6).map(exam => (
              <Link key={exam.id} to={`/exams/${exam.id}`} className="exam-row">
                <div className="exam-row-left">
                  <div className="exam-row-title">{exam.title}</div>
                  <div className="exam-row-sub">{exam.subject} · {exam.total_marks} marks</div>
                </div>
                <div className="exam-row-right">
                  {exam.has_question_paper && exam.has_answer_key
                    ? <span className="pill pill-green">Ready</span>
                    : exam.has_question_paper || exam.has_answer_key
                    ? <span className="pill pill-amber">Partial</span>
                    : <span className="pill pill-gray">Setup needed</span>
                  }
                  <ChevronRight size={15} style={{ color:'var(--text3)' }} />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
