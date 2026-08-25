import { useState, useEffect } from 'react'
import api from '../../api.js'

export default function PatientSummary({role,username}) {
  const [q,setQ]=useState('');const [summary,setSummary]=useState('');const [loading,setLoading]=useState(false)

  useEffect(()=>{ if(role==='Patient') loadMine() },[])

  async function loadMine(){
    setLoading(true)
    try{const r=await api.get('/patients/my/summary');setSummary(r.data)}catch(e){}finally{setLoading(false)}
  }

  async function load(){
    if(!q.trim()) return
    setLoading(true)
    try{const r=await api.get(`/patients/summary?q=${q}`);setSummary(r.data)}catch(e){setSummary('Error loading summary.')}finally{setLoading(false)}
  }

  function download(){
    if(!summary) return
    const b=new Blob([summary],{type:'text/plain;charset=utf-8'})
    const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='Patient_Summary.txt';a.click()
  }

  return (
    <div className="page-content">
      <div className="panel-header">
        <span className="panel-title">📄 Patient Summary</span>
        {summary&&<button className="btn btn-primary" onClick={download}>📥 Download .txt</button>}
      </div>
      {role!=='Patient'&&(
        <div className="card" style={{marginBottom:20}}>
          <div style={{display:'flex',gap:10}}>
            <input className="input-field" placeholder="Patient ID or Name" value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==='Enter'&&load()}/>
            <button className="btn btn-primary" onClick={load}>Load Summary</button>
          </div>
        </div>
      )}
      {loading?<div className="spinner"/>:summary?(
        <div style={{background:'var(--bg-card)',border:'1px solid var(--border-idle)',borderRadius:14,padding:'24px 28px'}}>
          <pre style={{fontFamily:"'JetBrains Mono',monospace",fontSize:13,lineHeight:1.8,color:'var(--text-white)',whiteSpace:'pre-wrap',wordBreak:'break-word'}}>{summary}</pre>
        </div>
      ):<div className="no-data">Search a patient or load your summary above.</div>}
    </div>
  )
}