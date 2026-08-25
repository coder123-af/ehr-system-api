import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api.js'

export default function Register() {
  const nav = useNavigate()
  const [f, setF] = useState({name:'',username:'',password:'',confirm:'',role:'Patient'})
  const [err,setErr]=useState('')
  const [ok,setOk]=useState('')
  const [loading,setLoading]=useState(false)
  const s=(k,v)=>setF(x=>({...x,[k]:v}))

  async function doReg(e) {
    e.preventDefault()
    if(!f.name||!f.username||!f.password||!f.confirm){setErr('All fields required');return}
    if(f.password!==f.confirm){setErr('Passwords do not match');return}
    if(f.username.length<3){setErr('Username min 3 chars');return}
    setLoading(true);setErr('')
    try {
      await api.post('/auth/register',{name:f.name,username:f.username,password:f.password,role:f.role})
      if(f.role==='Doctor') setOk('Account created! Waiting for Staff approval.')
      else { setOk('Account created! Redirecting to login...'); setTimeout(()=>nav('/login'),2000) }
    } catch(er) {
      const m=er.response?.data?.message||er.response?.data||'Registration failed.'
      setErr(typeof m==='string'?m:'Failed.')
    } finally { setLoading(false) }
  }

  return (
    <div style={{minHeight:'100vh',background:'radial-gradient(ellipse at 40% 35%,#0D1F6E,#050D2E)',display:'flex',alignItems:'center',justifyContent:'center',padding:24}}>
      <div style={{background:'var(--bg-card)',border:'1.5px solid var(--border-idle)',borderRadius:24,padding:'36px 44px',width:'100%',maxWidth:480,boxShadow:'0 24px 64px rgba(0,0,0,0.5)'}}>
        <div style={{textAlign:'center',marginBottom:24}}>
          <h2 style={{fontSize:22,fontWeight:800}}>Create Account</h2>
          <p style={{fontSize:14,color:'var(--text-muted)',marginTop:4}}>Join CareVault EHR</p>
        </div>
        {ok ? (
          <div style={{padding:16,borderRadius:10,background:'rgba(34,197,94,0.1)',border:'1px solid rgba(34,197,94,0.3)',color:'var(--success)',textAlign:'center',fontSize:14,lineHeight:1.6}}>{ok}</div>
        ) : (
          <form onSubmit={doReg}>
            {[['name','Full Name','Your full name'],['username','Username','Choose username']].map(([k,lbl,ph])=>(
              <div key={k} style={{marginBottom:13}}>
                <label className="form-label">{lbl}</label>
                <input className="input-field" placeholder={ph} value={f[k]} onChange={e=>s(k,e.target.value)}/>
              </div>
            ))}
            <div style={{marginBottom:13}}>
              <label className="form-label">Role</label>
              <select className="input-field" value={f.role} onChange={e=>s('role',e.target.value)}>
                <option value="Patient">Patient</option>
                <option value="Doctor">Doctor</option>
              </select>
            </div>
            {[['password','Password','Create password'],['confirm','Confirm Password','Repeat password']].map(([k,lbl,ph])=>(
              <div key={k} style={{marginBottom:13}}>
                <label className="form-label">{lbl}</label>
                <input className="input-field" type="password" placeholder={ph} value={f[k]} onChange={e=>s(k,e.target.value)}/>
              </div>
            ))}
            {f.role==='Doctor'&&<div style={{padding:'9px 13px',marginBottom:13,background:'rgba(245,158,11,0.1)',border:'1px solid rgba(245,158,11,0.3)',borderRadius:8,color:'var(--warning)',fontSize:13}}>Doctor accounts need Staff approval.</div>}
            {err&&<div style={{padding:'9px 13px',marginBottom:13,background:'rgba(239,68,68,0.1)',border:'1px solid rgba(239,68,68,0.3)',borderRadius:8,color:'var(--danger)',fontSize:13}}>{err}</div>}
            <button className="btn btn-primary" type="submit" disabled={loading} style={{width:'100%',padding:13,fontSize:15,marginBottom:14}}>{loading?'Creating...':'Create Account'}</button>
          </form>
        )}
        <div style={{textAlign:'center',fontSize:14,color:'var(--text-muted)'}}>
          Have account? <Link to="/login" style={{color:'var(--accent-lite)',fontWeight:600,textDecoration:'none'}}>Login</Link>
        </div>
      </div>
    </div>
  )
}