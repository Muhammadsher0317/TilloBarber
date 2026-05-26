import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { sendTelegramMessage, formatOrderMessage } from '../services/telegram'

const OrderContext = createContext()

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState([])

  useEffect(() => {
    const saved = localStorage.getItem('tillobarber_orders')
    if (saved) {
      try { setOrders(JSON.parse(saved)) } catch { }
    }

    const handleSync = () => {
      const s = localStorage.getItem('tillobarber_orders')
      if (s) { try { setOrders(JSON.parse(s)) } catch { } }
    }

    window.addEventListener('storage', handleSync)
    window.addEventListener('orders-updated', handleSync)
    return () => {
      window.removeEventListener('storage', handleSync)
      window.removeEventListener('orders-updated', handleSync)
    }
  }, [])

  const syncOrders = useCallback((updated) => {
    setOrders(updated)
    localStorage.setItem('tillobarber_orders', JSON.stringify(updated))
    window.dispatchEvent(new Event('orders-updated'))
  }, [])

  const addOrder = useCallback((order) => {
    const updated = [...orders, order]
    syncOrders(updated)
    sendTelegramMessage(formatOrderMessage(order, 'yangi'))
  }, [orders, syncOrders])

  const updateOrderStatus = useCallback((orderId, newStatus) => {
    const updated = orders.map(o =>
      o.id === orderId ? { ...o, status: newStatus } : o
    )
    syncOrders(updated)
    const order = updated.find(o => o.id === orderId)
    if (order) sendTelegramMessage(formatOrderMessage(order, 'status'))
  }, [orders, syncOrders])

  const cancelOrder = useCallback((orderId) => {
    const updated = orders.map(o =>
      o.id === orderId ? { ...o, status: 'Bekor qilindi' } : o
    )
    syncOrders(updated)
    const order = updated.find(o => o.id === orderId)
    if (order) sendTelegramMessage(formatOrderMessage(order, 'status'))
  }, [orders, syncOrders])

  const getUserOrders = useCallback((userId) => {
    return orders.filter(o => o.userId === userId).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  }, [orders])

  const getAllOrders = useCallback(() => {
    return [...orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  }, [orders])

  return (
    <OrderContext.Provider value={{
      orders,
      addOrder,
      updateOrderStatus,
      cancelOrder,
      getUserOrders,
      getAllOrders,
    }}>
      {children}
    </OrderContext.Provider>
  )
}

export const useOrders = () => useContext(OrderContext)
