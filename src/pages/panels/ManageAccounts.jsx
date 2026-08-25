import { useState, useEffect } from 'react'
import api from '../../api.js'
import { toast } from '../Toast.jsx'

export default function ManageAccounts({role}) {
  const [tab,setTab]=useState('pending')
  const [pending,setPending]=useState([]);const [all,setAll]=useState([])
  const [staff,setStaff]=useState({name:'',username:'',password:''})
  const [sStatus,setSStatus]=useState('')

  useEffect(()=>{ loadPending(); loadAll() },[])

  async function loadPending(){try{const r=await api.get('/accounts/pending');setPending(r.data)}catch(e){}}
  async function loadAll(){try{const r=await api.get('/accounts');setAll(r.data)}catch(e){}}

  async function approve(id){
    try{await api.post(`/accounts/${id}/approve`);toast('Account approved!','success');loadPending();loadAll()}
    catch(e){toast('Error','error')}
  }
  async function reject(id){
    if(!window.confirm('Reject and delete this account?')) return
    try{await api.delete(`/accounts/${id}`);toast('Account rejected.','info');loadPending();loadAll()}
    catch(e){toast('Error','error')}
  }
  async function createStaff(e){
    e.preventDefault()
    if(!staff.name||!staff.username||!staff.password){setSStatus('All fields required');return}
    try{await api.post('/accounts/staff',staff);toast('Staff account created!','success');setSStatus('Created: @'+staff.username);setStaff({name:'',username:'',password:''})}
    catch(er){setSStatus(er.response?.data?.message||'Error')}
  }

  const RC={Doctor:'var(--success)',Patient:'var(--accent-sky)',Staff:'var(--warning)',Admin:'#F97316'}
  const SC={APPROVED:'badge-success',PENDING:'badge-warning',REJECTED:'badge-danger'}

  return (
    <div className="page-content">
      <div className="panel-header"><span className="panel-title">🔐 Manage Accounts</span></div>
      {/* Tabs */}
      <div style={{display:'flex',gap:8,marginBottom:20}}>
        {[['pending','Pending Approvals'],['all','All Accounts'],role==='Admin'&&['staff','Create Staff']].filter(Boolean).map(([k,l])=>(
          <button key={k} className={tab===k?'btn btn-primary':'btn btn-secondary'} onClick={()=>setTab(k)}>{l}</button>
        ))}
      </div>
      {/* Pending */}
      {tab==='pending'&&(
        pending.length===0?<div className="no-data">No pending approvals.</div>:(
          <div style={{overflowX:'auto',borderRadius:10,border:'1px solid var(--border-idle)'}}>
            <table className="cv-table">
              <thead><tr><th>ID</th><th>Username</th><th>Name</th><th>Role</th><th>Registered</th><th>Action</th></tr></thead>
              <tbody>
                {pending.map(a=>(
                  <tr key={a.id}>
                    <td style={{color:'var(--text-muted)'}}>#{a.id}</td>
                    <td style={{fontWeight:600}}>@{a.username}</td>
                    <td>{a.name}</td>
                    <td><span style={{color:RC[a.role]||'white',fontWeight:600}}>{a.role}</span></td>
                    <td style={{color:'var(--text-muted)',fontSize:13}}>{a.created}</td>
                    <td>
                      <div style={{display:'flex',gap:6}}>
                        <button className="btn btn-success" style={{padding:'5px 14px',fontSize:12}} onClick={()=>approve(a.id)}>Approve</button>
                        <button className="btn btn-danger" style={{padding:'5px 14px',fontSize:12}} onClick={()=>reject(a.id)}>Reject</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      )}
      {/* All accounts */}
      {tab==='all'&&(
        <div style={{overflowX:'auto',borderRadius:10,border:'1px solid var(--border-idle)'}}>
          <table className="cv-table">
            <thead><tr><th>ID</th><th>Username</th><th>Name</th><th>Role</th><th>Status</th><th>Created</th></tr></thead>
            <tbody>
              {all.map(a=>(
                <tr key={a.id}>
                  <td style={{color:'var(--text-muted)'}}>#{a.id}</td>
                  <td>@{a.username}</td><td style={{fontWeight:600}}>{a.name}</td>
                  <td><span style={{color:RC[a.role]||'white',fontWeight:600}}>{a.role}</span></td>
                  <td><span className={`badge ${SC[a.status]||'badge-info'}`}>{a.status}</span></td>
                  <td style={{color:'var(--text-muted)',fontSize:13}}>{a.created}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {/* Create Staff */}
      {tab==='staff'&&role==='Admin'&&(
        <div className="card" style={{maxWidth:520}}>
          <div className="section-heading">Create New Staff Account</div>
          <form onSubmit={createStaff}>
            {[['name','Full Name','Staff full name'],['username','Username','Choose username']].map(([k,l,ph])=>(
              <div key={k} style={{marginBottom:14}}>
                <label className="form-label">{l}</label>
                <input className="input-field" placeholder={ph} value={staff[k]} onChange={e=>setStaff({...staff,[k]:e.target.value})}/>
              </div>
            ))}
            <div style={{marginBottom:16}}>
              <label className="form-label">Password</label>
              <input className="input-field" type="password" placeholder="Create password" value={staff.password} onChange={e=>setStaff({...staff,password:e.target.value})}/>
            </div>
            {sStatus&&<div style={{padding:'9px 13px',marginBottom:14,background:sStatus.includes('Created')?'rgba(34,197,94,0.1)':'rgba(239,68,68,0.1)',border:`1px solid ${sStatus.includes('Created')?'rgba(34,197,94,0.3)':'rgba(239,68,68,0.3)'}`,borderRadius:8,color:sStatus.includes('Created')?'var(--success)':'var(--danger)',fontSize:13}}>{sStatus}</div>}
            <button className="btn btn-primary" type="submit" style={{padding:'12px 32px'}}>Create Staff Account</button>
          </form>
        </div>
      )}
    </div>
  )
}