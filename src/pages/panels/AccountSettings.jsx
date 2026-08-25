import { useState } from 'react'
import api from '../../api.js'
import { toast } from '../Toast.jsx'

export default function AccountSettings({username}) {
  const [f,setF]=useState({currentPassword:'',newPassword:'',confirmPassword:''})
  const [status,setStatus]=useState('')

  async function save(e){
    e.preventDefault()
    if(!f.currentPassword||!f.newPassword){toast('Fill all fields','error');return}
    if(f.newPassword!==f.confirmPassword){toast('Passwords do not match','error');return}
    try{await api.put('/accounts/password',f);toast('Password changed!','success');setStatus('Password updated successfully!');setF({currentPassword:'',newPassword:'',confirmPassword:''})}
    catch(er){const m=er.response?.data?.message||'Error';toast(m,'error');setStatus(m)}
  }

  return (
    <div className="page-content">
      <div className="panel-header"><span className="panel-title">⚙️ Account Settings</span></div>
      <div className="card" style={{maxWidth:480}}>
        <div className="section-heading">Change Password</div>
        <form onSubmit={save}>
          {[['currentPassword','Current Password'],['newPassword','New Password'],['confirmPassword','Confirm New Password']].map(([k,l])=>(
            <div key={k} style={{marginBottom:14}}>
              <label className="form-label">{l}</label>
              <input className="input-field" type="password" placeholder={l} value={f[k]} onChange={e=>setF({...f,[k]:e.target.value})}/>
            </div>
          ))}
          {status&&<div style={{padding:'9px 13px',marginBottom:14,background:status.includes('success')?'rgba(34,197,94,0.1)':'rgba(239,68,68,0.1)',border:`1px solid ${status.includes('success')?'rgba(34,197,94,0.3)':'rgba(239,68,68,0.3)'}`,borderRadius:8,color:status.includes('success')?'var(--success)':'var(--danger)',fontSize:13}}>{status}</div>}
          <button className="btn btn-primary" type="submit" style={{padding:'12px 32px'}}>Update Password</button>
        </form>
      </div>
    </div>
  )
}