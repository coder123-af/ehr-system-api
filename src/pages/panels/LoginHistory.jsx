import { useState, useEffect } from 'react'
import api from '../../api.js'

export default function LoginHistory({role}) {
  const [history,setHistory]=useState([]);const [loading,setLoading]=useState(true)
  useEffect(()=>{api.get('/login-history').then(r=>{setHistory(r.data);setLoading(false)}).catch(()=>setLoading(false))},[])
  const RC={Doctor:'var(--success)',Patient:'var(--accent-sky)',Staff:'var(--warning)',Admin:'#F97316'}
  return (
    <div className="page-content">
      <div className="panel-header"><span className="panel-title">🕐 Login History</span></div>
      {loading?<div className="spinner"/>:history.length===0?<div className="no-data">No login history.</div>:(
        <div style={{overflowX:'auto',borderRadius:10,border:'1px solid var(--border-idle)'}}>
          <table className="cv-table">
            <thead><tr><th>#</th><th>Username</th><th>Name</th><th>Role</th><th>Login Time (IST)</th></tr></thead>
            <tbody>
              {history.map((h,i)=>(
                <tr key={h.id||i}>
                  <td style={{color:'var(--text-muted)'}}>{i+1}</td>
                  <td>@{h.username}</td><td>{h.name}</td>
                  <td><span style={{color:RC[h.role]||'white',fontWeight:600}}>{h.role}</span></td>
                  <td style={{color:'var(--text-muted)',fontSize:13,fontFamily:"'JetBrains Mono',monospace"}}>{h.loginTime||h.login_time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}