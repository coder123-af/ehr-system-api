import { useNavigate } from 'react-router-dom'

export default function Welcome() {
  const nav = useNavigate()
  return (
    <div style={{minHeight:'100vh',background:'radial-gradient(ellipse at 40% 35%,#0D1F6E 0%,#050D2E 70%)',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:24}}>
      <div style={{position:'fixed',inset:0,pointerEvents:'none',backgroundImage:'linear-gradient(rgba(30,58,95,0.25) 1px,transparent 1px),linear-gradient(90deg,rgba(30,58,95,0.25) 1px,transparent 1px)',backgroundSize:'60px 60px'}}/>
      <div style={{position:'relative',textAlign:'center',marginBottom:40}}>
        <div style={{width:80,height:80,borderRadius:20,background:'linear-gradient(135deg,#1A56DB,#3B82F6)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:36,margin:'0 auto 16px',boxShadow:'0 8px 32px rgba(59,130,246,0.4)'}}>🏥</div>
        <h1 style={{fontSize:44,fontWeight:800,color:'#E2E8F0',letterSpacing:'-1px'}}>CareVault</h1>
        <p style={{fontSize:15,color:'#93C5FD',fontWeight:600,marginTop:6,letterSpacing:'0.1em'}}>ELECTRONIC HEALTH RECORDS  v1.0</p>
      </div>
      <p style={{fontSize:17,color:'#94A3B8',textAlign:'center',maxWidth:480,lineHeight:1.8,marginBottom:48,position:'relative'}}>
        Complete EHR for modern clinics.<br/>Role-based access for Doctors, Staff, Patients & Admins.
      </p>
      <div style={{display:'flex',gap:16,position:'relative'}}>
        <button className="btn btn-primary" style={{padding:'14px 48px',fontSize:16}} onClick={()=>nav('/login')}>Login</button>
        <button className="btn btn-secondary" style={{padding:'14px 48px',fontSize:16}} onClick={()=>nav('/register')}>Register</button>
      </div>
      <div style={{display:'flex',gap:20,marginTop:64,flexWrap:'wrap',justifyContent:'center',position:'relative'}}>
        {[['🩺','Medical Actions','Doctor visits, ICD-10, allergy detection'],['📋','Patient Records','Profiles, vitals, BMI, history'],['⚠️','Allergy Alerts','Medicine conflict detection'],['📈','Health Trends','BMI charts & trend analysis']].map(([icon,title,desc])=>(
          <div key={title} className="card" style={{width:190,textAlign:'center',padding:'20px 14px'}}>
            <div style={{fontSize:28,marginBottom:10}}>{icon}</div>
            <div style={{fontSize:13,fontWeight:700,color:'#93C5FD',marginBottom:6}}>{title}</div>
            <div style={{fontSize:12,color:'#94A3B8',lineHeight:1.5}}>{desc}</div>
          </div>
        ))}
      </div>
    </div>
  )
}