import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { examApi } from '../api/client'
import PageHeader from '../components/PageHeader'
import { Plus, BookOpen, Trash2, ChevronRight, X } from 'lucide-react'
import toast from 'react-hot-toast'
import './Exams.css'

function CreateModal({ onClose, onCreated }) {
  const [form, setForm] = useState({ title: '', subject: '', total_marks: 100, evaluation_instructions: '' })
  const [loading, setLoading] = useState(false)
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    try {
      const exam = await examApi.create({ ...form, total_marks: Number(form.total_marks) })
      toast.success('Exam created!')
      onCreated(exam)
    } catch (err) {
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal fade-in">
        <div className="modal-header">
          <div className="modal-title">Create New Exam</div>
          <button className="modal-close" onClick={onClose}><X size={17} /></button>
        </div>
        <form onSubmit={handleSubmit} className="modal-body">
          <div className="form-group">
            <label className="form-label">Exam Title *</label>
            <input value={form.title} onChange={set('title')} placeholder="e.g. Thermodynamics — Unit 3" required />
          </div>
          <div className="form-row form-row-2">
            <div className="form-group">
              <label className="form-label">Subject *</label>
              <input value={form.subject} onChange={set('subject')} placeholder="Physics" required />
            </div>
            <div className="form-group">
              <label className="form-label">Total Marks</label>
              <input type="number" value={form.total_marks} onChange={set('total_marks')} min={1} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Evaluation Instructions for AI <span style={{color:'var(--text3)'}}>— optional</span></label>
            <textarea
              value={form.evaluation_instructions}
              onChange={set('evaluation_instructions')}
              placeholder="e.g. Award full marks for correct final answer. Give partial credit for correct method even if arithmetic is wrong. Deduct 0.5 for missing units."
            />
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Creating…' : 'Create Exam'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default function Exams() {
  const [exams, setExams] = useState([])
  const [loading, setLoading] = useState(true)
  const [showCreate, setShowCreate] = useState(false)

  useEffect(() => {
    examApi.list().then(setExams).finally(() => setLoading(false))
  }, [])

  const handleDelete = async (e, id) => {
    e.preventDefault()
    e.stopPropagation()
    if (!confirm('Delete this exam and all its results?')) return
    try {
      await examApi.delete(id)
      setExams(ex => ex.filter(x => x.id !== id))
      toast.success('Exam deleted')
    } catch (err) {
      toast.error(err.message)
    }
  }

  return (
    <div className="page fade-in">
      <PageHeader
        title="My Exams"
        subtitle="Manage exams, add question papers and answer keys."
        actions={
          <button className="btn btn-primary" onClick={() => setShowCreate(true)}>
            <Plus size={15} /> New Exam
          </button>
        }
      />

      <div style={{ padding: '0 28px 28px' }}>
        {loading ? (
          <div className="empty"><p>Loading…</p></div>
        ) : exams.length === 0 ? (
          <div className="empty">
            <BookOpen size={40} />
            <p>No exams yet. Create your first one.</p>
            <button className="btn btn-primary btn-sm" onClick={() => setShowCreate(true)}>
              <Plus size={14} /> Create Exam
            </button>
          </div>
        ) : (
          <div className="exams-grid">
            {exams.map(exam => (
              <Link key={exam.id} to={`/exams/${exam.id}`} className="exam-card">
                <div className="exam-card-top">
                  <div>
                    <div className="exam-card-title">{exam.title}</div>
                    <div className="exam-card-sub">{exam.subject} · {exam.total_marks} marks</div>
                  </div>
                  <button className="icon-btn danger" onClick={e => handleDelete(e, exam.id)} title="Delete">
                    <Trash2 size={14} />
                  </button>
                </div>
                <div className="exam-card-status">
                  <div className="status-checks">
                    <span className={`check ${exam.has_question_paper ? 'ok' : 'missing'}`}>
                      {exam.has_question_paper ? '✓' : '○'} Question Paper
                    </span>
                    <span className={`check ${exam.has_answer_key ? 'ok' : 'missing'}`}>
                      {exam.has_answer_key ? '✓' : '○'} Answer Key
                    </span>
                  </div>
                  <ChevronRight size={15} style={{ color:'var(--text3)' }} />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {showCreate && (
        <CreateModal
          onClose={() => setShowCreate(false)}
          onCreated={exam => { setExams(ex => [exam, ...ex]); setShowCreate(false) }}
        />
      )}
    </div>
  )
}
