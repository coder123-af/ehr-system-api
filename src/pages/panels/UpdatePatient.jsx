import { useState } from 'react'
import api from '../../api.js'
import { toast } from '../Toast.jsx'

function getBMICat(b) {
  return b < 18.5 ? ' (Underweight)' : b < 25 ? ' (Normal)' : b < 30 ? ' (Overweight)' : ' (Obese)'
}

export default function UpdatePatient() {
  const [q,       setQ]       = useState('')
  const [pid,     setPid]     = useState(null)
  const [name,    setName]    = useState('')
  const [dob,     setDob]     = useState('')
  const [age,     setAge]     = useState('')
  const [gender,  setGender]  = useState('')
  const [blood,   setBlood]   = useState('')
  const [contact, setContact] = useState('')
  const [address, setAddress] = useState('')
  const [occ,     setOcc]     = useState('')
  const [marital, setMarital] = useState('')
  const [weight,  setWeight]  = useState('')
  const [height,  setHeight]  = useState('')
  const [bmi,     setBmi]     = useState('')
  const [allergy, setAllergy] = useState('')
  const [cond,    setCond]    = useState('')
  const [surg,    setSurg]    = useState('')
  const [loading, setLoading] = useState(false)

  function fill(p) {
    setPid(p.id)
    setName(p.name || '')
    setDob(p.dob || '')
    setAge(p.age || '')
    setGender(p.gender || '')
    setBlood(p.bloodGroup || '')
    setContact(p.contact || '')
    setAddress(p.address || '')
    setOcc(p.occupation || '')
    setMarital(p.maritalStatus || '')
    setWeight(p.weight || '')
    setHeight(p.height || '')
    setBmi(p.bmi || '')
    setAllergy(p.allergies || '')
    setCond(p.existingConditions || '')
    setSurg(p.pastSurgeries || '')
  }

  function handleWeight(val) {
    setWeight(val)
    if (val && height) {
      const b = parseFloat(val) / ((parseFloat(height) / 100) ** 2)
      if (!isNaN(b) && b > 0) setBmi(b.toFixed(1) + getBMICat(b))
    }
  }

  function handleHeight(val) {
    setHeight(val)
    if (weight && val) {
      const b = parseFloat(weight) / ((parseFloat(val) / 100) ** 2)
      if (!isNaN(b) && b > 0) setBmi(b.toFixed(1) + getBMICat(b))
    }
  }

  async function search() {
    if (!q.trim()) return
    try {
      const r = await api.get(`/patients/search?q=${q}`)
      if (!r.data.length) { toast('No patient found', 'error'); return }
      fill(r.data[0])
      toast('Patient loaded: ' + r.data[0].name, 'success')
    } catch (e) { toast('Error searching', 'error') }
  }

  async function save(e) {
    e.preventDefault()
    if (!pid) return
    setLoading(true)
    try {
      await api.put(`/patients/${pid}`, {
        name, dob, age, gender, bloodGroup: blood, contact, address,
        occupation: occ, maritalStatus: marital, weight, height, bmi,
        allergies: allergy, existingConditions: cond, pastSurgeries: surg
      })
      toast('Patient updated!', 'success')
    } catch (er) {
      toast(er.response?.data?.message || 'Error updating', 'error')
    } finally {
      setLoading(false)
    }
  }

  const inp = { className: 'input-field' }

  return (
    <div className="page-content">
      <div className="panel-header">
        <span className="panel-title">✏️ Update Patient</span>
      </div>

      {/* Search */}
      <div className="card" style={{ marginBottom: 16 }}>
        <div className="section-heading">Find Patient</div>
        <div style={{ display: 'flex', gap: 10 }}>
          <input {...inp} placeholder="Patient ID or Name"
            value={q} onChange={e => setQ(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && search()} />
          <button className="btn btn-primary" onClick={search}>Load Patient</button>
        </div>
      </div>

      {/* Form */}
      {pid && (
        <form onSubmit={save} autoComplete="off">
          <div className="card" style={{ marginBottom: 16 }}>
            <div className="section-heading">Updating: {name}</div>
            <div className="grid-2">
              <div><label className="form-label">Full Name</label><input {...inp} value={name} onChange={e=>setName(e.target.value)}/></div>
              <div><label className="form-label">Date of Birth</label><input {...inp} placeholder="DD/MM/YYYY" value={dob} onChange={e=>setDob(e.target.value)}/></div>
              <div><label className="form-label">Age</label><input {...inp} value={age} onChange={e=>setAge(e.target.value)}/></div>
              <div>
                <label className="form-label">Gender</label>
                <select {...inp} value={gender} onChange={e=>setGender(e.target.value)}>
                  <option value="">-- Select --</option>
                  {['Male','Female','Other'].map(o=><option key={o} value={o}>{o}</option>)}
                </select>
              </div>
              <div>
                <label className="form-label">Blood Group</label>
                <select {...inp} value={blood} onChange={e=>setBlood(e.target.value)}>
                  <option value="">-- Select --</option>
                  {['A+','A-','B+','B-','AB+','AB-','O+','O-'].map(o=><option key={o} value={o}>{o}</option>)}
                </select>
              </div>
              <div><label className="form-label">Contact</label><input {...inp} value={contact} onChange={e=>setContact(e.target.value)}/></div>
              <div><label className="form-label">Occupation</label><input {...inp} value={occ} onChange={e=>setOcc(e.target.value)}/></div>
              <div>
                <label className="form-label">Marital Status</label>
                <select {...inp} value={marital} onChange={e=>setMarital(e.target.value)}>
                  <option value="">-- Select --</option>
                  {['Single','Married','Divorced','Widowed'].map(o=><option key={o} value={o}>{o}</option>)}
                </select>
              </div>
            </div>
            <div style={{marginTop:10}}>
              <label className="form-label">Address</label>
              <input {...inp} value={address} onChange={e=>setAddress(e.target.value)}/>
            </div>
          </div>

          <div className="card" style={{ marginBottom: 16 }}>
            <div className="section-heading">Vitals</div>
            <div className="grid-3">
              <div>
                <label className="form-label">Weight (kg)</label>
                <input {...inp} placeholder="e.g. 70" value={weight} onChange={e=>handleWeight(e.target.value)}/>
              </div>
              <div>
                <label className="form-label">Height (cm)</label>
                <input {...inp} placeholder="e.g. 170" value={height} onChange={e=>handleHeight(e.target.value)}/>
              </div>
              <div>
                <label className="form-label">BMI</label>
                <input {...inp} value={bmi} readOnly style={{background:'var(--bg-mid)',cursor:'not-allowed'}}/>
              </div>
            </div>
          </div>

          <div className="card" style={{ marginBottom: 20 }}>
            <div className="section-heading">Medical Information</div>
            <div style={{marginBottom:14}}><label className="form-label">Known Allergies</label><input {...inp} value={allergy} onChange={e=>setAllergy(e.target.value)}/></div>
            <div style={{marginBottom:14}}><label className="form-label">Existing Conditions</label><input {...inp} value={cond} onChange={e=>setCond(e.target.value)}/></div>
            <div><label className="form-label">Past Surgeries</label><input {...inp} value={surg} onChange={e=>setSurg(e.target.value)}/></div>
          </div>

          <button className="btn btn-primary" type="submit" disabled={loading}
            style={{ padding: '12px 36px' }}>
            {loading ? 'Saving...' : 'Update Patient'}
          </button>
        </form>
      )}
    </div>
  )
}