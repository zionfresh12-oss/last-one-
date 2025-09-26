import React, { useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard.jsx'
import { products } from '../data/products.js'
import Pagination from '../components/Pagination.jsx'

export default function Catalog(){
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')
  const [page, setPage] = useState(1)
  const perPage = 8

  const categories = ['All', ...Array.from(new Set(products.map(p=>p.category)))]

  const filtered = useMemo(()=>{
    const k = q.toLowerCase()
    return products.filter(p => 
      (cat==='All' || p.category===cat) &&
      (p.name.toLowerCase().includes(k) || p.description.toLowerCase().includes(k))
    )
  }, [q, cat])

  const pages = Math.max(1, Math.ceil(filtered.length / perPage))
  const pageItems = filtered.slice((page-1)*perPage, page*perPage)

  return (
    <div className="container">
      <h1>Catalog</h1>
      <div className="panel">
        <div className="row">
          <div className="searchbar" style={{flex:1}}>
            <input placeholder="Search products..." value={q} onChange={e=>{setQ(e.target.value); setPage(1)}} />
          </div>
          <select className="btn" value={cat} onChange={e=>{setCat(e.target.value); setPage(1)}} aria-label="Filter by category">
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div className="grid" style={{marginTop:20}}>
        {pageItems.map(p => <ProductCard key={p.id} p={p}/>)}
      </div>

      <Pagination page={page} pages={pages} onPage={setPage}/>
      {filtered.length===0 && <div className="notice">No products match your search.</div>}
    </div>
  )
}
