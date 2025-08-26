// src/pages/loginPage.jsx
import { useState } from "react";
import { useAuth } from "@/context/authContext";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  const { signInGoogle, signInEmail } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  async function handleEmailLogin(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await signInEmail(email, password);
      navigate("/"); // your dashboard route
    } catch (err) {
      setError(err?.message ?? "Login failed");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleLogin() {
    setLoading(true);
    setError(null);
    try {
      await signInGoogle();
      navigate("/"); // your dashboard route
    } catch (err) {
      setError(err?.message ?? "Google login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    // Hard-center relative to the viewport, regardless of parents
    <div className="fixed inset-0 grid place-items-center p-4">
      {/* soft background accents */}
      <div className="pointer-events-none fixed -top-32 -left-24 h-[28rem] w-[28rem] rounded-full bg-rose-500/10 blur-3xl" />
      <div className="pointer-events-none fixed -bottom-24 -right-24 h-[28rem] w-[28rem] rounded-full bg-indigo-500/10 blur-3xl" />

      {/* content */}
      <div className="w-full max-w-md">
        {/* brand */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="grid place-items-center h-10 w-10 rounded-full bg-rose-600 text-white shadow-sm" />
          <span className="text-base font-semibold tracking-wide">ProductName</span>
        </div>

        <Card className="border-0 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.2)]">
          <CardContent className="p-6 sm:p-8">
            <div className="text-center space-y-1 mb-4">
              <p className="text-sm text-zinc-500">
                Welcome back! <span aria-hidden>👋</span>
              </p>
              <div className="text-2xl font-semibold">Login to your account</div>
            </div>

            <form onSubmit={handleEmailLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Username</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-11"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-11"
                />
              </div>

              {error && (
                <div className="text-sm text-red-600 bg-red-50 border border-red-100 p-2 rounded-md">
                  {error}
                </div>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full h-11 font-semibold tracking-wide"
              >
                {loading ? "Signing in…" : "Login"}
              </Button>
            </form>

            {/* divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center" aria-hidden>
                <div className="w-full border-t border-zinc-200" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-3 text-zinc-500">Or</span>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full h-11 justify-center gap-2"
            >
              <GoogleIcon className="h-5 w-5" />
              Login with Gmail
            </Button>

            <p className="mt-6 text-center text-xs text-zinc-500">
              By continuing, you agree to our{" "}
              <a href="#" className="underline underline-offset-4">Terms</a> and{" "}
              <a href="#" className="underline underline-offset-4">Privacy Policy</a>.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function GoogleIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M12 10.2v3.84h5.45c-.24 1.24-1.48 3.63-5.45 3.63-3.28 0-5.95-2.72-5.95-6.07S8.72 5.56 12 5.56c1.86 0 3.11.79 3.82 1.48l2.6-2.5C17.05 3.21 14.74 2.3 12 2.3 6.97 2.3 2.9 6.37 2.9 11.4S6.97 20.5 12 20.5c6.91 0 9.59-4.83 9.59-7.36 0-.5-.05-.86-.12-1.24H12z"
      />
    </svg>
  );
}
