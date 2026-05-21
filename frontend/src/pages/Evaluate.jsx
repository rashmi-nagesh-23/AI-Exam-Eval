import { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { examApi, evaluateApi } from '../api/client'
import PageHeader from '../components/PageHeader'
import { FlaskConical, CheckCircle, AlertCircle, ChevronDown } from 'lucide-react'
import toast from 'react-hot-toast'
import './Evaluate.css'

function ScoreDisplay({ result }) {
  const pct = result.percentage
  const color = pct >= 80 ? 'var(--green)' : pct >= 60 ? 'var(--accent2)' : pct >= 40 ? 'var(--amber)' : 'var(--red)'

  return (
    <div className="score-display fade-in">
      <div className="score-header">
        <CheckCircle size={18} style={{ color:'var(--green)' }} />
        <span style={{ color:'var(--green)', fontWeight:600 }}>Evaluation Complete</span>
      </div>

      <div className="score-main">
        <div className="score-circle" style={{ '--c': color }}>
          <div className="score-pct" style={{ color }}>{Math.round(pct)}%</div>
          <div className="score-grade-big">{result.grade}</div>
        </div>
        <div className="score-meta">
          <div className="score-student">{result.student_name}</div>
          <div className="score-detail">Score: {result.total_score} / {result.total_marks || '—'}</div>
          <div className="score-feedback">{result.overall_feedback}</div>
          {result.strengths?.length > 0 && (
            <div className="score-section">
              <div className="score-section-title">Strengths</div>
              {result.strengths.map((s, i) => <div key={i} className="score-bullet green">+ {s}</div>)}
            </div>
          )}
          {result.improvements?.length > 0 && (
            <div className="score-section">
              <div className="score-section-title">Areas to Improve</div>
              {result.improvements.map((s, i) => <div key={i} className="score-bullet amber">↑ {s}</div>)}
            </div>
          )}
        </div>
      </div>

      {result.question_breakdown?.length > 0 && (
        <div className="breakdown">
          <div className="breakdown-title">Per-Question Breakdown</div>
          {result.question_breakdown.map((q, i) => (
            <div key={i} className="breakdown-row">
              <div className="bq-num">Q{q.question_number || i+1}</div>
              <div className="bq-bar-wrap">
                <div
                  className="bq-bar"
                  style={{
                    width: `${(q.marks_awarded / q.marks_available) * 100}%`,
                    background: q.marks_awarded >= q.marks_available ? 'var(--green)'
                      : q.marks_awarded > 0 ? 'var(--amber)' : 'var(--red)'
                  }}
                />
              </div>
              <div className="bq-score">{q.marks_awarded}/{q.marks_available}</div>
              <div className="bq-feedback">{q.feedback}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Evaluate() {
  const [params] = useSearchParams()
  const [exams, setExams] = useState([])
  const [selectedExam, setSelectedExam] = useState(params.get('exam') || '')
  const [studentName, setStudentName] = useState('')
  const [answerText, setAnswerText] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  useEffect(() => {
    examApi.list().then(list => {
      const ready = list.filter(e => e.has_question_paper && e.has_answer_key)
      setExams(ready)
    })
  }, [])

  const handleSubmit = async e => {
    e.preventDefault()
    if (!selectedExam) { toast.error('Select an exam'); return }
    if (!studentName.trim()) { toast.error('Enter student name'); return }
    if (!answerText.trim()) { toast.error('Paste the student answer sheet'); return }
    setLoading(true)
    setResult(null)
    try {
      const data = await evaluateApi.submit(Number(selectedExam), studentName, answerText)
      setResult(data)
      toast.success('Evaluation complete!')
    } catch (err) {
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  const selectedExamObj = exams.find(e => String(e.id) === String(selectedExam))

  return (
    <div className="page fade-in">
      <PageHeader
        title="Evaluate Answer Sheet"
        subtitle="Paste a typed student answer sheet and let AI grade it against your answer key."
      />

      <div className="evaluate-layout">
        {/* Left: form */}
        <div className="evaluate-form-col">
          <form onSubmit={handleSubmit} className="card evaluate-form">
            <div className="form-group">
              <label className="form-label">Select Exam *</label>
              {exams.length === 0 ? (
                <div className="no-exams-msg">
                  <AlertCircle size={14} />
                  No exams ready. <Link to="/exams">Add a question paper + answer key first.</Link>
                </div>
              ) : (
                <div className="select-wrap">
                  <select value={selectedExam} onChange={e => setSelectedExam(e.target.value)} required>
                    <option value="">— choose exam —</option>
                    {exams.map(e => (
                      <option key={e.id} value={e.id}>{e.title} ({e.subject})</option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="select-icon" />
                </div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Student Name *</label>
              <input
                value={studentName}
                onChange={e => setStudentName(e.target.value)}
                placeholder="Aanya Sharma"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Student Answer Sheet *</label>
              <p style={{ fontSize:11, color:'var(--text3)', marginBottom:6 }}>
                Paste the student's typed answers below. Include question numbers for best results.
              </p>
              <textarea
                className="answer-textarea"
                value={answerText}
                onChange={e => setAnswerText(e.target.value)}
                placeholder={`Q1. Newton's second law states that force equals mass times acceleration (F=ma). This means that the acceleration of an object is directly proportional to the net force...\n\nQ2. Starting from the work-energy theorem, W = F·d ...\n\n...`}
                required
              />
            </div>

            {selectedExamObj && (
              <div className="exam-info-strip">
                <span>📄 {selectedExamObj.title}</span>
                <span>{selectedExamObj.total_marks} marks total</span>
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading || exams.length === 0}
              style={{ width:'100%', padding:'11px' }}
            >
              {loading ? (
                <><span className="spinner" style={{width:15,height:15,border:'2px solid rgba(255,255,255,0.3)',borderTopColor:'#fff',borderRadius:'50%',display:'inline-block'}} /> Evaluating with AI…</>
              ) : (
                <><FlaskConical size={15} /> Evaluate Answer Sheet</>
              )}
            </button>
          </form>
        </div>

        {/* Right: result */}
        <div className="evaluate-result-col">
          {result ? (
            <ScoreDisplay result={result} />
          ) : (
            <div className="result-placeholder">
              <FlaskConical size={36} style={{ opacity:0.2 }} />
              <p>Results will appear here after evaluation</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
