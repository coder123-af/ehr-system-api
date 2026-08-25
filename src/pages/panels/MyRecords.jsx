import { useState, useEffect } from 'react'
import api from '../../api.js'

export default function MyRecords({username}) {
  const [records,setRecords]=useState(null)
  useEffect(()=>{api.get('/patients/my').then(r=>setRecords(r.data)).catch(()=>{})},[])
  if(!records) return <div className="spinner"/>
  const rows=[['Full Name',records.name],['Date of Birth',records.dob],['Age',records.age+' years'],['Gender',records.gender],['Blood Group',records.bloodGroup],['Contact',records.contact],['Address',records.address],['Occupation',records.occupation],['Marital Status',records.maritalStatus],['Weight',records.weight+' kg'],['Height',records.height+' cm'],['BMI',records.bmi],['Allergies',records.allergies],['Existing Conditions',records.existingConditions],['Past Surgeries',records.pastSurgeries]]
  return (
    <div className="page-content">
      <div className="panel-header"><span className="panel-title">📋 My Records</span></div>
      <div className="card">
        <div className="section-heading">Patient Information</div>
        <table style={{width:'100%',borderCollapse:'collapse'}}>
          <tbody>
            {rows.filter(([,v])=>v&&v!=='null'&&v!=='undefined').map(([label,value])=>(
              <tr key={label} style={{borderBottom:'1px solid var(--border-idle)'}}>
                <td style={{padding:'10px 14px',color:'var(--text-muted)',fontSize:13,fontWeight:600,width:'35%'}}>{label}</td>
                <td style={{padding:'10px 14px',fontSize:14,color:label==='Allergies'&&value&&value!=='None'?'var(--danger)':'var(--text-white)'}}>{value||'-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}