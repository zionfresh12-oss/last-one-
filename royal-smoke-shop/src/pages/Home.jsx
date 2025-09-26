import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { products } from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'

export default function Home(){
  const featured = products.slice(0,4)
  return (
    <div>
      <section className="hero container">
        <motion.h1 initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{duration:.5}}>
          Elevate Your Essentials
        </motion.h1>
        <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.2}}>
          A clean, modern storefront with buttery transitions — inspired by premium product pages.
          Explore glass, vapes, accessories, and more.
        </motion.p>
        <div className="cta">
          <Link to="/catalog" className="btn">Shop Catalog</Link>
          <Link to="/about" className="btn">About Us</Link>
        </div>
      </section>

      <section className="container">
        <div className="row" style={{justifyContent:'space-between', marginBottom:10}}>
          <h2 style={{margin:0}}>Featured</h2>
          <Link to="/catalog" className="muted">View all →</Link>
        </div>
        <div className="grid">
          {featured.map(p => <ProductCard key={p.id} p={p}/>)}
        </div>
      </section>
    </div>
  )
}
