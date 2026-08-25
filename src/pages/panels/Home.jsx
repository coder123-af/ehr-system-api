import { useState, useEffect } from 'react'
import api from '../../api.js'
import { toast } from '../Toast.jsx'

export default function Home({ role, name, username, lang }) {
  const [stats,     setStats]     = useState({ visits:0, reports:0, patients:0, todayVisits:0, totalVisits:0, pending:0, users:0 })
  const [reminders, setReminders] = useState([])
  const [appts,     setAppts]     = useState([])
  const [med,  setMed]   = useState('')
  const [mtime,setMtime] = useState('')
  const [mnote,setMnote] = useState('')
  const [af,   setAf]    = useState({ patient:'', date:'', time:'', note:'' })
  const [loadingRem, setLoadingRem] = useState(false)

  const h = new Date().getHours()
  const greeting = h < 12 ? 'Good Morning' : h < 17 ? 'Good Afternoon' : 'Good Evening'
  const now = new Date().toLocaleDateString('en-IN', {
    weekday:'long', day:'numeric', month:'long', year:'numeric'
  })

  useEffect(() => {
    loadStats()
    if (role === 'Patient') loadReminders()
    if (role === 'Doctor')  loadAppts()
  }, [])

  async function loadStats() {
    try {
      const r = await api.get('/home/stats')
      setStats(r.data || {})
    } catch (e) {
      // endpoint not ready yet — use zeros, no crash
      setStats({ visits:0, reports:0, patients:0, todayVisits:0, totalVisits:0, pending:0, users:0 })
    }
  }

  async function loadReminders() {
    setLoadingRem(true)
    try {
      const r = await api.get('/reminders')
      setReminders(Array.isArray(r.data) ? r.data : [])
    } catch (e) { setReminders([]) }
    finally { setLoadingRem(false) }
  }

  async function loadAppts() {
    try {
      const r = await api.get('/appointments')
      setAppts(Array.isArray(r.data) ? r.data : [])
    } catch (e) { setAppts([]) }
  }

  async function addReminder() {
    if (!med || !mtime) { toast('Enter medicine name and time', 'error'); return }
    try {
      await api.post('/reminders', { medicine: med, time: mtime, note: mnote })
      toast('Reminder added!', 'success')
      setMed(''); setMtime(''); setMnote('')
      loadReminders()
    } catch (e) { toast('Could not save reminder', 'error') }
  }

  async function delRem(id) {
    try { await api.delete('/reminders/' + id); setReminders(r => r.filter(x => x.id !== id)) }
    catch (e) {}
  }

  async function addAppt() {
    if (!af.patient || !af.date || !af.time) { toast('Fill required fields', 'error'); return }
    try {
      await api.post('/appointments', af)
      toast('Appointment added!', 'success')
      setAf({ patient:'', date:'', time:'', note:'' })
      loadAppts()
    } catch (e) { toast('Could not save appointment', 'error') }
  }

  async function delAppt(id) {
    try { await api.delete('/appointments/' + id); setAppts(a => a.filter(x => x.id !== id)) }
    catch (e) {}
  }

  const statCards =
    role === 'Patient' ? [
      ['Total Visits',  stats.visits  || 0, 'var(--accent-sky)'],
      ['Uploaded Docs', stats.reports || 0, 'var(--success)'],
      ['Role', 'Patient', 'var(--warning)'],
    ] : role === 'Doctor' ? [
      ['Total Patients',   stats.patients    || 0, 'var(--accent-sky)'],
      ["Today's Visits",   stats.todayVisits || 0, 'var(--success)'],
      ['Your Total Visits',stats.totalVisits || 0, 'var(--warning)'],
    ] : role === 'Staff' ? [
      ['Total Patients',    stats.patients || 0, 'var(--accent-sky)'],
      ['Pending Approvals', stats.pending  || 0, 'var(--danger)'],
      ['Role', 'Staff', 'var(--warning)'],
    ] : [
      ['Total Users', stats.users   || 0, 'var(--accent-sky)'],
      ['Pending',     stats.pending || 0, 'var(--danger)'],
      ['Role', 'Admin', '#F97316'],
    ]

  const Row = ({ children }) => (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'10px 14px', background:'var(--bg-mid)', borderRadius:8, marginBottom:6, border:'1px solid var(--border-idle)' }}>
      {children}
    </div>
  )

  return (
    <div className="page-content">
      {/* Banner */}
      <div style={{ background:'linear-gradient(135deg,#1A56DB,#0A1260)', borderRadius:16, padding:'24px 28px', marginBottom:28, border:'1px solid rgba(59,130,246,0.3)' }}>
        <h2 style={{ fontSize:24, fontWeight:800, marginBottom:6 }}>{greeting}, {name}!</h2>
        <p style={{ color:'var(--accent-sky)', fontSize:14 }}>{now} &nbsp;|&nbsp; {role} Dashboard</p>
      </div>

      {/* Stat cards */}
      <div className="grid-3" style={{ marginBottom:28 }}>
        {statCards.map(([label, value, color]) => (
          <div key={label} className="card" style={{ borderTop:`3px solid ${color}` }}>
            <div style={{ fontSize:32, fontWeight:800, color, marginBottom:6 }}>{value}</div>
            <div style={{ fontSize:14, color:'var(--text-muted)', fontWeight:500 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Patient — Medicine Reminders */}
      {role === 'Patient' && (
        <div className="card" style={{ marginBottom:20 }}>
          <div className="section-heading">💊 Medicine Reminders</div>
          <div style={{ display:'flex', gap:10, flexWrap:'wrap', marginBottom:14 }}>
            <input
              className="input-field"
              placeholder="Medicine name"
              value={med}
              onChange={e => setMed(e.target.value)}
              style={{ flex:'1', minWidth:150 }}
            />
            <input
              className="input-field"
              placeholder="Time (08:00 AM)"
              value={mtime}
              onChange={e => setMtime(e.target.value)}
              style={{ flex:'1', minWidth:150 }}
            />
            <input
              className="input-field"
              placeholder="Note (after food)"
              value={mnote}
              onChange={e => setMnote(e.target.value)}
              style={{ flex:'1', minWidth:150 }}
            />
            <button className="btn btn-primary" onClick={addReminder}>Add</button>
          </div>
          {loadingRem
            ? <div style={{ color:'var(--text-muted)', fontSize:13 }}>Loading...</div>
            : reminders.length === 0
            ? <p style={{ color:'var(--text-muted)', fontSize:14 }}>No reminders yet. Add one above.</p>
            : reminders.map(r => (
              <Row key={r.id}>
                <span style={{ fontSize:14 }}>
                  ⏰ &nbsp;<strong>{r.time}</strong>&nbsp;|&nbsp;{r.medicine}
                  {r.note && <span style={{ color:'var(--text-muted)' }}> — {r.note}</span>}
                </span>
                <button className="btn btn-danger" style={{ padding:'4px 12px', fontSize:12 }} onClick={() => delRem(r.id)}>Remove</button>
              </Row>
            ))
          }
        </div>
      )}

      {/* Doctor — Appointments */}
      {role === 'Doctor' && (
        <div className="card" style={{ marginBottom:20 }}>
          <div className="section-heading">📅 My Appointments</div>
          <div style={{ display:'flex', gap:10, flexWrap:'wrap', marginBottom:14 }}>
            {[
              ['patient', 'Patient name'],
              ['date',    'Date (DD/MM/YYYY)'],
              ['time',    'Time (10:00 AM)'],
              ['note',    'Note'],
            ].map(([k, ph]) => (
              <input key={k}
                className="input-field"
                placeholder={ph}
                value={af[k]}
                onChange={e => setAf(prev => ({ ...prev, [k]: e.target.value }))}
                style={{ flex:'1', minWidth:140 }}
              />
            ))}
            <button className="btn btn-primary" onClick={addAppt}>Add</button>
          </div>
          {appts.length === 0
            ? <p style={{ color:'var(--text-muted)', fontSize:14 }}>No appointments yet.</p>
            : appts.map(a => (
              <Row key={a.id}>
                <span style={{ fontSize:14 }}>
                  📅 &nbsp;<strong>{a.date}</strong>&nbsp;<strong>{a.time}</strong>
                  &nbsp;|&nbsp;{a.patient}
                  {a.note && <span style={{ color:'var(--text-muted)' }}> — {a.note}</span>}
                </span>
                <button className="btn btn-danger" style={{ padding:'4px 12px', fontSize:12 }} onClick={() => delAppt(a.id)}>Remove</button>
              </Row>
            ))
          }
        </div>
      )}
    </div>
  )
}