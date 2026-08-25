import { useState, useEffect, useRef } from 'react'
import api from '../../api.js'

export default function BMIHistory({role,username}) {
  const [data,setData]=useState([]);const [q,setQ]=useState('');const [loading,setLoading]=useState(false)
  const canvasRef=useRef(null)

  useEffect(()=>{ if(role==='Patient') loadMine() },[])
  useEffect(()=>{ if(data.length>0) drawChart() },[data])

  async function loadMine(){setLoading(true);try{const r=await api.get('/bmi/my');setData(r.data)}catch(e){}finally{setLoading(false)}}
  async function search(){
    if(!q.trim()) return
    setLoading(true)
    try{const r=await api.get(`/patients/search?q=${q}`);if(!r.data.length){alert('Not found');return}const b=await api.get(`/bmi/${r.data[0].id}`);setData(b.data)}
    catch(e){}finally{setLoading(false)}
  }

  function drawChart(){
    const canvas=canvasRef.current;if(!canvas||!data.length) return
    const ctx=canvas.getContext('2d')
    const W=canvas.width,H=canvas.height
    const PL=60,PR=20,PT=40,PB=60
    const cw=W-PL-PR,ch=H-PT-PB
    const bmis=data.map(d=>parseFloat(d.bmi))
    const yMin=10,yMax=45
    ctx.clearRect(0,0,W,H)

    // Background
    ctx.fillStyle='#0D1F6E';ctx.fillRect(0,0,W,H)

    // Zone bands
    const zones=[[yMax,30,'rgba(239,68,68,0.15)'],[30,25,'rgba(245,158,11,0.15)'],[25,18.5,'rgba(34,197,94,0.15)'],[18.5,yMin,'rgba(96,165,250,0.15)']]
    zones.forEach(([top,bot,color])=>{
      const y1=PT+((yMax-top)/(yMax-yMin))*ch
      const y2=PT+((yMax-bot)/(yMax-yMin))*ch
      ctx.fillStyle=color;ctx.fillRect(PL,y1,cw,y2-y1)
    })

    // Grid + Y labels
    ctx.font='11px Inter';ctx.fillStyle='#94A3B8';ctx.textAlign='right'
    ;[10,15,18.5,20,25,30,35,40,45].forEach(tick=>{
      const y=PT+((yMax-tick)/(yMax-yMin))*ch
      ctx.strokeStyle='rgba(30,58,95,0.6)';ctx.lineWidth=1
      ctx.beginPath();ctx.moveTo(PL,y);ctx.lineTo(PL+cw,y);ctx.stroke()
      ctx.fillText(tick===18.5?'18.5':tick,PL-6,y+4)
    })

    // Axes
    ctx.strokeStyle='#1E3A5F';ctx.lineWidth=2
    ctx.beginPath();ctx.moveTo(PL,PT);ctx.lineTo(PL,PT+ch);ctx.lineTo(PL+cw,PT+ch);ctx.stroke()

    if(data.length===0) return
    const n=data.length
    const xpts=data.map((_,i)=>PL+(n===1?cw/2:i*cw/(n-1)))
    const ypts=bmis.map(b=>PT+((yMax-b)/(yMax-yMin))*ch)
    const bmiColor=b=>b<18.5?'#60A5FA':b<25?'#22C55E':b<30?'#F59E0B':'#EF4444'

    // Lines
    for(let i=0;i<n-1;i++){
      const g=ctx.createLinearGradient(xpts[i],0,xpts[i+1],0)
      g.addColorStop(0,bmiColor(bmis[i]));g.addColorStop(1,bmiColor(bmis[i+1]))
      ctx.strokeStyle=g;ctx.lineWidth=2.5;ctx.lineJoin='round'
      ctx.beginPath();ctx.moveTo(xpts[i],ypts[i]);ctx.lineTo(xpts[i+1],ypts[i+1]);ctx.stroke()
    }

    // Points + labels
    data.forEach((d,i)=>{
      const c=bmiColor(bmis[i])
      ctx.fillStyle=c;ctx.beginPath();ctx.arc(xpts[i],ypts[i],6,0,Math.PI*2);ctx.fill()
      ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(xpts[i],ypts[i],3,0,Math.PI*2);ctx.fill()
      ctx.fillStyle=c;ctx.font='bold 11px Inter';ctx.textAlign='center'
      ctx.fillText(bmis[i].toFixed(1),xpts[i],ypts[i]-12)
      ctx.fillStyle='#94A3B8';ctx.font='10px Inter'
      ctx.save();ctx.translate(xpts[i]+10,PT+ch+16);ctx.rotate(Math.PI/5);ctx.fillText((d.recordedDate||d.recorded_date||'').substring(5),0,0);ctx.restore()
    })

    // Title
    ctx.fillStyle='#E2E8F0';ctx.font='bold 15px Inter';ctx.textAlign='center'
    ctx.fillText('BMI History Over Time',W/2,22)
  }

  const last=data.length?parseFloat(data[data.length-1].bmi):null
  const first=data.length?parseFloat(data[0].bmi):null
  const diff=last&&first?last-first:null
  const bmiCat=b=>b<18.5?['Underweight','#60A5FA']:b<25?['Normal','#22C55E']:b<30?['Overweight','#F59E0B']:['Obese','#EF4444']

  return (
    <div className="page-content">
      <div className="panel-header"><span className="panel-title">📈 BMI History</span></div>
      {role!=='Patient'&&(
        <div className="card" style={{marginBottom:16}}>
          <div style={{display:'flex',gap:10}}>
            <input className="input-field" placeholder="Patient ID or Name" value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==='Enter'&&search()}/>
            <button className="btn btn-primary" onClick={search}>Load Chart</button>
          </div>
        </div>
      )}
      {loading?<div className="spinner"/>:data.length===0?<div className="no-data">No BMI history recorded yet.<br/><span style={{fontSize:13}}>BMI is recorded each time the patient profile is saved with weight and height.</span></div>:(
        <>
          <div style={{background:'var(--bg-card)',border:'1px solid var(--border-idle)',borderRadius:14,padding:16,marginBottom:16,overflowX:'auto'}}>
            <canvas ref={canvasRef} width={820} height={380} style={{maxWidth:'100%',display:'block'}}/>
          </div>
          {/* Zone legend */}
          <div className="card" style={{marginBottom:16,display:'flex',gap:20,flexWrap:'wrap',alignItems:'center'}}>
            <span style={{fontSize:13,color:'var(--text-muted)',fontWeight:600}}>BMI Zones:</span>
            {[['< 18.5 Underweight','#60A5FA'],['18.5–24.9 Normal','#22C55E'],['25–29.9 Overweight','#F59E0B'],['≥ 30 Obese','#EF4444']].map(([l,c])=>(
              <div key={l} style={{display:'flex',alignItems:'center',gap:6}}>
                <div style={{width:12,height:12,background:c,borderRadius:2}}/>
                <span style={{fontSize:12,color:c,fontWeight:500}}>{l}</span>
              </div>
            ))}
          </div>
          {/* Stats */}
          <div className="grid-4">
            {last&&(()=>{const[cat,col]=bmiCat(last);return(<div className="card" style={{borderTop:`3px solid ${col}`}}><div style={{fontSize:22,fontWeight:800,color:col}}>{last.toFixed(1)}</div><div style={{fontSize:12,color:'var(--text-muted)',marginTop:4}}>Current BMI — {cat}</div></div>)})()}
            {first&&<div className="card"><div style={{fontSize:22,fontWeight:800,color:'var(--accent-sky)'}}>{first.toFixed(1)}</div><div style={{fontSize:12,color:'var(--text-muted)',marginTop:4}}>First Recorded</div></div>}
            <div className="card"><div style={{fontSize:22,fontWeight:800,color:'var(--text-white)'}}>{Math.min(...data.map(d=>parseFloat(d.bmi))).toFixed(1)} / {Math.max(...data.map(d=>parseFloat(d.bmi))).toFixed(1)}</div><div style={{fontSize:12,color:'var(--text-muted)',marginTop:4}}>Min / Max</div></div>
            {diff!==null&&<div className="card"><div style={{fontSize:22,fontWeight:800,color:diff>0?'var(--danger)':diff<0?'var(--success)':'var(--text-muted)'}}>{diff>0?'+':''}{diff.toFixed(1)}</div><div style={{fontSize:12,color:'var(--text-muted)',marginTop:4}}>{diff>0.05?'Rising':diff<-0.05?'Falling':'Stable'} Trend</div></div>}
          </div>
        </>
      )}
    </div>
  )
}