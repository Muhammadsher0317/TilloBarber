import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const saved = localStorage.getItem('tillobarber_user')
    if (saved) {
      try { setUser(JSON.parse(saved)) } catch { localStorage.removeItem('tillobarber_user') }
    }
  }, [])

  const register = (name, surname, phone, password) => {
    const users = JSON.parse(localStorage.getItem('tillobarber_users') || '[]')
    if (users.find(u => u.phone === phone)) {
      return { ok: false, error: 'Bu telefon raqam allaqachon ro\'yxatdan o\'tgan' }
    }
    if (users.find(u => u.name === name && u.surname === surname)) {
      return { ok: false, error: 'Bu foydalanuvchi nomi allaqachon mavjud' }
    }
    const newUser = { id: Date.now().toString(), name, surname, phone, password }
    users.push(newUser)
    localStorage.setItem('tillobarber_users', JSON.stringify(users))
    const { password: _, ...safe } = newUser
    setUser(safe)
    localStorage.setItem('tillobarber_user', JSON.stringify(safe))
    return { ok: true }
  }

  const login = (phone, password) => {
    const users = JSON.parse(localStorage.getItem('tillobarber_users') || '[]')
    const found = users.find(u => u.phone === phone && u.password === password)
    if (!found) {
      return { ok: false, error: 'Telefon raqam yoki parol noto\'g\'ri' }
    }
    const { password: _, ...safe } = found
    setUser(safe)
    localStorage.setItem('tillobarber_user', JSON.stringify(safe))
    return { ok: true }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('tillobarber_user')
  }

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
