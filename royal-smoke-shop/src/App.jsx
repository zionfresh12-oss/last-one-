import React from 'react'
import { Routes, Route, NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart, Search, Store, Home as HomeIcon, Info, Package } from 'lucide-react'
import Home from './pages/Home.jsx'
import Catalog from './pages/Catalog.jsx'
import Product from './pages/Product.jsx'
import Cart from './pages/Cart.jsx'
import Checkout from './pages/Checkout.jsx'
import About from './pages/About.jsx'
import NotFound from './pages/NotFound.jsx'
import { CartProvider, useCart } from './store/cart.js'

function Nav(){
  const { count } = useCart()
  return (
    <div className="nav">
      <div className="inner container">
        <NavLink to="/" className="brand">
          <motion.div
            initial={{ rotate: -12, scale: .9 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ type:'spring', stiffness: 200, damping: 12 }}
            className="badge"
            aria-label="Royal Smoke Shop logo"
          >
            👑
          </motion.div>
          <span>Royal Smoke Shop</span>
        </NavLink>
        <nav className="row" aria-label="Primary">
          <NavLink to="/" className="link"><HomeIcon size={18}/> Home</NavLink>
          <NavLink to="/catalog" className="link"><Store size={18}/> Catalog</NavLink>
          <NavLink to="/about" className="link"><Info size={18}/> About</NavLink>
        </nav>
        <div className="actions">
          <NavLink to="/catalog" className="btn" aria-label="Search catalog"><Search size={18}/> Search</NavLink>
          <NavLink to="/cart" className="btn" aria-label={`Cart with ${count} items`}>
            <ShoppingCart size={18}/> <span className="kbd">{count}</span>
          </NavLink>
        </div>
      </div>
    </div>
  )
}

function Footer(){
  return (
    <footer className="footer">
      <div className="container row" style={{justifyContent:'space-between'}}>
        <div>© {new Date().getFullYear()} Royal Smoke Shop</div>
        <div className="muted">Demo store — no real payments</div>
      </div>
    </footer>
  )
}

const page = {
  initial:{ opacity:0, y: 24 },
  animate:{ opacity:1, y: 0 },
  exit:{ opacity:0, y: -24 },
  transition:{ duration:.35, ease:[.22,.65,.33,1] }
}

function Shell(){
  return (
    <div>
      <Nav/>
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<motion.main {...page}><Home/></motion.main>} />
          <Route path="/catalog" element={<motion.main {...page}><Catalog/></motion.main>} />
          <Route path="/product/:slug" element={<motion.main {...page}><Product/></motion.main>} />
          <Route path="/cart" element={<motion.main {...page}><Cart/></motion.main>} />
          <Route path="/checkout" element={<motion.main {...page}><Checkout/></motion.main>} />
          <Route path="/about" element={<motion.main {...page}><About/></motion.main>} />
          <Route path="*" element={<motion.main {...page}><NotFound/></motion.main>} />
        </Routes>
      </AnimatePresence>
      <Footer/>
    </div>
  )
}

export default function App(){
  return <CartProvider><Shell/></CartProvider>
}
