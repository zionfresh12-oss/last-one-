import React, { useMemo, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { products } from '../data/products.js'
import { useCart } from '../store/cart.js'
import { fmtPrice } from '../lib/format.js'

export default function Product(){
  const { slug } = useParams()
  const p = useMemo(()=> products.find(x => x.id === slug), [slug])
  const { add } = useCart()
  const [img, setImg] = useState(0)

  if(!p) return <div className="container"><h1>Not found</h1><Link to="/catalog" className="btn">Back to Catalog</Link></div>

  return (
    <div className="container grid" style={{alignItems:'start'}}>
      <div className="panel" style={{gridColumn:'span 7'}}>
        <img src={p.images[img]} alt={p.name} style={{width:'100%',borderRadius:12}}/>
        <div className="row" style={{marginTop:10}}>
          {p.images.map((u,i)=>(
            <button key={i} onClick={()=>setImg(i)} className="btn" aria-label={`View image ${i+1}`}>
              <img src={u} alt={`thumb ${i+1}`} style={{width:60,height:40,objectFit:'cover',borderRadius:8}}/>
            </button>
          ))}
        </div>
      </div>
      <div style={{gridColumn:'span 5'}}>
        <h1 style={{marginTop:0}}>{p.name}</h1>
        <div className="muted">{p.category} • {p.rating}★</div>
        <h2>{fmtPrice(p.price)}</h2>
        <p>{p.description}</p>
        <div className="row">
          <button className="btn" onClick={()=>add(p.id,1)}>Add to Cart</button>
          <Link to="/cart" className="btn">Go to Cart</Link>
        </div>
        <div className="notice" style={{marginTop:14}}>
          <strong>Shipping & Returns</strong><br/>
          Ships within 2–3 days. 30-day return policy on unused items.
        </div>
      </div>
    </div>
  )
}
