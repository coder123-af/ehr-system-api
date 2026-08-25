import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api.js'

export default function Login() {
  const nav = useNavigate()
  const [u, setU] = useState('')
  const [p, setP] = useState('')
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)

  async function doLogin(e) {
    e.preventDefault()
    if (!u||!p){setErr('Fill all fields');return}
    setLoading(true);setErr('')
    try {
      const res = await api.post('/auth/login',{username:u,password:p})
      const d = res.data
      localStorage.setItem('cv_token',d.token)
      localStorage.setItem('cv_role',d.role)
      localStorage.setItem('cv_name',d.name)
      localStorage.setItem('cv_username',d.username)
      nav('/dashboard')
    } catch(er) {
      const m = er.response?.data?.message || er.response?.data || 'Wrong username or password.'
      setErr(typeof m==='string'?m:'Login failed.')
    } finally { setLoading(false) }
  }

  const S = { minHeight:'100vh',background:'radial-gradient(ellipse at 40% 35%,#0D1F6E,#050D2E)',display:'flex',alignItems:'center',justifyContent:'center',padding:24 }
  const C = { background:'var(--bg-card)',border:'1.5px solid var(--border-idle)',borderRadius:24,padding:'40px 44px',width:'100%',maxWidth:460,boxShadow:'0 24px 64px rgba(0,0,0,0.5)' }

  return (
    <div style={S}>
      <div style={C}>
        <div style={{textAlign:'center',marginBottom:28}}>
          <div style={{width:56,height:56,borderRadius:14,background:'linear-gradient(135deg,#1A56DB,#3B82F6)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:26,margin:'0 auto 14px'}}>🏥</div>
          <h2 style={{fontSize:24,fontWeight:800}}>Welcome Back</h2>
          <p style={{fontSize:14,color:'var(--text-muted)',marginTop:4}}>Sign in to CareVault</p>
        </div>
        <form onSubmit={doLogin}>
          <label className="form-label">Username</label>
          <input className="input-field" style={{marginBottom:14}} placeholder="Enter username" value={u} onChange={e=>setU(e.target.value)} autoFocus/>
          <label className="form-label">Password</label>
          <input className="input-field" style={{marginBottom:16}} type="password" placeholder="Enter password" value={p} onChange={e=>setP(e.target.value)}/>
          {err && <div style={{padding:'10px 14px',marginBottom:14,background:'rgba(239,68,68,0.1)',border:'1px solid rgba(239,68,68,0.3)',borderRadius:8,color:'var(--danger)',fontSize:14}}>{err}</div>}
          <button className="btn btn-primary" type="submit" disabled={loading} style={{width:'100%',padding:13,fontSize:15,marginBottom:16}}>
            {loading?'Signing in...':'Login'}
          </button>
        </form>
        <div style={{textAlign:'center',fontSize:14,color:'var(--text-muted)'}}>
          No account? <Link to="/register" style={{color:'var(--accent-lite)',fontWeight:600,textDecoration:'none'}}>Sign Up</Link>
        </div>
        <div style={{textAlign:'center',marginTop:10}}>
          <Link to="/" style={{fontSize:13,color:'var(--text-dim)',textDecoration:'none'}}>← Back</Link>
        </div>
      </div>
    </div>
  )
}