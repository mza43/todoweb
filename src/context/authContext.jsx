import { createContext, useContext, useState, useEffect } from "react"
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithEmailAndPassword } from "firebase/auth"
import axios from "axios"
import { app } from "@/lib/firebase"

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const auth = getAuth(app)
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)

  useEffect(() => {
    const savedUser = localStorage.getItem("user")
    const savedToken = localStorage.getItem("token")
    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser))
      setToken(savedToken)
    }
  }, [])

  async function signInGoogle() {
    const provider = new GoogleAuthProvider()
    const result = await signInWithPopup(auth, provider)

    // Firebase ID token
    const idToken = await result.user.getIdToken()

    // Send to backend
    const res = await axios.post(
      `${import.meta.env.VITE_API_BASE_URL}/auth/login`,
      { idToken }
    )

    // Save user + token
    setUser(res.data.user)
    setToken(res.data.token)
    localStorage.setItem("user", JSON.stringify(res.data.user))
    localStorage.setItem("token", res.data.token)
    return res.data
  }

  async function signInEmail(email, password) {
    const result = await signInWithEmailAndPassword(auth, email, password)
    const idToken = await result.user.getIdToken()

    const res = await axios.post(
      `${import.meta.env.VITE_API_BASE_URL}/auth/login`,
      { idToken }
    )

    setUser(res.data.user)
    setToken(res.data.token)
    localStorage.setItem("user", JSON.stringify(res.data.user))
    localStorage.setItem("token", res.data.token)
    return res.data
  }

  function signOut() {
    localStorage.removeItem("user")
    localStorage.removeItem("token")
    setUser(null)
    setToken(null)
  }

  return (
    <AuthContext.Provider value={{ user, token, signInGoogle, signInEmail, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
