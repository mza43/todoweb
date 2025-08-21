// src/context/authContext.jsx
import { createContext, useContext, useEffect, useMemo, useState } from "react"
import { auth } from "@/lib/firebase"
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  setPersistence,
  browserLocalPersistence,
  signOut,
} from "firebase/auth"

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u)
      setLoading(false)
    })
    // If we fell back to redirect, handle the result here
    getRedirectResult(auth).catch((err) => {
      console.error("Google redirect error:", err)
    })
    return () => unsub()
  }, [])

  async function signInGoogle() {
    const provider = new GoogleAuthProvider()
    await setPersistence(auth, browserLocalPersistence)
    try {
      await signInWithPopup(auth, provider)
    } catch (err) {
      // If popup blocked or a competing popup happened, fall back to redirect
      if (err?.code === "auth/popup-blocked" || err?.code === "auth/cancelled-popup-request") {
        await signInWithRedirect(auth, provider)
        return
      }
      // Surface other errors to the caller (your page shows them)
      throw err
    }
  }

  async function signInEmail(email, password) {
    await setPersistence(auth, browserLocalPersistence)
    return signInWithEmailAndPassword(auth, email, password)
  }

  const value = useMemo(
    () => ({
      user,
      loading,
      signInGoogle,
      signInEmail,
      logOut: async () => signOut(auth),
    }),
    [user, loading]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
