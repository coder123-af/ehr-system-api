import { useState, useEffect } from 'react'
import api from '../../api.js'
import { toast } from '../Toast.jsx'

const SYMPTOMS=['Fever','Cold','Cough','Headache','Vomiting','Body Pain','Diarrhea','Fatigue']
const TIMING=['Morning','Afternoon','Evening','Night']

export default function MedicalActions({name}) {
  const [q,setQ]=useState('');const [patient,setPatient]=useState(null)
  const [icdList,setIcdList]=useState([])
  const [form,setForm]=useState({icd:'',symptoms:'',diagnosis:'',tests:'',notes:'',temperature:''})
  const [meds,setMeds]=useState(Array.from({length:10},()=>({name:'',morning:false,afternoon:false,evening:false,night:false})))
  const [status,setStatus]=useState('');const [loading,setLoading]=useState(false)

  useEffect(()=>{api.get('/icd').then(r=>setIcdList(r.data)).catch(()=>{})},[])

  async function search(){
    if(!q.trim()) return
    try{
      const r=await api.get(`/patients/search?q=${q}`)
      if(r.data.length===0){toast('No patient found','error');return}
      const p=r.data[0];setPatient(p)
      if(p.allergies&&p.allergies!=='None'&&p.allergies.toLowerCase()!=='none'){
        alert(`ALLERGY ALERT for ${p.name}\n\nKnown Allergies: ${p.allergies}\n\nPlease check medicines before prescribing.`)
      }
      toast('Patient loaded: '+p.name,'success')
    }catch(e){toast('Error searching','error')}
  }

  function addSym(s){setForm(f=>({...f,symptoms:f.symptoms?f.symptoms+', '+s:s}))}
  function setMed(i,k,v){setMeds(m=>{const n=[...m];n[i]={...n[i],[k]:v};return n})}

  function buildMedStr(){
    return meds.filter(m=>m.name.trim()).map(m=>{
      const t=TIMING.filter((_,i)=>[m.morning,m.afternoon,m.evening,m.night][i])
      return m.name.trim()+(t.length?` [${t.join(', ')}]`:'')
    }).join(' | ')
  }

  async function save(){
    if(!patient){toast('Search a patient first','error');return}
    if(!form.symptoms&&!form.diagnosis){toast('Enter symptoms or diagnosis','error');return}
    const medStr=buildMedStr()
    // Allergy check
    if(medStr&&patient.allergies&&patient.allergies!=='None'){
      const algs=patient.allergies.toLowerCase().split(',').map(a=>a.trim())
      const conflict=algs.find(a=>medStr.toLowerCase().includes(a))
      if(conflict){
        const ok=window.confirm(`WARNING: Medicine may match allergy "${conflict}"!\n\nProceed anyway?`)
        if(!ok){setStatus('Please review medicines.');return}
      }
    }
    let notes=form.notes
    if(form.temperature) notes=(notes?notes+' | ':'')+`Temperature: ${form.temperature}°`
    setLoading(true)
    try{
      await api.post(`/patients/${patient.id}/visits`,{...form,medicines:medStr,notes,doctorName:name})
      toast('Visit saved!','success');setStatus('Visit saved for '+patient.name+'!')
      setForm({icd:'',symptoms:'',diagnosis:'',tests:'',notes:'',temperature:''})
      setMeds(Array.from({length:10},()=>({name:'',morning:false,afternoon:false,evening:false,night:false})))
    }catch(e){toast('Error saving','error');setStatus('Error: '+e.message)}finally{setLoading(false)}
  }

  function printRx(){
    if(!patient){toast('Load a patient first','error');return}
    const lines=[
      '================================================================',
      '          CAREVAULT EHR  —  PRESCRIPTION',
      '================================================================',
      '',`  Doctor     : Dr. ${name}`,`  Date       : ${new Date().toLocaleString('en-IN')}`,
      '',`  Patient    : ${patient.name}  (ID: #${patient.id})`,`  Age/Gender : ${patient.age||'-'} / ${patient.gender||'-'}`,`  Blood Group: ${patient.bloodGroup||'-'}`,
      '',`  Symptoms   : ${form.symptoms||'Not recorded'}`,`  Diagnosis  : ${form.diagnosis||'Not recorded'}`,form.temperature?`  Temperature: ${form.temperature}°`:'',
      '','  Rx MEDICINES:','',...buildMedStr().split('|').filter(Boolean).map((m,i)=>`  ${i+1}. ${m.trim()}`),
      '',form.tests?`  Tests: ${form.tests}`:'','','  Signature: _______________________',`  Dr. ${name}  |  CareVault EHR`,
      '','  * Valid for 30 days *',
      '================================================================'
    ]
    const w=window.open('','_blank')
    w.document.write(`<pre style="font-family:monospace;font-size:13px;padding:24px;background:#000;color:#fff">${lines.join('\n')}</pre>`)
    w.print()
  }

  return (
    <div className="page-content">
      <div className="panel-header"><span className="panel-title">🩺 Medical Actions</span></div>
      {/* Search */}
      <div className="card" style={{marginBottom:16}}>
        <div className="section-heading">Search Patient</div>
        <div style={{display:'flex',gap:10}}>
          <input className="input-field" placeholder="Patient ID or Name" value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==='Enter'&&search()}/>
          <button className="btn btn-primary" onClick={search}>Search</button>
        </div>
        {patient&&(
          <div style={{marginTop:12,padding:'10px 14px',background:'var(--bg-mid)',borderRadius:8,fontSize:14,border:'1px solid var(--border-idle)'}}>
            <b style={{color:'var(--text-white)'}}>{patient.name}</b> &nbsp;|&nbsp; ID: #{patient.id} &nbsp;|&nbsp; Age: {patient.age||'-'} &nbsp;|&nbsp; {patient.gender||'-'} &nbsp;|&nbsp; Blood: {patient.bloodGroup||'-'}
            {patient.allergies&&patient.allergies!=='None'&&<span className="badge badge-danger" style={{marginLeft:10}}>⚠ {patient.allergies}</span>}
          </div>
        )}
      </div>
      {/* Visit Details */}
      <div className="card" style={{marginBottom:16}}>
        <div className="section-heading">Visit Details</div>
        <div style={{marginBottom:14}}>
          <label className="form-label">ICD-10 Disease Code</label>
          <select className="input-field" value={form.icd} onChange={e=>setForm({...form,icd:e.target.value})}>
            <option value="">-- Select ICD-10 Code --</option>
            {icdList.map(c=><option key={c.code} value={c.code+' - '+c.description}>{c.code} — {c.description}</option>)}
          </select>
        </div>
        <div style={{marginBottom:14}}>
          <label className="form-label">Temperature</label>
          <div style={{display:'flex',gap:8,alignItems:'center'}}>
            <input className="input-field" placeholder="e.g. 101.2" value={form.temperature} onChange={e=>setForm({...form,temperature:e.target.value})} style={{maxWidth:180}}/>
            <span style={{color:'var(--text-muted)',fontSize:14}}>°F / °C</span>
          </div>
        </div>
        <div style={{marginBottom:6}}><label className="form-label">Symptoms</label></div>
        <div style={{display:'flex',gap:6,flexWrap:'wrap',marginBottom:8}}>
          <span style={{fontSize:12,color:'var(--text-muted)',alignSelf:'center'}}>Quick:</span>
          {SYMPTOMS.map(s=><button key={s} className="btn btn-secondary" style={{padding:'4px 10px',fontSize:12}} onClick={()=>addSym(s)}>{s}</button>)}
        </div>
        <input className="input-field" placeholder="Symptoms (or use quick buttons above)" value={form.symptoms} onChange={e=>setForm({...form,symptoms:e.target.value})} style={{marginBottom:14}}/>
        <div style={{marginBottom:14}}>
          <label className="form-label">Diagnosis</label>
          <input className="input-field" placeholder="e.g. Viral Fever, Common Cold" value={form.diagnosis} onChange={e=>setForm({...form,diagnosis:e.target.value})}/>
        </div>
        <div style={{marginBottom:14}}>
          <label className="form-label">Tests Recommended</label>
          <input className="input-field" placeholder="e.g. CBC, Blood Sugar, X-Ray" value={form.tests} onChange={e=>setForm({...form,tests:e.target.value})}/>
        </div>
        <div>
          <label className="form-label">Doctor Notes</label>
          <input className="input-field" placeholder="Additional notes" value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})}/>
        </div>
      </div>
      {/* Medicines */}
      <div className="card" style={{marginBottom:20}}>
        <div className="section-heading">💊 Prescribed Medicines</div>
        <p style={{fontSize:13,color:'var(--text-muted)',marginBottom:14}}>Enter up to 10 medicines and tick when to take each dose</p>
        <div style={{overflowX:'auto'}}>
          <table style={{width:'100%',borderCollapse:'collapse',fontSize:13}}>
            <thead>
              <tr style={{background:'var(--sidebar-bg)'}}>
                <th style={{padding:'10px 8px',color:'var(--accent-sky)',fontWeight:600,width:36,textAlign:'center'}}>#</th>
                <th style={{padding:'10px 8px',color:'var(--accent-sky)',fontWeight:600,textAlign:'left'}}>Medicine Name & Dosage</th>
                {TIMING.map(t=><th key={t} style={{padding:'10px 8px',color:'var(--accent-sky)',fontWeight:600,width:90,textAlign:'center'}}>{t}</th>)}
              </tr>
            </thead>
            <tbody>
              {meds.map((m,i)=>(
                <tr key={i} style={{background:i%2===0?'var(--bg-card)':'var(--bg-mid)'}}>
                  <td style={{padding:'8px',textAlign:'center',color:'var(--text-muted)',fontWeight:600}}>{i+1}</td>
                  <td style={{padding:'8px'}}>
                    <input className="input-field" placeholder={`Medicine ${i+1} & dose`} value={m.name} onChange={e=>setMed(i,'name',e.target.value)} style={{fontSize:13,padding:'8px 10px'}}/>
                  </td>
                  {['morning','afternoon','evening','night'].map(t=>(
                    <td key={t} style={{padding:'8px',textAlign:'center'}}>
                      <input type="checkbox" checked={m[t]} onChange={e=>setMed(i,t,e.target.checked)} style={{width:16,height:16,accentColor:'var(--accent-2)',cursor:'pointer'}}/>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <button className="btn btn-secondary" style={{marginTop:12}} onClick={()=>setMeds(Array.from({length:10},()=>({name:'',morning:false,afternoon:false,evening:false,night:false})))}>Clear All</button>
      </div>
      {/* Save */}
      <div style={{display:'flex',gap:12,alignItems:'center',flexWrap:'wrap'}}>
        <button className="btn btn-primary" style={{padding:'13px 36px',fontSize:15}} onClick={save} disabled={loading}>{loading?'Saving...':'Save Visit'}</button>
        <button className="btn btn-secondary" style={{padding:'13px 36px',fontSize:15}} onClick={printRx}>🖨 Print Prescription</button>
        {status&&<span style={{fontSize:14,color:status.includes('Error')?'var(--danger)':'var(--success)'}}>{status}</span>}
      </div>
    </div>
  )
}