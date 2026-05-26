import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useOrders } from '../context/OrderContext'
import { menStyles, groomStyles } from '../data/styles'

export default function OrderPage({ onBack }) {
  const { user } = useAuth()
  const { addOrder } = useOrders()
  const [category, setCategory] = useState('men')
  const [selectedStyle, setSelectedStyle] = useState(null)
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [note, setNote] = useState('')
  const [done, setDone] = useState(false)
  const [orderDetails, setOrderDetails] = useState(null)

  const styles = category === 'men' ? menStyles : groomStyles
  const today = new Date().toISOString().split('T')[0]

  const handleOrder = () => {
    if (!selectedStyle || !date || !time) return

    const order = {
      id: Date.now().toString(),
      userId: user.id,
      userName: `${user.name} ${user.surname}`,
      userPhone: user.phone,
      style: selectedStyle,
      date,
      time,
      note,
      createdAt: new Date().toISOString(),
      status: 'Kutilmoqda',
    }

    addOrder(order)
    setOrderDetails(order)
    setDone(true)
  }

  if (done) {
    return (
      <section className="order-section">
        <div className="order-success">
          <span className="success-icon">✅</span>
          <h2>Buyurtmangiz qabul qilindi!</h2>
          <p>Kutilgan vaqt: <strong>{date} {time}</strong></p>
          <div className="order-detail-card">
            <p><strong>Still:</strong> {selectedStyle.name}</p>
            <p><strong>Narxi:</strong> {selectedStyle.price.toLocaleString()} so'm</p>
            <p><strong>Vaqt:</strong> {selectedStyle.time}</p>
            <p><strong>Status:</strong> <span className="status-pending" style={{ padding: '2px 10px', borderRadius: 20, fontSize: '0.8rem' }}>Kutilmoqda</span></p>
          </div>
          <button className="btn-primary" onClick={onBack}>Bosh sahifaga qaytish</button>
        </div>
      </section>
    )
  }

  return (
    <section className="order-section">
      <div className="order-container">
        <button className="order-back" onClick={onBack}>← Orqaga</button>

        <span className="section-badge">Buyurtma berish</span>
        <h2 className="section-title" style={{ textAlign: 'center' }}>O'z <span className="gold">Stilingni</span> Tanla</h2>
        <p className="section-desc" style={{ textAlign: 'center' }}>
          {user?.name ? `${user.name}, ` : ''}O'zingizga mos uslubni toping
        </p>

        <div className="order-categories">
          <button
            className={`order-cat-btn ${category === 'men' ? 'active' : ''}`}
            onClick={() => { setCategory('men'); setSelectedStyle(null) }}
          >💈 Erkaklar uchun</button>
          <button
            className={`order-cat-btn ${category === 'groom' ? 'active' : ''}`}
            onClick={() => { setCategory('groom'); setSelectedStyle(null) }}
          >🤵 Kiyovlar uchun</button>
        </div>

        <div className="styles-grid">
          {styles.map((s) => (
            <div
              key={s.id}
              className={`style-card ${selectedStyle?.id === s.id ? 'selected' : ''}`}
              onClick={() => setSelectedStyle(s)}
            >
              <span className="style-card-icon">{s.icon}</span>
              <h4>{s.name}</h4>
              <p className="style-desc">{s.desc}</p>
              <div className="style-meta">
                <span className="style-price">{s.price.toLocaleString()} so'm</span>
                <span className="style-time">{s.time}</span>
              </div>
            </div>
          ))}
        </div>

        {selectedStyle && (
          <div className="order-form">
            <h3>Buyurtma ma'lumotlari</h3>
            <div className="order-selected">
              <span className="style-card-icon">{selectedStyle.icon}</span>
              <div>
                <strong>{selectedStyle.name}</strong>
                <span>{selectedStyle.price.toLocaleString()} so'm — {selectedStyle.time}</span>
              </div>
            </div>
            <div className="order-form-row">
              <div className="order-field">
                <label>Sana</label>
                <input type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} required />
              </div>
              <div className="order-field">
                <label>Vaqt</label>
                <input type="time" value={time} onChange={(e) => setTime(e.target.value)} required />
              </div>
            </div>
            <div className="order-field">
              <label>Qo'shimcha ma'lumot</label>
              <textarea placeholder="Maxsus talablar bo'lsa yozing..." rows="3" value={note} onChange={(e) => setNote(e.target.value)} />
            </div>
            <button className="btn-primary" onClick={handleOrder} disabled={!date || !time}>Buyurtmani tasdiqlash</button>
          </div>
        )}
      </div>
    </section>
  )
}
