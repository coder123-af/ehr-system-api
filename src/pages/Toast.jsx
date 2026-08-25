import { useState, useEffect } from 'react'

let _add = null
export function toast(msg, type='info') { if(_add) _add(msg,type) }

export default function Toast() {
  const [list, setList] = useState([])
  useEffect(() => {
    _add = (msg,type) => {
      const id = Date.now()
      setList(l=>[...l,{id,msg,type}])
      setTimeout(()=>setList(l=>l.filter(x=>x.id!==id)),3500)
    }
    return ()=>{_add=null}
  },[])
  const icons={success:'✓',error:'✕',info:'ℹ'}
  return (
    <div style={{position:'fixed',bottom:28,right:28,zIndex:9999,display:'flex',flexDirection:'column',gap:10}}>
      {list.map(t=>(
        <div key={t.id} className={`toast toast-${t.type}`}>
          {icons[t.type]}{'  '}{t.msg}
        </div>
      ))}
    </div>
  )
}