import { useNavigate } from 'react-router-dom'
import { T } from './Dashboard.jsx'

const NAV = {
  Patient: [
    {p:'home',i:'🏠'},{p:'profile',i:'👤'},{p:'timeline',i:'📅'},
    {p:'records',i:'📋'},{p:'upload',i:'📁'},{p:'summary',i:'📄'},
    {p:'bmi',i:'📈'},{p:'trends',i:'⚠️'},{p:'history',i:'🕐'},{p:'settings',i:'⚙️'},
  ],
  Doctor: [
    {p:'home',i:'🏠'},{p:'patients',i:'👥'},{p:'search',i:'🔍'},
    {p:'medical',i:'🩺'},{p:'timeline',i:'📅'},{p:'upload',i:'📁'},
    {p:'summary',i:'📄'},{p:'bmi',i:'📈'},{p:'trends',i:'⚠️'},
    {p:'history',i:'🕐'},{p:'settings',i:'⚙️'},
  ],
  Staff: [
    {p:'home',i:'🏠'},{p:'add',i:'➕'},{p:'patients',i:'👥'},
    {p:'search',i:'🔍'},{p:'update',i:'✏️'},{p:'upload',i:'📁'},
    {p:'timeline',i:'📅'},{p:'summary',i:'📄'},{p:'accounts',i:'🔐'},
    {p:'history',i:'🕐'},{p:'settings',i:'⚙️'},
  ],
  Admin: [
    {p:'home',i:'🏠'},{p:'accounts',i:'🔐'},
    {p:'hospitals',i:'🏥'},{p:'history',i:'🕐'},{p:'settings',i:'⚙️'},
  ],
}

const RC = { Doctor:'#22C55E', Patient:'#93C5FD', Staff:'#F59E0B', Admin:'#F97316' }

export default function Sidebar({ role, name, onNav, active, lang }) {
  const nav   = useNavigate()
  const items = NAV[role] || NAV.Patient
  const t     = T[lang] || T.en

  return (
    <div style={{
      width:'var(--sidebar-w)', minHeight:'100vh',
      background:'var(--sidebar-bg)',
      borderRight:'1px solid var(--border-idle)',
      display:'flex', flexDirection:'column',
      position:'fixed', left:0, top:0, bottom:0,
      zIndex:100, overflowY:'auto'
    }}>
      {/* Logo */}
      <div style={{ padding:'18px 20px 14px', borderBottom:'1px solid var(--border-idle)', display:'flex', alignItems:'center', gap:10 }}>
        <div style={{ width:34, height:34, borderRadius:9, background:'linear-gradient(135deg,#1A56DB,#3B82F6)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:18 }}>🏥</div>
        <span style={{ fontWeight:800, fontSize:16 }}>CareVault</span>
      </div>

      {/* User info */}
      <div style={{ padding:'14px 20px', borderBottom:'1px solid var(--border-idle)' }}>
        <div style={{ width:44, height:44, borderRadius:'50%', background:'linear-gradient(135deg,#1A56DB,#3B82F6)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:20, fontWeight:700, marginBottom:8, color:'white' }}>
          {name?.[0]?.toUpperCase() || '?'}
        </div>
        <div style={{ fontSize:14, fontWeight:700, marginBottom:3 }}>{name}</div>
        <div style={{ fontSize:12, fontWeight:600, color: RC[role] || 'var(--accent-sky)' }}>{role}</div>
      </div>

      {/* Nav items */}
      <nav style={{ flex:1, padding:'8px 0' }}>
        {items.map(item => {
          const on = active === item.p
          const label = t[item.p] || item.p
          return (
            <button key={item.p} onClick={() => onNav(item.p)}
              style={{
                display:'flex', alignItems:'center', gap:10,
                width:'100%', padding:'11px 18px',
                background: on
                  ? 'linear-gradient(90deg,rgba(59,130,246,0.18),rgba(59,130,246,0.04))'
                  : 'transparent',
                border: 'none',
                borderLeft: on ? '3px solid var(--accent-2)' : '3px solid transparent',
                cursor:'pointer',
                color: on ? 'var(--text-white)' : 'var(--text-muted)',
                fontSize: 14, fontWeight: on ? 600 : 400,
                textAlign:'left', transition:'all 0.15s',
                fontFamily:'Inter,sans-serif'
              }}
              onMouseEnter={e => { if (!on) e.currentTarget.style.background = 'rgba(59,130,246,0.08)' }}
              onMouseLeave={e => { if (!on) e.currentTarget.style.background = 'transparent' }}
            >
              <span style={{ fontSize:16, width:20, textAlign:'center' }}>{item.i}</span>
              {label}
            </button>
          )
        })}
      </nav>

      {/* Logout */}
      <div style={{ padding:'8px 0 16px', borderTop:'1px solid var(--border-idle)' }}>
        <button
          onClick={() => { localStorage.clear(); nav('/login') }}
          style={{
            display:'flex', alignItems:'center', gap:10,
            width:'100%', padding:'11px 18px',
            background:'transparent', border:'none',
            cursor:'pointer', color:'var(--text-muted)',
            fontSize:14, textAlign:'left',
            fontFamily:'Inter,sans-serif', transition:'color 0.15s'
          }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--danger)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
        >
          <span style={{ fontSize:16 }}>🚪</span>
          {t.logout || 'Logout'}
        </button>
      </div>
    </div>
  )
}