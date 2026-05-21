import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { resultsApi } from '../api/client'
import PageHeader from '../components/PageHeader'
import { ArrowLeft, FlaskConical } from 'lucide-react'
import './Results.css'

function gradeClass(pct) {
  if (pct >= 80) return 'grade grade-A'
  if (pct >= 65) return 'grade grade-B'
  if (pct >= 50) return 'grade grade-C'
  if (pct >= 40) return 'grade grade-D'
  return 'grade grade-F'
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

export default function Results() {
  const { examId } = useParams()
  const [data, setData] = useState(null)
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    resultsApi.getByExam(Number(examId))
      .then(d => { setData(d); if (d.submissions.length) setSelected(d.submissions[0]) })
      .finally(() => setLoading(false))
  }, [examId])

  if (loading) return <div className="empty" style={{flex:1}}><p>Loading…</p></div>
  if (!data) return <div className="empty" style={{flex:1}}><p>Exam not found</p></div>

  const evaluated = data.submissions.filter(s => s.evaluated_at)

  return (
    <div className="page fade-in">
      <PageHeader
        title={data.exam_title}
        subtitle={`${data.evaluated_count} evaluated · Avg: ${data.average_percentage ? data.average_percentage + '%' : '—'}`}
        actions={
          <div style={{ display:'flex', gap:9 }}>
            <Link to="/exams" className="btn btn-ghost btn-sm">
              <ArrowLeft size={14} /> Back
            </Link>
            <Link to={`/evaluate?exam=${examId}`} className="btn btn-primary btn-sm">
              <FlaskConical size={14} /> Evaluate More
            </Link>
          </div>
        }
      />

      {evaluated.length === 0 ? (
        <div className="empty">
          <FlaskConical size={40} />
          <p>No evaluated submissions yet.</p>
          <Link to={`/evaluate?exam=${examId}`} className="btn btn-primary btn-sm">
            <FlaskConical size={14} /> Evaluate First Submission
          </Link>
        </div>
      ) : (
        <div className="results-layout">
          {/* Left: submission list */}
          <div className="results-list">
            {evaluated.map(s => (
              <button
                key={s.id}
                className={`result-item${selected?.id === s.id ? ' active' : ''}`}
                onClick={() => setSelected(s)}
              >
                <div className="ri-left">
                  <div className="ri-name">{s.student_name}</div>
                  <div className="ri-date">{new Date(s.evaluated_at).toLocaleDateString()}</div>
                </div>
                <div className="ri-right">
                  <div style={{ fontSize:14, fontWeight:700, color: s.percentage >= 80 ? 'var(--green)' : s.percentage >= 60 ? 'var(--accent2)' : s.percentage >= 40 ? 'var(--amber)' : 'var(--red)' }}>
                    {Math.round(s.percentage)}%
                  </div>
                  <div className={gradeClass(s.percentage)}>{gradeLetter(s.percentage)}</div>
                </div>
              </button>
            ))}
          </div>

          {/* Right: detail */}
          {selected && (
            <div className="result-detail card fade-in" key={selected.id}>
              <div className="rd-header">
                <div>
                  <div className="rd-name">{selected.student_name}</div>
                  <div className="rd-score">
                    Score: <strong>{selected.raw_score}</strong> · {Math.round(selected.percentage)}% ·
                    <span className={gradeClass(selected.percentage)} style={{ marginLeft:6 }}>{selected.grade}</span>
                  </div>
                </div>
              </div>

              <div className="divider" />

              <div className="rd-feedback">
                <div className="rd-section-title">AI Feedback</div>
                <p className="rd-feedback-text">{selected.ai_feedback}</p>
              </div>

              {selected.question_breakdown?.length > 0 && (
                <div className="rd-breakdown">
                  <div className="rd-section-title">Per-Question Marks</div>
                  {selected.question_breakdown.map((q, i) => (
                    <div key={i} className="rd-row">
                      <div className="rd-qnum">Q{q.question_number || i+1}</div>
                      <div className="rd-bar-wrap">
                        <div className="rd-bar" style={{
                          width: `${(q.marks_awarded / q.marks_available) * 100}%`,
                          background: q.marks_awarded >= q.marks_available ? 'var(--green)' : q.marks_awarded > 0 ? 'var(--amber)' : 'var(--red)'
                        }} />
                      </div>
                      <div className="rd-marks mono">{q.marks_awarded}/{q.marks_available}</div>
                      <div className="rd-qfeedback">{q.feedback}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
