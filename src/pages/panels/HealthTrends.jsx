import { useState, useEffect } from 'react'
import api from '../../api.js'

export default function HealthTrends({role,username}) {
  const [alerts,setAlerts]=useState([]);const [q,setQ]=useState('');const [loaded,setLoaded]=useState(false);const [loading,setLoading]=useState(false)
  useEffect(()=>{ if(role==='Patient') load(null) },[])
  async function load(pid){
    setLoading(true)
    try{const url=pid?`/health-trends/${pid}`:'/health-trends/my';const r=await api.get(url);setAlerts(r.data);setLoaded(true)}
    catch(e){}finally{setLoading(false)}
  }
  async function search(){
    if(!q.trim()) return
    try{const r=await api.get(`/patients/search?q=${q}`);if(!r.data.length){alert('Not found');return}load(r.data[0].id)}catch(e){}
  }
  const SC={CRITICAL:{border:'var(--danger)',badge:'badge-danger'},WARNING:{border:'var(--warning)',badge:'badge-warning'},INFO:{border:'var(--accent-sky)',badge:'badge-info'},GOOD:{border:'var(--success)',badge:'badge-success'}}
  return (
    <div className="page-content">
      <div className="panel-header"><span className="panel-title">⚠️ Health Trend Alerts</span></div>
      {role!=='Patient'&&(
        <div className="card" style={{marginBottom:20}}>
          <div style={{display:'flex',gap:10}}>
            <input className="input-field" placeholder="Patient ID or Name" value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==='Enter'&&search()}/>
            <button className="btn btn-primary" onClick={search}>Analyze</button>
          </div>
        </div>
      )}
      {loading?<div className="spinner"/>:!loaded?<div className="no-data">Search a patient to analyze health trends.</div>:alerts.length===0?
        <div className="card" style={{borderLeft:'4px solid var(--success)'}}>
          <div style={{fontWeight:700,color:'var(--success)',fontSize:16,marginBottom:6}}>✅ No Alerts Detected</div>
          <div style={{fontSize:14,color:'var(--text-muted)'}}>All health parameters look normal. Keep it up!</div>
        </div>
      :(
        alerts.map((a,i)=>{
          const s=SC[a.severity]||SC.INFO
          return (
            <div key={i} className="card" style={{marginBottom:12,borderLeft:`4px solid ${s.border.includes('var')?s.border:s.border}`}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
                <span style={{fontWeight:700,fontSize:15,color:s.border.includes('danger')?'var(--danger)':s.border.includes('warning')?'var(--warning)':s.border.includes('sky')?'var(--accent-sky)':'var(--success)'}}>{a.title}</span>
                <span className={`badge ${s.badge}`}>{a.severity}</span>
              </div>
              <div style={{fontSize:14,marginBottom:6}}>{a.description}</div>
              {a.recommendation&&<div style={{fontSize:13,color:'var(--accent-sky)',fontStyle:'italic'}}>💡 {a.recommendation}</div>}
            </div>
          )
        })
      )}
    </div>
  )
}