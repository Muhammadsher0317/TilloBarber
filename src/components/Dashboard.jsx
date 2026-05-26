import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useOrders } from '../context/OrderContext'

export default function Dashboard({ onBack }) {
  const { user, logout } = useAuth()
  const { getUserOrders, cancelOrder } = useOrders()
  const [activeTab, setActiveTab] = useState('all')

  const userOrders = getUserOrders(user?.id)

  const filteredOrders = activeTab === 'all'
    ? userOrders
    : userOrders.filter(o => o.status === activeTab)

  const stats = {
    total: userOrders.length,
    pending: userOrders.filter(o => o.status === 'Kutilmoqda').length,
    confirmed: userOrders.filter(o => o.status === 'Tasdiqlandi').length,
    done: userOrders.filter(o => o.status === 'Bajarildi').length,
    cancelled: userOrders.filter(o => o.status === 'Bekor qilindi').length,
  }

  const statusClass = (status) => {
    switch (status) {
      case 'Kutilmoqda': return 'status-pending'
      case 'Tasdiqlandi': return 'status-confirmed'
      case 'Bajarildi': return 'status-done'
      case 'Bekor qilindi': return 'status-cancelled'
      default: return ''
    }
  }

  return (
    <section className="dashboard-section">
      <div className="dashboard-container">
        <button className="order-back" onClick={onBack}>← Bosh sahifa</button>

        <div className="dashboard-header">
          <div className="dashboard-user">
            <div className="dashboard-avatar">{user?.name?.[0]}{user?.surname?.[0]}</div>
            <div>
              <h2>{user?.name} {user?.surname}</h2>
              <p>{user?.phone}</p>
            </div>
          </div>
          <button className="btn-secondary logout-btn" onClick={() => { logout(); onBack() }}>
            Chiqish
          </button>
        </div>

        <div className="dashboard-stats">
          <div className="stat-card">
            <span className="stat-number">{stats.total}</span>
            <span className="stat-label">Jami</span>
          </div>
          <div className="stat-card">
            <span className="stat-number" style={{ color: '#ffc107' }}>{stats.pending}</span>
            <span className="stat-label">Kutilmoqda</span>
          </div>
          <div className="stat-card">
            <span className="stat-number" style={{ color: '#2196F3' }}>{stats.confirmed}</span>
            <span className="stat-label">Tasdiqlangan</span>
          </div>
          <div className="stat-card">
            <span className="stat-number" style={{ color: '#4CAF50' }}>{stats.done}</span>
            <span className="stat-label">Bajarilgan</span>
          </div>
          <div className="stat-card">
            <span className="stat-number" style={{ color: '#f44336' }}>{stats.cancelled}</span>
            <span className="stat-label">Bekor qilingan</span>
          </div>
        </div>

        <div className="dash-tabs">
          {['all', 'Kutilmoqda', 'Tasdiqlandi', 'Bajarildi', 'Bekor qilindi'].map(tab => (
            <button
              key={tab}
              className={`dash-tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === 'all' ? 'Barcha' : tab}
            </button>
          ))}
        </div>

        {filteredOrders.length === 0 ? (
          <div className="dashboard-empty">
            <span>📋</span>
            <h4>Buyurtmalar topilmadi</h4>
            <p>{activeTab === 'all' ? 'Hali buyurtmalar yo\'q. Birinchi buyurtmangizni bering!' : `"${activeTab}" statusidagi buyurtmalar yo'q`}</p>
            {activeTab === 'all' && (
              <button className="btn-primary" onClick={() => onBack('order')}>Buyurtma berish</button>
            )}
          </div>
        ) : (
          <div className="orders-list">
            {filteredOrders.map(o => (
              <div key={o.id} className="order-card">
                <div className="order-card-header">
                  <div className="order-card-style">
                    <span>💈</span>
                    <div>
                      <h4>{o.style?.name || 'Still'}</h4>
                      <p>{o.date} soat {o.time}</p>
                    </div>
                  </div>
                  <span className={`order-status ${statusClass(o.status)}`}>{o.status}</span>
                </div>
                <div className="order-card-body">
                  <div className="order-info-item">
                    <span>Narxi</span>
                    <strong>{(o.style?.price || 0).toLocaleString()} so'm</strong>
                  </div>
                  <div className="order-info-item">
                    <span>Vaqt</span>
                    <strong>{o.style?.time || '-'}</strong>
                  </div>
                  {o.note && (
                    <div className="order-info-item">
                      <span>Izoh</span>
                      <strong>{o.note}</strong>
                    </div>
                  )}
                </div>
                {o.status === 'Kutilmoqda' && (
                  <div className="order-card-actions">
                    <button className="cancel-btn" onClick={() => cancelOrder(o.id)}>Bekor qilish</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
