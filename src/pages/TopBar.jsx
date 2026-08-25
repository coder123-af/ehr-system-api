const RC={Doctor:'#22C55E',Patient:'#93C5FD',Staff:'#F59E0B',Admin:'#F97316'}
const RI={Doctor:'🩺',Patient:'👤',Staff:'👔',Admin:'🔑'}

export default function TopBar({role,name,username,lang,setLang}) {
  return (
    <div style={{position:'fixed',top:0,left:'var(--sidebar-w)',right:0,height:'var(--topbar-h)',background:'var(--bg-mid)',borderBottom:'1px solid var(--border-idle)',display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 24px',zIndex:99}}>
      <span style={{fontSize:15,fontWeight:700,color:'var(--accent-sky)'}}>CareVault EHR v1.0 — {role} Dashboard</span>
      <div style={{display:'flex',alignItems:'center',gap:12}}>
        <div style={{display:'flex',gap:4}}>
          {[['EN','en'],['हि','hi'],['తె','te']].map(([lbl,code])=>(
            <button key={code} onClick={()=>setLang(code)} style={{padding:'4px 10px',background:lang===code?'var(--accent-1)':'var(--bg-input)',border:'1px solid var(--border-idle)',borderRadius:6,color:'var(--accent-sky)',fontSize:12,fontWeight:600,cursor:'pointer',fontFamily:'Inter,sans-serif'}}>{lbl}</button>
          ))}
        </div>
        <div style={{display:'flex',alignItems:'center',gap:8,padding:'6px 12px',background:'var(--bg-input)',borderRadius:8,border:'1px solid var(--border-idle)'}}>
          <span>{RI[role]||'👤'}</span>
          <span style={{fontSize:13,fontWeight:600,color:RC[role]||'var(--text-white)'}}>{role}</span>
          <span style={{fontSize:13,color:'var(--text-muted)'}}>— {name} (@{username})</span>
        </div>
      </div>
    </div>
  )
}