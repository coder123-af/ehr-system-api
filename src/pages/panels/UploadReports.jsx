import { useState, useEffect } from 'react'
import api from '../../api.js'
import { toast } from '../Toast.jsx'

const TYPES=['Medical Report','X-Ray / Scan','Vaccination Certificate','Lab Results','Prescription','Other']

export default function UploadReports({role,username}) {
  const [q,setQ]=useState('');const [pid,setPid]=useState(null);const [pname,setPname]=useState('')
  const [docType,setDocType]=useState('Medical Report');const [file,setFile]=useState(null)
  const [reports,setReports]=useState([]);const [status,setStatus]=useState('')

  useEffect(()=>{ if(role==='Patient') loadReports(null) },[])

  async function searchPatient(){
    if(!q.trim()) return
    try{const r=await api.get(`/patients/search?q=${q}`);if(!r.data.length){toast('No patient found','error');return}const p=r.data[0];setPid(p.id);setPname(p.name);loadReports(p.id);toast('Patient found: '+p.name,'success')}
    catch(e){toast('Error','error')}
  }

  async function loadReports(patientId){
    try{
      const url=patientId?`/reports?patientId=${patientId}`:'/reports/my'
      const r=await api.get(url);setReports(r.data)
    }catch(e){}
  }

  async function upload(){
    if(!file){toast('Select a file first','error');return}
    if(role!=='Patient'&&!pid){toast('Search a patient first','error');return}
    const fd=new FormData()
    fd.append('file',file);fd.append('docType',docType)
    if(pid) fd.append('patientId',pid)
    try{
      await api.post('/reports/upload',fd,{headers:{'Content-Type':'multipart/form-data'}})
      toast('Uploaded: '+file.name,'success');setFile(null);setStatus('Uploaded: '+file.name)
      loadReports(pid)
    }catch(e){toast('Upload error','error')}
  }

  const typeColors={'X-Ray / Scan':'var(--accent-sky)','Vaccination Certificate':'var(--success)','Medical Report':'var(--warning)'}

  return (
    <div className="page-content">
      <div className="panel-header"><span className="panel-title">📁 Upload & View Documents</span></div>
      <div className="card" style={{marginBottom:16}}>
        <div className="section-heading">Upload Document</div>
        {role!=='Patient'&&(
          <div style={{display:'flex',gap:10,marginBottom:14}}>
            <input className="input-field" placeholder="Patient ID or Name" value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==='Enter'&&searchPatient()}/>
            <button className="btn btn-secondary" onClick={searchPatient}>Load Reports</button>
            {pname&&<span className="badge badge-success" style={{alignSelf:'center'}}>Patient: {pname}</span>}
          </div>
        )}
        <div style={{marginBottom:14}}>
          <label className="form-label">Document Type</label>
          <select className="input-field" value={docType} onChange={e=>setDocType(e.target.value)}>
            {TYPES.map(t=><option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:14}}>
          {['Medical Report','X-Ray / Scan','Vaccination Certificate'].map(t=>(
            <button key={t} className="btn btn-secondary" style={{fontSize:12,padding:'5px 12px'}} onClick={()=>setDocType(t)}>{t}</button>
          ))}
        </div>
        <div style={{display:'flex',gap:10,alignItems:'center',flexWrap:'wrap'}}>
          <label className="btn btn-secondary" style={{cursor:'pointer'}}>
            📎 Browse File
            <input type="file" style={{display:'none'}} accept=".pdf,.jpg,.jpeg,.png,.doc,.docx,.txt" onChange={e=>setFile(e.target.files[0])}/>
          </label>
          {file&&<span style={{fontSize:14,color:'var(--success)'}}>{file.name}</span>}
          <button className="btn btn-primary" onClick={upload}>Upload</button>
          {status&&<span style={{fontSize:13,color:'var(--success)'}}>{status}</span>}
        </div>
      </div>
      <div className="card">
        <div className="section-heading">Uploaded Documents</div>
        {reports.length===0?<div className="no-data">No documents uploaded yet.</div>:(
          <div style={{overflowX:'auto'}}>
            <table className="cv-table">
              <thead><tr><th>#</th><th>Type</th><th>File Name</th><th>Uploaded On</th><th>Open</th></tr></thead>
              <tbody>
                {reports.map((r,i)=>(
                  <tr key={r.id||i}>
                    <td style={{color:'var(--text-muted)'}}>{i+1}</td>
                    <td><span style={{color:typeColors[r.docType]||'var(--text-white)',fontWeight:600,fontSize:13}}>{r.docType}</span></td>
                    <td>{r.fileName}</td>
                    <td style={{color:'var(--text-muted)',fontSize:13}}>{r.uploaded}</td>
                    <td><a href={r.fileUrl||'#'} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{padding:'4px 14px',fontSize:13}}>Open</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}