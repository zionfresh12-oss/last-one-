import React, { createContext, useContext, useMemo, useState } from 'react'
import { products as data } from '../data/products.js'

const CartCtx = createContext(null)

export function CartProvider({ children }){
  const [items, setItems] = useState([]) // {id, qty}

  const add = (id, qty=1) => {
    setItems(prev => {
      const found = prev.find(i => i.id === id)
      if(found){
        return prev.map(i => i.id===id ? {...i, qty: i.qty + qty} : i)
      }
      return [...prev, { id, qty }]
    })
  }
  const remove = (id) => setItems(prev => prev.filter(i => i.id !== id))
  const setQty = (id, qty) => setItems(prev => prev.map(i => i.id===id ? {...i, qty: Math.max(1, qty)} : i))
  const clear = () => setItems([])

  const detailed = useMemo(() => items.map(i => ({ ...i, product: data.find(p => p.id===i.id) })).filter(x => x.product), [items])
  const subtotal = detailed.reduce((s,i)=> s + i.product.price * i.qty, 0)
  const count = detailed.reduce((s,i)=> s + i.qty, 0)

  const value = { items, add, remove, setQty, clear, detailed, subtotal, count }
  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>
}

export const useCart = () => useContext(CartCtx)
