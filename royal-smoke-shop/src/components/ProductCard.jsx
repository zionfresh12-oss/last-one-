import React from 'react'
import { motion } from 'framer-motion'
import { Star, ShoppingCart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { fmtPrice } from '../lib/format.js'
import { useCart } from '../store/cart.js'

export default function ProductCard({ p }){
  const { add } = useCart()
  return (
    <motion.article className="card" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}}>
      <Link to={`/product/${p.id}`} aria-label={p.name}>
        <img src={p.images[0]} alt={p.name} loading="lazy"/>
      </Link>
      <div className="pad">
        <div className="row" style={{justifyContent:'space-between'}}>
          <h3 style={{margin:'0 0 4px 0', fontSize:16}}>{p.name}</h3>
          <div className="price">{fmtPrice(p.price)}</div>
        </div>
        <div className="row muted" style={{fontSize:12}}>
          <Star size={14}/> {p.rating} • {p.category}
        </div>
        <div className="row" style={{marginTop:10}}>
          <button className="btn" onClick={()=>add(p.id,1)} aria-label={`Add ${p.name} to cart`}>
            <ShoppingCart size={16}/> Add to Cart
          </button>
          <Link className="btn" to={`/product/${p.id}`}>Details</Link>
        </div>
      </div>
    </motion.article>
  )
}
