import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

export default function Auth({ onClose }) {
  const { register, login } = useAuth()
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', surname: '', phone: '', password: '', confirm: '' })
  const [error, setError] = useState('')

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (mode === 'register') {
      if (!form.name || !form.surname || !form.phone || !form.password) {
        setError('Barcha maydonlarni to\'ldiring')
        return
      }
      if (form.password !== form.confirm) {
        setError('Parollar mos kelmadi')
        return
      }
      if (form.password.length < 4) {
        setError('Parol kamida 4 belgidan iborat bo\'lishi kerak')
        return
      }
      const res = register(form.name, form.surname, form.phone, form.password)
      if (!res.ok) { setError(res.error); return }
      onClose()
    } else {
      if (!form.phone || !form.password) {
        setError('Telefon va parolni kiriting')
        return
      }
      const res = login(form.phone, form.password)
      if (!res.ok) { setError(res.error); return }
      onClose()
    }
  }

  return (
    <div className="modal" onClick={onClose}>
      <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close auth-close" onClick={onClose}>×</button>

        <div className="auth-header">
          <span className="logo-icon auth-logo-icon">💈</span>
          <h2>TILLO<span className="gold">BARBER</span></h2>
          <p>{mode === 'login' ? 'Hisobingizga kiring' : 'Yangi hisob yarating'}</p>
        </div>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          {mode === 'register' && (
            <div className="auth-row">
              <input name="name" placeholder="Ism" value={form.name} onChange={handleChange} required />
              <input name="surname" placeholder="Familiya" value={form.surname} onChange={handleChange} required />
            </div>
          )}
          <input name="phone" type="tel" placeholder="Telefon raqam (masalan: 901234567)" value={form.phone} onChange={handleChange} required />
          <input name="password" type="password" placeholder="Parol" value={form.password} onChange={handleChange} required />
          {mode === 'register' && (
            <input name="confirm" type="password" placeholder="Parolni takrorlang" value={form.confirm} onChange={handleChange} required />
          )}
          <button type="submit" className="btn-primary auth-btn">
            {mode === 'login' ? 'Kirish' : 'Ro\'yxatdan o\'tish'}
          </button>
        </form>

        <div className="auth-switch">
          {mode === 'login' ? (
            <p>Hisobingiz yo'qmi? <button onClick={() => { setMode('register'); setError('') }}>Ro\'yxatdan o\'ting</button></p>
          ) : (
            <p>Hisobingiz bormi? <button onClick={() => { setMode('login'); setError('') }}>Kiring</button></p>
          )}
        </div>
      </div>
    </div>
  )
}
