import { useState, useRef, useEffect } from 'react'
import emailjs from '@emailjs/browser'
import { analyzeIncident } from '../gemini'
import {
  X, Send, MapPin, Users, Mail, ChevronDown,
  Terminal, CheckCircle2, Loader2, AlertOctagon, Info, Phone, FileText, Zap
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

// ─────────────────────────────────────────────────────────────────────────────
//  EmailJS Configuration
//  Steps to enable real email sending:
//  1. Sign up FREE at https://emailjs.com
//  2. Add Email Service (Gmail/Outlook/etc.) → copy Service ID
//  3. Create Email Template with these variables:
//     {{to_email}} {{from_name}} {{from_email}} {{incident_type}}
//     {{severity}} {{location}} {{description}} {{affected_count}}
//     {{reporter_phone}} {{timestamp}} {{incident_id}}
//  4. Copy Template ID and Public Key
//  5. Replace the three constants below
// ─────────────────────────────────────────────────────────────────────────────
const EMAILJS_SERVICE_ID  = 'service_resqai'      // ← replace
const EMAILJS_TEMPLATE_ID = 'template_incident'   // ← replace
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY'     // ← replace

// ─────────────────────────────────────────────────────────────────────────────

const INCIDENT_TYPES = [
  'Flood', 'Earthquake', 'Cyclone', 'Wildfire', 'Landslide',
  'Industrial Accident', 'Bridge Collapse', 'Building Fire',
  'Chemical Spill', 'Mass Casualty', 'Other'
]
const SEVERITY_OPTS = ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW']
const SEV_COLORS    = { CRITICAL: '#ef4444', HIGH: '#f97316', MEDIUM: '#eab308', LOW: '#22c55e' }

function LogLine({ line }) {
  const tag = {
    info:    { label: '[ INFO ]',   color: '#60a5fa' },
    success: { label: '[  OK  ]',   color: '#4ade80' },
    error:   { label: '[ ERR  ]',   color: '#f87171' },
    warn:    { label: '[ WARN ]',   color: '#fbbf24' },
    system:  { label: '[ SYS  ]',   color: '#a78bfa' },
  }[line.type] || { label: '[     ]', color: '#6b7280' }

  return (
    <div className="flex items-start gap-2 text-xs font-mono leading-5 py-0.5">
      <span className="flex-shrink-0 font-bold" style={{ color: tag.color }}>{tag.label}</span>
      <span style={{ color: line.type === 'success' ? '#bbf7d0' : line.type === 'error' ? '#fecaca' : '#d1d5db' }}>
        {line.text}
      </span>
    </div>
  )
}

export default function ReportIncidentModal({ onClose }) {
  const { user } = useAuth()
  const terminalRef = useRef(null)
  const incidentId = useRef(`INC-${Date.now().toString(36).toUpperCase()}`)

  const [form, setForm] = useState({
    recipientEmail: '',
    incidentType:   '',
    severity:       'HIGH',
    location:       '',
    description:    '',
    affectedCount:  '',
    reporterPhone:  '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const initLogs = [
    { type: 'system',  text: 'ResQAI Incident Reporting Terminal v2.4.1' },
    { type: 'system',  text: '─────────────────────────────────────' },
    { type: 'success', text: `Session authenticated: ${user?.email || 'operator'}` },
    { type: 'info',    text: `Incident ID assigned: ${incidentId.current}` },
    { type: 'system',  text: '─────────────────────────────────────' },
    { type: 'info',    text: 'Fill form and press TRANSMIT to dispatch alert.' },
  ]
  const [logs, setLogs] = useState(initLogs)

  useEffect(() => {
    if (terminalRef.current)
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
  }, [logs])

  // Close on Escape
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const addLog = (type, text) => setLogs(prev => [...prev, { type, text }])
  const set    = (key, val)  => setForm(f => ({ ...f, [key]: val }))

  const validate = () => {
    const e = {}
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.recipientEmail))
      e.recipientEmail = 'Valid email address required'
    if (!form.incidentType)
      e.incidentType = 'Select incident type'
    if (!form.location.trim())
      e.location = 'Location is required'
    if (form.description.trim().length < 20)
      e.description = 'Provide at least 20 characters'
    return e
  }

  const handleSend = async () => {
    const errs = validate()
    if (Object.keys(errs).length) {
      setErrors(errs)
      addLog('warn', 'Transmission blocked — fix validation errors first.')
      return
    }
    setErrors({})
    setStatus('sending')

    addLog('system', '─────────────────────────────────────')
    addLog('info',   `Dispatching to: ${form.recipientEmail}`)
    addLog('info',   `Type: ${form.incidentType}  |  Severity: ${form.severity}`)
    addLog('info',   `Location: ${form.location}`)
    addLog('system', 'Connecting to mail relay...')

    const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })

    const templateParams = {
      to_email:        form.recipientEmail,
      from_name:       user?.name  || 'ResQAI Operator',
      from_email:      user?.email || 'operator@resqai.app',
      incident_type:   form.incidentType,
      severity:        form.severity,
      location:        form.location,
      ai_analysis: aiAnalysis,
      description:     form.description,
      affected_count:  form.affectedCount || 'Not specified',
      reporter_phone:  form.reporterPhone  || 'Not provided',
      timestamp,
      incident_id:     incidentId.current,
    }

    try {
      addLog('system', 'Running AI disaster analysis...')

const aiAnalysis = await analyzeIncident(form)

addLog('success', 'AI analysis completed')
addLog('info', 'Emergency recommendations generated')

console.log(aiAnalysis)
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams, EMAILJS_PUBLIC_KEY)
      setStatus('success')
      addLog('success', 'Email transmitted successfully!')
      addLog('success', `Delivered to: ${form.recipientEmail}`)
      addLog('success', `Incident ID: ${incidentId.current}`)
      addLog('system',  'Incident logged. Response teams notified.')
    } catch (err) {
      console.error('EmailJS Error:', err)
      setStatus('error')
      addLog('error',  `Send failed: ${err?.text || err?.message || 'Unknown error'}`)
      addLog('warn',   'EmailJS not yet configured — see setup instructions in form.')
      addLog('info',   'Visit emailjs.com → create service & template → update constants.')
    }
  }

  const handleReset = () => {
    incidentId.current = `INC-${Date.now().toString(36).toUpperCase()}`
    setStatus('idle')
    setErrors({})
    setForm({ recipientEmail: '', incidentType: '', severity: 'HIGH', location: '', description: '', affectedCount: '', reporterPhone: '' })
    setLogs([
      ...initLogs.slice(0, -1),
      { type: 'info', text: `New Incident ID: ${incidentId.current}` },
      { type: 'info', text: 'Terminal reset. Ready for next report.' },
    ])
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      style={{ backgroundColor: 'rgba(0,0,0,0.88)', backdropFilter: 'blur(8px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        className="relative w-full max-w-5xl rounded-2xl flex flex-col overflow-hidden"
        style={{
          background: '#0c0c18',
          border: '1px solid rgba(239,68,68,0.25)',
          boxShadow: '0 0 80px rgba(239,68,68,0.08), 0 25px 60px rgba(0,0,0,0.6)',
          maxHeight: '92vh',
        }}
      >
        {/* ── Header ── */}
        <div
          className="flex items-center justify-between px-5 py-4 flex-shrink-0"
          style={{ background: 'rgba(239,68,68,0.06)', borderBottom: '1px solid rgba(239,68,68,0.12)' }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.25)' }}
            >
              <Terminal className="w-4 h-4 text-red-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-bold text-white tracking-wide">INCIDENT REPORT TERMINAL</h2>
                <span
                  className="text-xs px-2 py-0.5 rounded-full font-mono font-semibold"
                  style={{ background: 'rgba(239,68,68,0.12)', color: '#f87171', border: '1px solid rgba(239,68,68,0.2)' }}
                >
                  {incidentId.current}
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">ResQAI Emergency Dispatch · Operator: {user?.name || user?.email}</p>
            </div>
            <span className="flex items-center gap-1.5 text-xs ml-1" style={{ color: '#4ade80' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
              LIVE
            </span>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-gray-500 hover:text-white hover:bg-white/5 transition-all">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* ── Body ── */}
        <div className="flex flex-col lg:flex-row flex-1 min-h-0 overflow-hidden">

          {/* ── LEFT: Form ── */}
          <div className="flex-1 p-5 overflow-y-auto space-y-4" style={{ borderRight: '1px solid rgba(255,255,255,0.05)' }}>

            {/* Recipient Email */}
            <Field label="Recipient Email" icon={<Mail className="w-3.5 h-3.5 text-red-400" />} required hint="Alert email will be sent to this address">
              <input
                type="email"
                value={form.recipientEmail}
                onChange={e => set('recipientEmail', e.target.value)}
                placeholder="responder@agency.gov.in"
                className="field-input font-mono"
                style={fieldStyle(errors.recipientEmail)}
                onFocus={e => e.target.style.borderColor = 'rgba(239,68,68,0.5)'}
                onBlur={e  => e.target.style.borderColor = errors.recipientEmail ? 'rgba(239,68,68,0.5)' : 'rgba(255,255,255,0.1)'}
              />
              {errors.recipientEmail && <Err>{errors.recipientEmail}</Err>}
            </Field>

            {/* Type + Severity */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Incident Type" icon={<AlertOctagon className="w-3.5 h-3.5 text-orange-400" />} required>
                <div className="relative">
                  <select
                    value={form.incidentType}
                    onChange={e => set('incidentType', e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none appearance-none cursor-pointer"
                    style={fieldStyle(errors.incidentType)}
                  >
                    <option value="" style={{ background: '#1a1a2e' }}>Select type…</option>
                    {INCIDENT_TYPES.map(t => <option key={t} value={t} style={{ background: '#1a1a2e' }}>{t}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500 pointer-events-none" />
                </div>
                {errors.incidentType && <Err>{errors.incidentType}</Err>}
              </Field>

              <Field label="Severity Level" icon={<Zap className="w-3.5 h-3.5 text-yellow-400" />}>
                <div className="grid grid-cols-2 gap-1.5">
                  {SEVERITY_OPTS.map(s => (
                    <button
                      key={s} type="button" onClick={() => set('severity', s)}
                      className="py-2 text-xs font-bold rounded-lg transition-all"
                      style={{
                        background:    form.severity === s ? `${SEV_COLORS[s]}18` : 'rgba(255,255,255,0.03)',
                        border:        form.severity === s ? `1px solid ${SEV_COLORS[s]}45` : '1px solid rgba(255,255,255,0.07)',
                        color:         form.severity === s ? SEV_COLORS[s] : '#6b7280',
                        boxShadow:     form.severity === s ? `0 0 10px ${SEV_COLORS[s]}20` : 'none',
                      }}
                    >{s}</button>
                  ))}
                </div>
              </Field>
            </div>

            {/* Location */}
            <Field label="Location / Zone" icon={<MapPin className="w-3.5 h-3.5 text-blue-400" />} required>
              <input
                type="text"
                value={form.location}
                onChange={e => set('location', e.target.value)}
                placeholder="e.g. Kerala Zone 4, Chennai District 7…"
                className="field-input"
                style={fieldStyle(errors.location)}
                onFocus={e => e.target.style.borderColor = 'rgba(239,68,68,0.5)'}
                onBlur={e  => e.target.style.borderColor = errors.location ? 'rgba(239,68,68,0.5)' : 'rgba(255,255,255,0.1)'}
              />
              {errors.location && <Err>{errors.location}</Err>}
            </Field>

            {/* Description */}
            <Field label="Incident Description" icon={<FileText className="w-3.5 h-3.5 text-purple-400" />} required hint="Min. 20 characters">
              <textarea
                value={form.description}
                onChange={e => set('description', e.target.value)}
                placeholder="Describe the situation — what occurred, current conditions, immediate needs, hazards…"
                rows={4}
                className="field-input resize-none"
                style={fieldStyle(errors.description)}
                onFocus={e => e.target.style.borderColor = 'rgba(239,68,68,0.5)'}
                onBlur={e  => e.target.style.borderColor = errors.description ? 'rgba(239,68,68,0.5)' : 'rgba(255,255,255,0.1)'}
              />
              <div className="flex items-center justify-between mt-1">
                {errors.description ? <Err>{errors.description}</Err> : <span />}
                <span className="text-xs text-gray-600">{form.description.length} chars</span>
              </div>
            </Field>

            {/* Affected + Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Affected People (est.)" icon={<Users className="w-3.5 h-3.5 text-cyan-400" />}>
                <input
                  type="number" min="0"
                  value={form.affectedCount}
                  onChange={e => set('affectedCount', e.target.value)}
                  placeholder="e.g. 2500"
                  className="field-input"
                  style={fieldStyle()}
                  onFocus={e => e.target.style.borderColor = 'rgba(239,68,68,0.5)'}
                  onBlur={e  => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                />
              </Field>
              <Field label="Contact Phone" icon={<Phone className="w-3.5 h-3.5 text-green-400" />}>
                <input
                  type="tel"
                  value={form.reporterPhone}
                  onChange={e => set('reporterPhone', e.target.value)}
                  placeholder="+91 98765 43210"
                  className="field-input"
                  style={fieldStyle()}
                  onFocus={e => e.target.style.borderColor = 'rgba(239,68,68,0.5)'}
                  onBlur={e  => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                />
              </Field>
            </div>

            {/* Operator badge */}
            <div className="flex items-center gap-3 p-3 rounded-xl"
              style={{ background: 'rgba(96,165,250,0.06)', border: '1px solid rgba(96,165,250,0.12)' }}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(96,165,250,0.1)', border: '1px solid rgba(96,165,250,0.2)' }}>
                <span className="text-xs font-bold text-blue-400">{(user?.name || 'OP')[0].toUpperCase()}</span>
              </div>
              <div>
                <p className="text-xs text-gray-300 font-medium">{user?.name}</p>
                <p className="text-xs text-gray-600">{user?.email} · Authenticated operator</p>
              </div>
            </div>

            {/* EmailJS setup hint */}
            <div className="p-3 rounded-xl" style={{ background: 'rgba(251,191,36,0.05)', border: '1px solid rgba(251,191,36,0.12)' }}>
              <div className="flex items-start gap-2">
                <Info className="w-3.5 h-3.5 text-yellow-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-yellow-400 mb-1">One-time EmailJS Setup</p>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Register free at <span className="text-yellow-300 font-mono">emailjs.com</span> → connect Gmail → create template →
                    replace <span className="text-yellow-300 font-mono">EMAILJS_SERVICE_ID</span>,{' '}
                    <span className="text-yellow-300 font-mono">EMAILJS_TEMPLATE_ID</span>,{' '}
                    <span className="text-yellow-300 font-mono">EMAILJS_PUBLIC_KEY</span> in{' '}
                    <span className="text-yellow-300 font-mono">ReportIncidentModal.jsx</span>. No backend needed.
                  </p>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-3 pt-1">
              <button
                onClick={handleSend}
                disabled={status === 'sending' || status === 'success'}
                className="flex-1 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all"
                style={{
                  background: status === 'success'
                    ? 'linear-gradient(135deg, #16a34a, #15803d)'
                    : status === 'sending'
                    ? 'rgba(239,68,68,0.25)'
                    : 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                  boxShadow: status === 'success'
                    ? '0 4px 24px rgba(22,163,74,0.3)'
                    : status === 'sending' ? 'none'
                    : '0 4px 24px rgba(239,68,68,0.35)',
                  color: 'white',
                  cursor: (status === 'sending' || status === 'success') ? 'not-allowed' : 'pointer',
                }}
              >
                {status === 'sending' && <><Loader2 className="w-4 h-4 animate-spin" /> Transmitting…</>}
                {status === 'success' && <><CheckCircle2 className="w-4 h-4" /> Alert Sent Successfully</>}
                {(status === 'idle' || status === 'error') && <><Send className="w-4 h-4" /> TRANSMIT INCIDENT ALERT</>}
              </button>

              {status === 'success' && (
                <button
                  onClick={handleReset}
                  className="px-4 py-3 rounded-xl text-xs font-semibold text-gray-400 hover:text-white transition-all"
                  style={{ border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.03)' }}
                >
                  New Report
                </button>
              )}
            </div>
          </div>

          {/* ── RIGHT: Terminal ── */}
          <div className="w-full lg:w-[300px] xl:w-[340px] flex flex-col flex-shrink-0" style={{ background: '#06060e' }}>
            {/* Terminal title bar */}
            <div className="flex items-center gap-2 px-4 py-3 flex-shrink-0"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#ff5f57' }} />
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#ffbd2e' }} />
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#28c840' }} />
              </div>
              <span className="text-xs text-gray-600 font-mono ml-1">dispatch-terminal</span>
            </div>

            {/* Log output */}
            <div
              ref={terminalRef}
              className="flex-1 p-4 overflow-y-auto space-y-0.5"
              style={{ maxHeight: '440px', fontFamily: "'Courier New', monospace" }}
            >
              {logs.map((log, i) => <LogLine key={i} line={log} />)}

              {status === 'sending' && (
                <div className="flex items-center gap-2 text-xs font-mono text-yellow-400 py-0.5">
                  <Loader2 className="w-3 h-3 animate-spin" />
                  <span>Awaiting SMTP response…</span>
                </div>
              )}

              {/* Blinking cursor */}
              <div className="flex items-center gap-1 text-xs font-mono text-gray-700 mt-1">
                <span className="text-green-600">$</span>
                <span className="inline-block w-1.5 h-3.5 bg-green-500 animate-pulse ml-0.5 align-middle"></span>
              </div>
            </div>

            {/* Status footer */}
            <div className="px-4 py-3 flex-shrink-0" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
              <div className="flex items-center justify-between text-xs font-mono text-gray-600">
                <span>resqai@dispatch:~</span>
                <span
                  className="px-2 py-0.5 rounded"
                  style={{
                    background: status === 'success' ? 'rgba(34,197,94,0.1)' : status === 'error' ? 'rgba(239,68,68,0.1)' : status === 'sending' ? 'rgba(251,191,36,0.1)' : 'rgba(255,255,255,0.05)',
                    color:      status === 'success' ? '#4ade80' : status === 'error' ? '#f87171' : status === 'sending' ? '#fbbf24' : '#6b7280',
                  }}
                >
                  {status === 'sending' ? 'TRANSMITTING' : status === 'success' ? 'DISPATCHED' : status === 'error' ? 'FAILED' : 'READY'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function fieldStyle(hasError) {
  return {
    background: 'rgba(255,255,255,0.04)',
    border:     `1px solid ${hasError ? 'rgba(239,68,68,0.5)' : 'rgba(255,255,255,0.1)'}`,
    color:      'white',
    outline:    'none',
    width:      '100%',
    padding:    '10px 14px',
    borderRadius: '8px',
    fontSize:   '14px',
    transition: 'border-color 0.15s',
  }
}

function Field({ label, icon, required, hint, children }) {
  return (
    <div>
      <label className="flex items-center gap-1.5 text-xs text-gray-400 mb-1.5 font-medium">
        {icon}
        {label}
        {required && <span className="text-red-500">*</span>}
        {hint && <span className="text-gray-600 font-normal">({hint})</span>}
      </label>
      {children}
    </div>
  )
}

function Err({ children }) {
  return <p className="text-xs text-red-400 mt-1">{children}</p>
}
