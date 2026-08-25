import { useState, useEffect } from 'react'
import api from '../../api.js'
import { toast } from '../Toast.jsx'

export default function HospitalPanel() {
  const [hospitals,setHospitals]=useState([])
  const [f,setF]=useState({name:'',city:'',code:''})
  const [status,setStatus]=useState('')

  useEffect(()=>{ load() },[])
  async function load(){try{const r=await api.get('/hospitals');setHospitals(r.data)}catch(e){}}
  async function add(e){
    e.preventDefault()
    if(!f.name||!f.city||!f.code){setStatus('All fields required');return}
    try{await api.post('/hospitals',f);toast('Hospital added!','success');setStatus('Added: '+f.name);setF({name:'',city:'',code:''});load()}
    catch(er){setStatus(er.response?.data?.message||'Error')}
  }
  return (
    <div className="page-content">
      <div className="panel-header"><span className="panel-title">🏥 Multi-Hospital Management</span></div>
      <div className="card" style={{marginBottom:20,maxWidth:680}}>
        <div className="section-heading">Register New Hospital</div>
        <form onSubmit={add}>
          <div className="grid-3">
            <div><label className="form-label">Hospital Name</label><input className="input-field" placeholder="e.g. City Hospital" value={f.name} onChange={e=>setF({...f,name:e.target.value})}/></div>
            <div><label className="form-label">City</label><input className="input-field" placeholder="e.g. Hyderabad" value={f.city} onChange={e=>setF({...f,city:e.target.value})}/></div>
            <div><label className="form-label">Code</label><input className="input-field" placeholder="e.g. CVH002" value={f.code} onChange={e=>setF({...f,code:e.target.value})}/></div>
          </div>
          {status&&<div style={{margin:'10px 0',fontSize:13,color:status.includes('Added')?'var(--success)':'var(--danger)'}}>{status}</div>}
          <button className="btn btn-primary" type="submit" style={{marginTop:12}}>Add Hospital</button>
        </form>
      </div>
      <div className="card">
        <div className="section-heading">Registered Hospitals</div>
        <div style={{overflowX:'auto'}}>
          <table className="cv-table">
            <thead><tr><th>ID</th><th>Name</th><th>City</th><th>Code</th><th>Patients</th><th>Doctors</th><th>Registered</th></tr></thead>
            <tbody>
              {hospitals.map(h=>(
                <tr key={h.id}>
                  <td style={{color:'var(--text-muted)'}}>#{h.id}</td>
                  <td style={{fontWeight:600}}>{h.name}</td><td>{h.city}</td>
                  <td><span className="badge badge-info">{h.code}</span></td>
                  <td style={{color:'var(--accent-sky)'}}>{h.patientCount||0}</td>
                  <td style={{color:'var(--success)'}}>{h.doctorCount||0}</td>
                  <td style={{color:'var(--text-muted)',fontSize:13}}>{h.created}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}