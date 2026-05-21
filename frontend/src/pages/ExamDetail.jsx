import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { examApi } from '../api/client'
import PageHeader from '../components/PageHeader'
import { Save, FlaskConical, BarChart2, ArrowLeft } from 'lucide-react'
import toast from 'react-hot-toast'
import './ExamDetail.css'

export default function ExamDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [exam, setExam] = useState(null)
  const [form, setForm] = useState({ question_paper: '', answer_key: '', evaluation_instructions: '' })
  const [saving, setSaving] = useState(false)
  const [tab, setTab] = useState('question')

  useEffect(() => {
    examApi.get(Number(id)).then(e => {
      setExam(e)
      setForm({
        question_paper: e.question_paper || '',
        answer_key: e.answer_key || '',
        evaluation_instructions: e.evaluation_instructions || '',
      })
    }).catch(() => toast.error('Exam not found'))
  }, [id])

  const handleSave = async () => {
    setSaving(true)
    try {
      await examApi.update(Number(id), form)
      toast.success('Saved!')
    } catch (err) {
      toast.error(err.message)
    } finally {
      setSaving(false)
    }
  }

  if (!exam) return <div className="empty" style={{flex:1}}><p>Loading…</p></div>

  const ready = form.question_paper.trim() && form.answer_key.trim()

  return (
    <div className="page fade-in">
      <PageHeader
        title={exam.title}
        subtitle={`${exam.subject} · ${exam.total_marks} marks`}
        actions={
          <div style={{ display:'flex', gap:9 }}>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/exams')}>
              <ArrowLeft size={14} /> Back
            </button>
            {ready && (
              <>
                <Link to={`/evaluate?exam=${id}`} className="btn btn-ghost btn-sm">
                  <FlaskConical size={14} /> Evaluate
                </Link>
                <Link to={`/results/${id}`} className="btn btn-ghost btn-sm">
                  <BarChart2 size={14} /> Results
                </Link>
              </>
            )}
            <button className="btn btn-primary btn-sm" onClick={handleSave} disabled={saving}>
              <Save size={14} /> {saving ? 'Saving…' : 'Save'}
            </button>
          </div>
        }
      />

      <div className="exam-detail-content">
        <div className="detail-tabs">
          {[
            { key:'question', label:'Question Paper' },
            { key:'answer',   label:'Answer Key' },
            { key:'rubric',   label:'Rubric / Instructions' },
          ].map(t => (
            <button
              key={t.key}
              className={`detail-tab${tab === t.key ? ' active' : ''}`}
              onClick={() => setTab(t.key)}
            >
              {t.label}
              {t.key === 'question' && form.question_paper.trim() && <span className="tab-dot" />}
              {t.key === 'answer' && form.answer_key.trim() && <span className="tab-dot" />}
            </button>
          ))}
        </div>

        {tab === 'question' && (
          <div className="detail-panel fade-in">
            <p className="detail-hint">
              Paste the full question paper text. Include question numbers and mark allocations.
            </p>
            <textarea
              className="big-textarea"
              placeholder={`Q1. (5 marks) State and explain Newton's second law of motion.\n\nQ2. (10 marks) Derive the equation for kinetic energy starting from work-energy theorem.\n\n...`}
              value={form.question_paper}
              onChange={e => setForm(f => ({ ...f, question_paper: e.target.value }))}
            />
          </div>
        )}

        {tab === 'answer' && (
          <div className="detail-panel fade-in">
            <p className="detail-hint">
              Paste the official answer key. Be as detailed as possible — the AI will use this to evaluate student answers.
            </p>
            <textarea
              className="big-textarea"
              placeholder={`Q1. (5 marks)\nNewton's second law states that the net force on an object equals the rate of change of momentum.\nF = ma where F is net force, m is mass, a is acceleration.\nFull credit for: statement (2 marks) + mathematical form (2 marks) + units (1 mark).\n\nQ2. (10 marks)\n...`}
              value={form.answer_key}
              onChange={e => setForm(f => ({ ...f, answer_key: e.target.value }))}
            />
          </div>
        )}

        {tab === 'rubric' && (
          <div className="detail-panel fade-in">
            <p className="detail-hint">
              Optional instructions telling the AI how to evaluate. These override default behaviour.
            </p>
            <textarea
              className="big-textarea"
              style={{ minHeight: '220px' }}
              placeholder={`Examples:\n• Give partial credit for correct method even if the final answer is wrong.\n• Deduct 0.5 marks for each missing unit.\n• Accept equivalent valid derivations not shown in the answer key.\n• Be lenient with spelling in descriptive answers.\n• Do not penalise for additional correct information.`}
              value={form.evaluation_instructions}
              onChange={e => setForm(f => ({ ...f, evaluation_instructions: e.target.value }))}
            />
          </div>
        )}

        {!ready && (
          <div className="detail-warning">
            ⚠ Add both a question paper and answer key before evaluating submissions.
          </div>
        )}
      </div>
    </div>
  )
}
