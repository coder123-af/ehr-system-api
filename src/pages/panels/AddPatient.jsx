import { useState, useCallback } from 'react'
import api from '../../api.js'
import { toast } from '../Toast.jsx'

function getBMICat(b) {
  return b < 18.5 ? ' (Underweight)' : b < 25 ? ' (Normal)' : b < 30 ? ' (Overweight)' : ' (Obese)'
}

export default function AddPatient({ role, username }) {
  const isProfile = role === 'Patient'

  const [name,           setName]           = useState('')
  const [dob,            setDob]            = useState('')
  const [age,            setAge]            = useState('')
  const [gender,         setGender]         = useState('')
  const [bloodGroup,     setBloodGroup]     = useState('')
  const [contact,        setContact]        = useState('')
  const [address,        setAddress]        = useState('')
  const [occupation,     setOccupation]     = useState('')
  const [maritalStatus,  setMaritalStatus]  = useState('')
  const [weight,         setWeight]         = useState('')
  const [height,         setHeight]         = useState('')
  const [bmi,            setBmi]            = useState('')
  const [allergies,      setAllergies]      = useState('')
  const [conditions,     setConditions]     = useState('')
  const [surgeries,      setSurgeries]      = useState('')
  const [patUsername,    setPatUsername]    = useState('')
  const [status,         setStatus]         = useState('')
  const [loading,        setLoading]        = useState(false)

  // Recalculate BMI without causing input to lose focus
  function handleWeight(val) {
    setWeight(val)
    if (val && height) {
      const b = parseFloat(val) / ((parseFloat(height) / 100) ** 2)
      if (!isNaN(b) && b > 0) setBmi(b.toFixed(1) + getBMICat(b))
      else setBmi('')
    } else {
      setBmi('')
    }
  }

  function handleHeight(val) {
    setHeight(val)
    if (weight && val) {
      const b = parseFloat(weight) / ((parseFloat(val) / 100) ** 2)
      if (!isNaN(b) && b > 0) setBmi(b.toFixed(1) + getBMICat(b))
      else setBmi('')
    } else {
      setBmi('')
    }
  }

  async function save(e) {
    e.preventDefault()
    if (!name.trim()) { toast('Name is required', 'error'); return }
    setLoading(true)
    const payload = {
      name, dob, age, gender, bloodGroup, contact, address,
      occupation, maritalStatus, weight, height, bmi,
      allergies, existingConditions: conditions,
      pastSurgeries: surgeries,
      username: isProfile ? username : patUsername
    }
    try {
      if (isProfile) await api.put('/patients/profile', payload)
      else await api.post('/patients', payload)
      toast(isProfile ? 'Profile updated!' : 'Patient added!', 'success')
      setStatus(isProfile ? 'Profile saved!' : 'Patient added successfully!')
      if (!isProfile) {
        setName(''); setDob(''); setAge(''); setGender(''); setBloodGroup('')
        setContact(''); setAddress(''); setOccupation(''); setMaritalStatus('')
        setWeight(''); setHeight(''); setBmi(''); setAllergies('')
        setConditions(''); setSurgeries(''); setPatUsername('')
      }
    } catch (er) {
      const m = er.response?.data?.message || 'Error saving.'
      toast(m, 'error'); setStatus(m)
    } finally {
      setLoading(false)
    }
  }

  const inp = { className: 'input-field' }

  return (
    <div className="page-content">
      <div className="panel-header">
        <span className="panel-title">{isProfile ? '👤 My Profile' : '➕ Add Patient'}</span>
        {status && <span className="badge badge-success">{status}</span>}
      </div>

      <form onSubmit={save} autoComplete="off">
        {/* Personal */}
        <div className="card" style={{ marginBottom: 16 }}>
          <div className="section-heading">Personal Information</div>
          <div className="grid-2">
            <div>
              <label className="form-label">Full Name *</label>
              <input {...inp} placeholder="Patient full name" value={name} onChange={e => setName(e.target.value)} />
            </div>
            <div>
              <label className="form-label">Date of Birth</label>
              <input {...inp} placeholder="DD/MM/YYYY" value={dob} onChange={e => setDob(e.target.value)} />
            </div>
            <div>
              <label className="form-label">Age</label>
              <input {...inp} placeholder="Age in years" value={age} onChange={e => setAge(e.target.value)} />
            </div>
            <div>
              <label className="form-label">Gender</label>
              <select {...inp} value={gender} onChange={e => setGender(e.target.value)}>
                <option value="">-- Select --</option>
                {['Male','Female','Other','Prefer not to say'].map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>
            <div>
              <label className="form-label">Blood Group</label>
              <select {...inp} value={bloodGroup} onChange={e => setBloodGroup(e.target.value)}>
                <option value="">-- Select --</option>
                {['A+','A-','B+','B-','AB+','AB-','O+','O-'].map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>
            <div>
              <label className="form-label">Contact</label>
              <input {...inp} placeholder="+91 XXXXXXXXXX" value={contact} onChange={e => setContact(e.target.value)} />
            </div>
            <div>
              <label className="form-label">Occupation</label>
              <input {...inp} placeholder="Occupation" value={occupation} onChange={e => setOccupation(e.target.value)} />
            </div>
            <div>
              <label className="form-label">Marital Status</label>
              <select {...inp} value={maritalStatus} onChange={e => setMaritalStatus(e.target.value)}>
                <option value="">-- Select --</option>
                {['Single','Married','Divorced','Widowed'].map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>
          </div>
          <div style={{ marginTop: 4 }}>
            <label className="form-label">Address</label>
            <input {...inp} placeholder="Full address" value={address} onChange={e => setAddress(e.target.value)} />
          </div>
          {!isProfile && (
            <div style={{ marginTop: 14 }}>
              <label className="form-label">Username (optional)</label>
              <input {...inp} placeholder="patient login username" value={patUsername} onChange={e => setPatUsername(e.target.value)} />
            </div>
          )}
        </div>

        {/* Vitals */}
        <div className="card" style={{ marginBottom: 16 }}>
          <div className="section-heading">Vitals & BMI</div>
          <div className="grid-3">
            <div>
              <label className="form-label">Weight (kg)</label>
              <input
                {...inp}
                placeholder="e.g. 70"
                value={weight}
                onChange={e => handleWeight(e.target.value)}
              />
            </div>
            <div>
              <label className="form-label">Height (cm)</label>
              <input
                {...inp}
                placeholder="e.g. 170"
                value={height}
                onChange={e => handleHeight(e.target.value)}
              />
            </div>
            <div>
              <label className="form-label">BMI (auto-calculated)</label>
              <input
                {...inp}
                value={bmi}
                readOnly
                style={{ background: 'var(--bg-mid)', cursor: 'not-allowed' }}
              />
            </div>
          </div>
        </div>

        {/* Medical */}
        <div className="card" style={{ marginBottom: 20 }}>
          <div className="section-heading">Medical Information</div>
          <div style={{ marginBottom: 14 }}>
            <label className="form-label">Known Allergies</label>
            <input {...inp} placeholder="e.g. Penicillin, Aspirin" value={allergies} onChange={e => setAllergies(e.target.value)} />
          </div>
          <div style={{ marginBottom: 14 }}>
            <label className="form-label">Existing Conditions</label>
            <input {...inp} placeholder="e.g. Diabetes, Hypertension" value={conditions} onChange={e => setConditions(e.target.value)} />
          </div>
          <div>
            <label className="form-label">Past Surgeries</label>
            <input {...inp} placeholder="e.g. Appendectomy 2020" value={surgeries} onChange={e => setSurgeries(e.target.value)} />
          </div>
        </div>

        <button className="btn btn-primary" type="submit" disabled={loading}
          style={{ padding: '13px 40px', fontSize: 15 }}>
          {loading ? 'Saving...' : isProfile ? 'Save Profile' : 'Add Patient'}
        </button>
      </form>
    </div>
  )
}