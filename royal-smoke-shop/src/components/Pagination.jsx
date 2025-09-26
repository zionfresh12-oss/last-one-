import React from 'react'

export default function Pagination({ page, pages, onPage }){
  if(pages <= 1) return null
  const btn = (n,label) => (
    <button onClick={()=>onPage(n)} disabled={n===page} aria-current={n===page ? 'page' : undefined}>
      {label}
    </button>
  )
  return (
    <div className="pagination">
      {btn(Math.max(1,page-1),'Prev')}
      {Array.from({length: pages}).map((_,i)=> (
        <button key={i} onClick={()=>onPage(i+1)} disabled={i+1===page}>{i+1}</button>
      ))}
      {btn(Math.min(pages,page+1),'Next')}
    </div>
  )
}
