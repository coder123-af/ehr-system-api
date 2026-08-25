import { useState } from 'react'
import Sidebar  from './Sidebar.jsx'
import TopBar   from './TopBar.jsx'
import Toast    from './Toast.jsx'

import Home            from './panels/Home.jsx'
import ViewPatients    from './panels/ViewPatients.jsx'
import SearchPatient   from './panels/SearchPatient.jsx'
import AddPatient      from './panels/AddPatient.jsx'
import UpdatePatient   from './panels/UpdatePatient.jsx'
import MedicalActions  from './panels/MedicalActions.jsx'
import MedicalTimeline from './panels/MedicalTimeline.jsx'
import UploadReports   from './panels/UploadReports.jsx'
import PatientSummary  from './panels/PatientSummary.jsx'
import ManageAccounts  from './panels/ManageAccounts.jsx'
import LoginHistory    from './panels/LoginHistory.jsx'
import AccountSettings from './panels/AccountSettings.jsx'
import BMIHistory      from './panels/BMIHistory.jsx'
import HealthTrends    from './panels/HealthTrends.jsx'
import HospitalPanel   from './panels/HospitalPanel.jsx'
import MyRecords       from './panels/MyRecords.jsx'

const MAP = {
  home: Home, patients: ViewPatients, search: SearchPatient,
  add: AddPatient, update: UpdatePatient, medical: MedicalActions,
  timeline: MedicalTimeline, upload: UploadReports, summary: PatientSummary,
  accounts: ManageAccounts, history: LoginHistory, settings: AccountSettings,
  bmi: BMIHistory, trends: HealthTrends, hospitals: HospitalPanel,
  records: MyRecords, profile: AddPatient
}

// Translations for UI labels
export const T = {
  en: {
    home:'Home', patients:'View Patients', search:'Search Patient',
    add:'Add Patient', update:'Update Patient', medical:'Medical Actions',
    timeline:'Medical Timeline', upload:'Upload Reports', summary:'Patient Summary',
    accounts:'Manage Accounts', history:'Login History', settings:'Account Settings',
    bmi:'BMI History', trends:'Health Trends', hospitals:'Hospitals',
    records:'My Records', profile:'My Profile', logout:'Logout'
  },
  hi: {
    home:'होम', patients:'मरीज देखें', search:'मरीज खोजें',
    add:'मरीज जोड़ें', update:'मरीज अपडेट करें', medical:'चिकित्सा क्रियाएं',
    timeline:'चिकित्सा टाइमलाइन', upload:'रिपोर्ट अपलोड', summary:'मरीज सारांश',
    accounts:'खाते प्रबंधित करें', history:'लॉगिन इतिहास', settings:'खाता सेटिंग्स',
    bmi:'BMI इतिहास', trends:'स्वास्थ्य प्रवृत्ति', hospitals:'अस्पताल',
    records:'मेरे रिकॉर्ड', profile:'मेरी प्रोफाइल', logout:'लॉगआउट'
  },
  te: {
    home:'హోమ్', patients:'రోగులను చూడండి', search:'రోగిని వెతకండి',
    add:'రోగిని జోడించండి', update:'రోగిని నవీకరించండి', medical:'వైద్య చర్యలు',
    timeline:'వైద్య కాలరేఖ', upload:'నివేదిక అప్లోడ్', summary:'రోగి సారాంశం',
    accounts:'ఖాతాలు నిర్వహించండి', history:'లాగిన్ చరిత్ర', settings:'ఖాతా సెట్టింగులు',
    bmi:'BMI చరిత్ర', trends:'ఆరోగ్య ధోరణులు', hospitals:'ఆసుపత్రులు',
    records:'నా రికార్డులు', profile:'నా ప్రొఫైల్', logout:'లాగ్అవుట్'
  }
}

export default function Dashboard() {
  const role     = localStorage.getItem('cv_role')     || 'Patient'
  const name     = localStorage.getItem('cv_name')     || ''
  const username = localStorage.getItem('cv_username') || ''

  const [active, setActive] = useState('home')
  const [lang,   setLang]   = useState('en')

  const Panel = MAP[active] || Home

  return (
    <div style={{ display:'flex', minHeight:'100vh', background:'var(--bg-deep)' }}>
      <Sidebar
        role={role} name={name}
        onNav={setActive} active={active}
        lang={lang}
      />
      <div style={{
        marginLeft: 'var(--sidebar-w)',
        marginTop:  'var(--topbar-h)',
        flex: 1
      }}>
        <TopBar
          role={role} name={name} username={username}
          lang={lang} setLang={setLang}
        />
        {/* key={lang} forces panel re-render when language changes */}
        <Panel
          key={active + lang}
          role={role} name={name}
          username={username} lang={lang}
        />
      </div>
      <Toast />
    </div>
  )
}