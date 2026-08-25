import { useState, useEffect } from 'react'
import api from '../../api.js'

export default function ViewPatients() {
  const [patients,setPatients]=useState([])
  const [q,setQ]=useState('')
  const [loading,setLoading]=useState(true)

  useEffect(()=>{ load() },[])

  async function load(query=''){
    setLoading(true)
    try{const r=await api.get(query?`/patients/search?q=${query}`:'/patients');setPatients(r.data)}
    catch(e){setPatients([])}finally{setLoading(false)}
  }

  return (
    <div className="page-content">
      <div className="panel-header">
        <span className="panel-title">👥 View Patients</span>
        <div style={{display:'flex',gap:10}}>
          <input className="input-field" placeholder="Search name, ID, blood group..." value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==='Enter'&&load(q)} style={{width:280}}/>
          <button className="btn btn-primary" onClick={()=>load(q)}>Search</button>
          <button className="btn btn-secondary" onClick={()=>{setQ('');load('')}}>Refresh</button>
        </div>
      </div>
      <div style={{color:'var(--text-muted)',fontSize:13,marginBottom:12}}>Total: {patients.length} patients</div>
      {loading?<div className="spinner"/>:(
        patients.length===0?<div className="no-data">No patients found.</div>:(
          <div style={{overflowX:'auto',borderRadius:10,border:'1px solid var(--border-idle)'}}>
            <table className="cv-table">
              <thead><tr>{['ID','Name','Age','Gender','Blood Group','Contact','Allergies'].map(h=><th key={h}>{h}</th>)}</tr></thead>
              <tbody>
                {patients.map(p=>(
                  <tr key={p.id}>
                    <td style={{color:'var(--text-muted)',fontSize:13}}>#{p.id}</td>
                    <td style={{fontWeight:600}}>{p.name}</td>
                    <td>{p.age||'-'}</td>
                    <td>{p.gender||'-'}</td>
                    <td><span className="badge badge-info">{p.bloodGroup||'-'}</span></td>
                    <td>{p.contact||'-'}</td>
                    <td>{p.allergies&&p.allergies!=='None'?<span className="badge badge-danger">⚠ {p.allergies}</span>:<span style={{color:'var(--text-muted)'}}>None</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      )}
    </div>
  )
}