import React, { useState } from 'react'
import { useCart } from '../store/cart.js'

export default function Checkout(){
  const { detailed, clear } = useCart()
  const [placed, setPlaced] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    setPlaced(true)
    clear()
  }

  if(placed){
    return (
      <div className="container">
        <h1>Order Confirmed</h1>
        <div className="panel">
          <p>Thanks! This is a demo checkout. No real payments are processed.</p>
          <p>We emailed your (imaginary) receipt. 🚀</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <h1>Checkout</h1>
      {detailed.length===0 ? <div className="notice">Your cart is empty.</div> : null}
      <form className="grid" onSubmit={submit}>
        <div className="panel" style={{gridColumn:'span 7'}}>
          <h3>Shipping</h3>
          <div className="row">
            <input required placeholder="Full name" style={field}/>
            <input required placeholder="Phone" style={field}/>
          </div>
          <div className="row">
            <input required placeholder="Address" style={{...field, flex:2}}/>
            <input required placeholder="Apt/Suite" style={field}/>
          </div>
          <div className="row">
            <input required placeholder="City" style={field}/>
            <input required placeholder="State" style={field}/>
            <input required placeholder="ZIP" style={field}/>
          </div>
          <h3>Payment</h3>
          <div className="row">
            <input required placeholder="Card number" style={field}/>
            <input required placeholder="MM/YY" style={field}/>
            <input required placeholder="CVC" style={field}/>
          </div>
          <button className="btn" type="submit">Place Order</button>
        </div>
        <div className="panel" style={{gridColumn:'span 5'}}>
          <h3>Summary</h3>
          <ul>
            {detailed.map(({id, qty, product}) => (
              <li key={id}>{qty} × {product.name}</li>
            ))}
          </ul>
          <div className="muted">Prices are for demo purposes.</div>
        </div>
      </form>
    </div>
  )
}

const field = { padding:'10px 12px', borderRadius:12, border:'1px solid var(--border)', background:'rgba(255,255,255,.04)', color:'var(--text)' }
