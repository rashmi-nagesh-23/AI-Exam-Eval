import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [teacher, setTeacher] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('examai_token')
    const name = localStorage.getItem('examai_name')
    const id = localStorage.getItem('examai_id')
    if (token && name && id) {
      setTeacher({ token, name, id: Number(id) })
    }
    setLoading(false)
  }, [])

  const login = ({ access_token, name, teacher_id }) => {
    localStorage.setItem('examai_token', access_token)
    localStorage.setItem('examai_name', name)
    localStorage.setItem('examai_id', teacher_id)
    setTeacher({ token: access_token, name, id: teacher_id })
  }

  const logout = () => {
    localStorage.removeItem('examai_token')
    localStorage.removeItem('examai_name')
    localStorage.removeItem('examai_id')
    setTeacher(null)
  }

  return (
    <AuthContext.Provider value={{ teacher, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
