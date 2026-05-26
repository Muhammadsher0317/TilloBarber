import { useState, useEffect } from 'react'
import { useOrders } from '../context/OrderContext'
import { getTelegramConfig, saveTelegramConfig, testTelegramConnection } from '../services/telegram'

export default function AdminDashboard({ onBack }) {
  const { getAllOrders, updateOrderStatus } = useOrders()
  const [filter, setFilter] = useState('all')
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [showTelegram, setShowTelegram] = useState(false)
  const [tgConfig, setTgConfig] = useState(getTelegramConfig())
  const [tgStatus, setTgStatus] = useState('')

  useEffect(() => {
    setTgConfig(getTelegramConfig())
  }, [])

  const handleSaveTelegram = () => {
    saveTelegramConfig(tgConfig)
    setTgStatus('✅ Sozlamalar saqlandi')
    setTimeout(() => setTgStatus(''), 3000)
  }

  const handleTestTelegram = async () => {
    setTgStatus('⏳ Tekshirilmoqda...')
    saveTelegramConfig(tgConfig)
    const res = await testTelegramConnection()
    setTgStatus('✅ Xabar yuborildi! Telegram botingizni tekshiring.')
    setTimeout(() => setTgStatus(''), 5000)
  }

  const allOrders = getAllOrders()

  const filtered = filter === 'all'
    ? allOrders
    : allOrders.filter(o => o.status === filter)

  const stats = {
    total: allOrders.length,
    pending: allOrders.filter(o => o.status === 'Kutilmoqda').length,
    confirmed: allOrders.filter(o => o.status === 'Tasdiqlandi').length,
    done: allOrders.filter(o => o.status === 'Bajarildi').length,
    cancelled: allOrders.filter(o => o.status === 'Bekor qilindi').length,
  }

  const nextStatus = (current) => {
    switch (current) {
      case 'Kutilmoqda': return 'Tasdiqlandi'
      case 'Tasdiqlandi': return 'Bajarildi'
      case 'Bajarildi': return null
      case 'Bekor qilindi': return null
      default: return null
    }
  }

  const statusClass = (s) => {
    switch (s) {
      case 'Kutilmoqda': return 'status-pending'
      case 'Tasdiqlandi': return 'status-confirmed'
      case 'Bajarildi': return 'status-done'
      case 'Bekor qilindi': return 'status-cancelled'
      default: return ''
    }
  }

  return (
    <section className="admin-section">
      <div className="admin-container">
        <div className="admin-top">
          <button className="order-back" onClick={onBack}>← Bosh sahifa</button>
          <div className="admin-badge">🔑 Admin Panel</div>
        </div>

        <span className="section-badge">Boshqaruv paneli</span>
        <h2 className="section-title">Admin <span className="gold">Dashboard</span></h2>

        <div className="dashboard-stats admin-stats">
          <div className="stat-card">
            <span className="stat-number">{stats.total}</span>
            <span className="stat-label">Jami buyurtmalar</span>
          </div>
          <div className="stat-card" style={{ borderLeft: '3px solid #ffc107' }}>
            <span className="stat-number" style={{ color: '#ffc107' }}>{stats.pending}</span>
            <span className="stat-label">Kutilmoqda</span>
          </div>
          <div className="stat-card" style={{ borderLeft: '3px solid #2196F3' }}>
            <span className="stat-number" style={{ color: '#2196F3' }}>{stats.confirmed}</span>
            <span className="stat-label">Tasdiqlangan</span>
          </div>
          <div className="stat-card" style={{ borderLeft: '3px solid #4CAF50' }}>
            <span className="stat-number" style={{ color: '#4CAF50' }}>{stats.done}</span>
            <span className="stat-label">Bajarilgan</span>
          </div>
          <div className="stat-card" style={{ borderLeft: '3px solid #f44336' }}>
            <span className="stat-number" style={{ color: '#f44336' }}>{stats.cancelled}</span>
            <span className="stat-label">Bekor qilingan</span>
          </div>
        </div>

        <div className="dash-tabs admin-tabs">
          {['all', 'Kutilmoqda', 'Tasdiqlandi', 'Bajarildi', 'Bekor qilindi'].map(tab => (
            <button
              key={tab}
              className={`dash-tab ${filter === tab ? 'active' : ''}`}
              onClick={() => setFilter(tab)}
            >
              {tab === 'all' ? `Barcha (${stats.total})` : `${tab} (${stats[tab === 'Kutilmoqda' ? 'pending' : tab === 'Tasdiqlandi' ? 'confirmed' : tab === 'Bajarildi' ? 'done' : 'cancelled']})`}
            </button>
          ))}
        </div>

        <div className="tg-section">
          <button className="tg-toggle" onClick={() => setShowTelegram(!showTelegram)}>
            🤖 Telegram sozlamalari {showTelegram ? '▲' : '▼'}
          </button>
          {showTelegram && (
            <div className="tg-panel">
              <p className="tg-info">
                Telegram bot orqali buyurtmalar haqida xabar olish uchun quyidagi maydonlarni to'ldiring:
              </p>
              <ol className="tg-steps">
                <li>Telegramda <b>@BotFather</b> ga yozib, <code>/newbot</code> buyrug'i bilan bot yarating</li>
                <li>Olingan <b>Bot Token</b> ni quyidagi maydonga joylang</li>
                <li>Botga xabar yuboring, so'ng <b>@userinfobot</b> ga yozib <b>Chat ID</b> ingizni oling</li>
              </ol>
              <div className="tg-fields">
                <div className="tg-field">
                  <label>Bot Token</label>
                  <input
                    type="text"
                    placeholder="1234567890:ABCdefGHIjklmNOPqrstUVwxyz"
                    value={tgConfig.botToken}
                    onChange={(e) => setTgConfig({ ...tgConfig, botToken: e.target.value })}
                  />
                </div>
                <div className="tg-field">
                  <label>Chat ID</label>
                  <input
                    type="text"
                    placeholder="123456789"
                    value={tgConfig.chatId}
                    onChange={(e) => setTgConfig({ ...tgConfig, chatId: e.target.value })}
                  />
                </div>
              </div>
              {tgStatus && <div className="tg-status">{tgStatus}</div>}
              <div className="tg-actions">
                <button className="btn-primary tg-btn" onClick={handleSaveTelegram}>💾 Saqlash</button>
                <button className="btn-secondary tg-btn" onClick={handleTestTelegram}>📨 Test xabar</button>
              </div>
            </div>
          )}
        </div>

        <div className="admin-orders">
          {filtered.length === 0 ? (
            <div className="dashboard-empty">
              <span>📋</span>
              <h4>Buyurtmalar yo'q</h4>
              <p>{filter === 'all' ? 'Hali hech qanday buyurtma berilmagan.' : `"${filter}" statusidagi buyurtmalar yo'q`}</p>
            </div>
          ) : (
            filtered.map(o => (
              <div key={o.id} className={`admin-order-card ${selectedOrder?.id === o.id ? 'expanded' : ''}`}>
                <div className="admin-order-main" onClick={() => setSelectedOrder(selectedOrder?.id === o.id ? null : o)}>
                  <div className="admin-order-left">
                    <span className={`admin-order-dot ${statusClass(o.status)}`}></span>
                    <div>
                      <strong>{o.style?.name || 'Still'}</strong>
                      <span className="admin-order-user">{o.userName} — {o.userPhone}</span>
                    </div>
                  </div>
                  <div className="admin-order-center">
                    <span>{o.date}</span>
                    <span className="admin-time">{o.time}</span>
                  </div>
                  <div className="admin-order-right">
                    <span className={`order-status ${statusClass(o.status)}`}>{o.status}</span>
                    <span className="admin-arrow">{selectedOrder?.id === o.id ? '▲' : '▼'}</span>
                  </div>
                </div>

                {selectedOrder?.id === o.id && (
                  <div className="admin-order-details">
                    <div className="admin-details-grid">
                      <div className="admin-detail-item">
                        <label>Mijoz</label>
                        <span>{o.userName}</span>
                      </div>
                      <div className="admin-detail-item">
                        <label>Telefon</label>
                        <span>{o.userPhone}</span>
                      </div>
                      <div className="admin-detail-item">
                        <label>Still</label>
                        <span>{o.style?.name}</span>
                      </div>
                      <div className="admin-detail-item">
                        <label>Narxi</label>
                        <span className="gold">{(o.style?.price || 0).toLocaleString()} so'm</span>
                      </div>
                      <div className="admin-detail-item">
                        <label>Sana</label>
                        <span>{o.date}</span>
                      </div>
                      <div className="admin-detail-item">
                        <label>Vaqt</label>
                        <span>{o.time}</span>
                      </div>
                      {o.note && (
                        <div className="admin-detail-item full-width">
                          <label>Izoh</label>
                          <span>{o.note}</span>
                        </div>
                      )}
                      <div className="admin-detail-item">
                        <label>Status</label>
                        <span className={`order-status ${statusClass(o.status)}`}>{o.status}</span>
                      </div>
                      <div className="admin-detail-item">
                        <label>Buyurtma vaqti</label>
                        <span>{new Date(o.createdAt).toLocaleString('uz-UZ')}</span>
                      </div>
                    </div>

                    {nextStatus(o.status) && (
                      <div className="admin-order-actions">
                        <button
                          className="btn-primary admin-action-btn"
                          onClick={() => updateOrderStatus(o.id, nextStatus(o.status))}
                        >
                          {o.status === 'Kutilmoqda' ? '✅ Tasdiqlash' : '✅ Bajarildi deb belgilash'}
                        </button>
                        {o.status === 'Kutilmoqda' && (
                          <button
                            className="cancel-btn"
                            onClick={() => {
                              if (window.confirm('Buyurtmani bekor qilishni tasdiqlaysizmi?')) {
                                updateOrderStatus(o.id, 'Bekor qilindi')
                              }
                            }}
                          >
                            Bekor qilish
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  )
}
