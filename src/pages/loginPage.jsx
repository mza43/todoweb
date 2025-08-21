// src/pages/loginPage.jsx
import { useState } from "react"
import { Link } from "react-router-dom"
import { useAuth } from "@/context/authContext"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function LoginPage() {
  const { signInGoogle, signInEmail } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function handleEmailLogin(e) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      await signInEmail(email, password)
    } catch (err) {
      setError(err?.message ?? "Login failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background px-4">
      <Card className="w-full max-w-lg rounded-2xl border-border/70 bg-card/95 backdrop-blur-sm shadow-xl">
        <CardHeader className="space-y-2 text-center">
          <CardTitle className="text-3xl font-bold">Welcome back</CardTitle>
          <p className="text-sm text-muted-foreground">Login to your account</p>
        </CardHeader>

        <CardContent className="space-y-6">
          <form onSubmit={handleEmailLogin} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Link
                  to="#"
                  className="text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
                >
                  Forgot your password?
                </Link>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </div>

            {error && (
              <div className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {error}
              </div>
            )}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Logging in…" : "Login"}
            </Button>
          </form>

          {/* --- FIXED DIVIDER --- */}
          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground whitespace-nowrap">
              Or continue with
            </span>
            <div className="h-px flex-1 bg-border" />
          </div>

          {/* Only Google */}
          <Button
            variant="outline"
            className="w-full"
            onClick={signInGoogle}
            disabled={loading}
          >
            <svg
              className="mr-2 h-4 w-4"
              viewBox="0 0 533.5 544.3"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path fill="#4285f4" d="M533.5 278.4c0-18.6-1.7-37-5.2-54.8H272v103.8h147.1c-6.3 34.1-25.3 63-54 82.3v68h87.2c51.1-47 81.2-116.2 81.2-199.3z"/>
              <path fill="#34a853" d="M272 544.3c73.4 0 135.2-24.2 180.2-65.6l-87.2-68c-24.2 16.3-55.2 25.9-93 25.9-71.5 0-132.1-48.3-153.8-113h-90v70.9c44.7 88.5 136.1 149.8 243.8 149.8z"/>
              <path fill="#fbbc05" d="M118.2 323.7c-9.5-28.5-9.5-59.6 0-88.1v-70.9h-90c-37.5 74.7-37.5 155.3 0 230.1z"/>
              <path fill="#ea4335" d="M272 106.1c39.9-.6 78.2 14.8 107.3 42.7l80.1-80.1C405.8 24.9 343.8 0 272 0 164.3 0 72.9 61.3 28.2 149.8l90 70.9C139.9 155.9 200.5 106.1 272 106.1z"/>
            </svg>
            Continue with Google
          </Button>

          <p className="text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link to="#" className="underline underline-offset-4 hover:text-foreground">
              Sign up
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
