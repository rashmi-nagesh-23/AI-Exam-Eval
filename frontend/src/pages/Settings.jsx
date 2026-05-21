import { useState, useEffect } from 'react'
import { teacherApi } from '../api/client'
import PageHeader from '../components/PageHeader'
import { Eye, EyeOff, Save, CheckCircle, KeyRound } from 'lucide-react'
import toast from 'react-hot-toast'
import './Settings.css'

const MODELS = [
  { value: 'gpt-4o',        label: 'GPT-4o (recommended)' },
  { value: 'gpt-4-turbo',   label: 'GPT-4 Turbo' },
  { value: 'gpt-4',         label: 'GPT-4' },
  { value: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo (cheaper)' },
]

export default function Settings() {
  const [profile, setProfile] = useState(null)
  const [apiKey, setApiKey] = useState('')
  const [model, setModel] = useState('gpt-4o')
  const [showKey, setShowKey] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    teacherApi.getProfile().then(p => {
      setProfile(p)
      setModel(p.openai_model || 'gpt-4o')
    }).catch(() => {})
  }, [])

  const handleSave = async e => {
    e.preventDefault()
    if (!apiKey.trim()) { toast.error('Enter your OpenAI API key'); return }
    if (!apiKey.startsWith('sk-')) { toast.error('API key should start with sk-'); return }
    setSaving(true)
    try {
      await teacherApi.updateApiKey(apiKey, model)
      setProfile(p => ({ ...p, has_api_key: true, openai_model: model }))
      setApiKey('')
      toast.success('API key saved and encrypted!')
    } catch (err) {
      toast.error(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="page fade-in">
      <PageHeader
        title="Settings"
        subtitle="Configure your OpenAI API key and evaluation model."
      />

      <div style={{ padding: '0 28px 28px', maxWidth: 520 }}>
        {/* Key status */}
        {profile && (
          <div className={`key-status-banner ${profile.has_api_key ? 'connected' : 'missing'}`}>
            {profile.has_api_key ? (
              <><CheckCircle size={15} /> OpenAI API key is configured · Model: {profile.openai_model}</>
            ) : (
              <><KeyRound size={15} /> No API key set — add your key below to enable evaluation</>
            )}
          </div>
        )}

        <form onSubmit={handleSave} className="card settings-form">
          <div className="settings-section-title">OpenAI Configuration</div>

          <div className="form-group">
            <label className="form-label">
              API Key {profile?.has_api_key && <span style={{color:'var(--green)'}}>— currently set (enter new key to replace)</span>}
            </label>
            <div style={{ position:'relative' }}>
              <input
                type={showKey ? 'text' : 'password'}
                value={apiKey}
                onChange={e => setApiKey(e.target.value)}
                placeholder="sk-proj-…"
                style={{ paddingRight: 42, fontFamily:'DM Mono, monospace', fontSize:12 }}
              />
              <button
                type="button"
                onClick={() => setShowKey(v => !v)}
                style={{ position:'absolute', right:12, top:'50%', transform:'translateY(-50%)', background:'none', border:'none', cursor:'pointer', color:'var(--text3)', display:'flex' }}
              >
                {showKey ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
            <p style={{ fontSize:11, color:'var(--text3)', marginTop:5, lineHeight:1.6 }}>
              Your key is encrypted with AES-128 before being stored. It is never shared with other teachers.
              Get your key from <a href="https://platform.openai.com/api-keys" target="_blank" rel="noreferrer" style={{color:'var(--accent2)'}}>platform.openai.com</a>.
            </p>
          </div>

          <div className="form-group">
            <label className="form-label">Model</label>
            <select value={model} onChange={e => setModel(e.target.value)}>
              {MODELS.map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
            </select>
            <p style={{ fontSize:11, color:'var(--text3)', marginTop:5 }}>
              GPT-4o gives the best evaluation quality. GPT-3.5 Turbo is faster and cheaper.
            </p>
          </div>

          <button type="submit" className="btn btn-primary" disabled={saving} style={{ alignSelf:'flex-start' }}>
            <Save size={15} /> {saving ? 'Saving…' : 'Save Configuration'}
          </button>
        </form>

        <div className="card" style={{ marginTop:14 }}>
          <div className="settings-section-title">Account</div>
          {profile && (
            <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
              <div className="settings-row">
                <span className="settings-row-label">Name</span>
                <span>{profile.name}</span>
              </div>
              <div className="settings-row">
                <span className="settings-row-label">Email</span>
                <span className="mono" style={{fontSize:13}}>{profile.email}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
