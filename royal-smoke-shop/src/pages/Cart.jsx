import React from 'react'
import { useCart } from '../store/cart.js'
import { Link } from 'react-router-dom'
import { fmtPrice } from '../lib/format.js'

export default function Cart(){
  const { detailed, setQty, remove, subtotal } = useCart()
  const shipping = detailed.length ? 7.99 : 0
  const taxes = subtotal * 0.07
  const total = subtotal + shipping + taxes

  return (
    <div className="container">
      <h1>Your Cart</h1>
      {detailed.length===0 ? (
        <div className="notice">Cart is empty. <Link to="/catalog">Find something you love →</Link></div>
      ) : (
        <div className="panel">
          <table className="table">
            <thead>
              <tr><th>Item</th><th>Price</th><th>Qty</th><th>Subtotal</th><th></th></tr>
            </thead>
            <tbody>
              {detailed.map(({id, qty, product})=> (
                <tr key={id}>
                  <td>
                    <div className="row">
                      <img src={product.images[0]} alt={product.name} style={{width:72,height:48,objectFit:'cover',borderRadius:8}}/>
                      <div>
                        <div>{product.name}</div>
                        <div className="muted" style={{fontSize:12}}>{product.category}</div>
                      </div>
                    </div>
                  </td>
                  <td>{fmtPrice(product.price)}</td>
                  <td>
                    <div className="qty">
                      <button onClick={()=>setQty(id, qty-1)}>-</button>
                      <span>{qty}</span>
                      <button onClick={()=>setQty(id, qty+1)}>+</button>
                    </div>
                  </td>
                  <td>{fmtPrice(product.price * qty)}</td>
                  <td><button className="btn" onClick={()=>remove(id)}>Remove</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="row" style={{justifyContent:'flex-end', marginTop:16}}>
            <div className="panel" style={{minWidth:320}}>
              <div className="row" style={{justifyContent:'space-between'}}><span>Subtotal</span><strong>{fmtPrice(subtotal)}</strong></div>
              <div className="row" style={{justifyContent:'space-between'}}><span>Shipping</span><strong>{fmtPrice(shipping)}</strong></div>
              <div className="row" style={{justifyContent:'space-between'}}><span>Taxes</span><strong>{fmtPrice(taxes)}</strong></div>
              <hr style={{border:'none',borderTop:'1px solid var(--border)', margin:'12px 0'}}/>
              <div className="row" style={{justifyContent:'space-between', fontSize:18}}><span>Total</span><strong>{fmtPrice(total)}</strong></div>
              <Link to="/checkout" className="btn" style={{marginTop:10,width:'100%',justifyContent:'center'}}>Proceed to Checkout</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
