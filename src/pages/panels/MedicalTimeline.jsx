import { useState, useEffect } from 'react'
import api from '../../api.js'

export default function MedicalTimeline({role,username}) {
  const [q,setQ]=useState('');const [visits,setVisits]=useState([]);const [searched,setSearched]=useState(false);const [loading,setLoading]=useState(false)

  useEffect(()=>{
    if(role==='Patient'){
      setLoading(true)
      api.get('/patients/my/visits').then(r=>{setVisits(r.data);setSearched(true)}).catch(()=>{}).finally(()=>setLoading(false))
    }
  },[])

  async function load(){
    if(!q.trim()) return
    setLoading(true)
    try{const r=await api.get(`/patients/search?q=${q}`);if(!r.data.length){alert('No patient found');return}const p=r.data[0];const v=await api.get(`/patients/${p.id}/visits`);setVisits(v.data);setSearched(true)}
    catch(e){}finally{setLoading(false)}
  }

  return (
    <div className="page-content">
      <div className="panel-header"><span className="panel-title">📅 Medical Timeline</span></div>
      {role!=='Patient'&&(
        <div className="card" style={{marginBottom:20}}>
          <div style={{display:'flex',gap:10}}>
            <input className="input-field" placeholder="Patient ID or Name" value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==='Enter'&&load()}/>
            <button className="btn btn-primary" onClick={load}>Load Timeline</button>
          </div>
        </div>
      )}
      {loading?<div className="spinner"/>:!searched?<div className="no-data">Search a patient to view their timeline.</div>:visits.length===0?<div className="no-data">No visit records found.</div>:(
        visits.map((v,i)=>(
          <div key={v.id||i} className="card" style={{marginBottom:12,borderLeft:'3px solid var(--accent-2)'}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12,paddingBottom:10,borderBottom:'1px solid var(--border-idle)'}}>
              <span style={{fontWeight:700,color:'var(--accent-sky)',fontSize:15}}>Visit #{visits.length-i} &nbsp;|&nbsp; {v.visitDate||v.visit_date||'Unknown date'}</span>
              <span style={{fontSize:13,color:'var(--text-muted)'}}>Dr. {v.doctorName||v.doctor_name||'Unknown'}{v.icdCode&&` &nbsp;|&nbsp; ICD: ${v.icdCode}`}</span>
            </div>
            <div className="grid-2">
              {[['Symptoms',v.symptoms],['Diagnosis',v.diagnosis],['Medicines',v.medicines],['Tests Done',v.testsDone||v.tests_done]].map(([lbl,val])=>val&&(
                <div key={lbl}>
                  <span style={{fontSize:12,fontWeight:600,color:'var(--text-muted)'}}>{lbl}: </span>
                  <span style={{fontSize:14}}>{val}</span>
                </div>
              ))}
            </div>
            {v.notes&&<div style={{marginTop:10,fontSize:13,color:'var(--text-muted)'}}>Notes: {v.notes}</div>}
          </div>
        ))
      )}
    </div>
  )
}