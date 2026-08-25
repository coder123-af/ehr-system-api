import { useState } from 'react'
import api from '../../api.js'

export default function SearchPatient() {
  const [q,setQ]=useState('')
  const [patients,setPatients]=useState([])
  const [searched,setSearched]=useState(false)
  const [loading,setLoading]=useState(false)

  async function doSearch(){
    if(!q.trim()) return
    setLoading(true)
    try{const r=await api.get(`/patients/search?q=${q}`);setPatients(r.data);setSearched(true)}
    catch(e){setPatients([]);setSearched(true)}finally{setLoading(false)}
  }

  return (
    <div className="page-content">
      <div className="panel-header"><span className="panel-title">🔍 Search Patient</span></div>
      <div className="card" style={{marginBottom:20}}>
        <div style={{display:'flex',gap:10}}>
          <input className="input-field" placeholder="Search by name, ID, contact, blood group..." value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==='Enter'&&doSearch()} autoFocus/>
          <button className="btn btn-primary" onClick={doSearch}>Search</button>
        </div>
        {searched&&<div style={{color:'var(--text-muted)',fontSize:13,marginTop:10}}>{patients.length} result(s) for "{q}"</div>}
      </div>
      {loading?<div className="spinner"/>:searched&&(
        patients.length===0?<div className="no-data">No patients found for "{q}"</div>:(
          <div style={{overflowX:'auto',borderRadius:10,border:'1px solid var(--border-idle)'}}>
            <table className="cv-table">
              <thead><tr>{['ID','Name','Age','Gender','Blood','Contact','Allergies'].map(h=><th key={h}>{h}</th>)}</tr></thead>
              <tbody>
                {patients.map(p=>(
                  <tr key={p.id}>
                    <td style={{color:'var(--text-muted)'}}>#{p.id}</td>
                    <td style={{fontWeight:600}}>{p.name}</td>
                    <td>{p.age||'-'}</td><td>{p.gender||'-'}</td>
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