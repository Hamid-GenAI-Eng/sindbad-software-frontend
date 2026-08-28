import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Lock, ChevronRight, Loader2 } from "lucide-react";
import heroPark from "@/assets/hero-park.jpg";
import logo from "@/assets/sindbad-logo.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Login — Sindbad Daska" },
      { name: "description", content: "Login to the Sindbad Daska Arcade Management System." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("sindbad-token", data.token);
        navigate({ to: "/dashboard" });
      } else {
        setError(data.message || "Invalid credentials");
      }
    } catch (err) {
      setError("Server is unreachable. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center p-4">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroPark}
          alt="Arcade games at Sindbad Daska indoor park"
          className="h-full w-full object-cover"
        />
        {/* Dark gradient overlay for readability and "arcade" vibe */}
        <div className="absolute inset-0 bg-brand-deep/80 backdrop-blur-[2px]" />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-deep/90 via-background/60 to-primary/20" />
      </div>

      {/* Login Card (Glassmorphism) */}
      <main className="relative z-10 w-full max-w-[420px] rounded-3xl border border-white/10 bg-card/60 p-8 shadow-2xl backdrop-blur-xl">
        <div className="flex flex-col items-center mb-8">
          <img src={logo} alt="Sindbad Daska Logo" className="h-20 w-auto mb-4 drop-shadow-lg" />
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            Welcome Back
          </h1>
          <p className="text-sm text-sidebar-foreground mt-1 text-center">
            Sign in to manage park operations, tickets, and revenue.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="text-[13px] font-semibold text-white/90" htmlFor="email">
              Email Address
            </label>
            <div className="relative mt-1.5 flex items-center rounded-xl border border-white/20 bg-background/50 focus-within:border-primary/60 focus-within:bg-background/80 transition-colors">
              <Mail className="absolute left-3 size-4 text-white/50" />
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@sindbaddaska.com"
                required
                className="h-11 w-full bg-transparent pl-10 pr-4 text-sm text-white placeholder:text-white/40 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label className="text-[13px] font-semibold text-white/90" htmlFor="password">
                Password
              </label>
              <a href="#" className="text-[12px] font-medium text-primary hover:text-primary/80 transition-colors">
                Forgot password?
              </a>
            </div>
            <div className="relative mt-1.5 flex items-center rounded-xl border border-white/20 bg-background/50 focus-within:border-primary/60 focus-within:bg-background/80 transition-colors">
              <Lock className="absolute left-3 size-4 text-white/50" />
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="h-11 w-full bg-transparent pl-10 pr-4 text-sm text-white placeholder:text-white/40 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="remember"
              className="size-4 rounded border-white/20 bg-background/50 accent-primary"
            />
            <label htmlFor="remember" className="text-[13px] font-medium text-white/70 cursor-pointer select-none">
              Remember me for 30 days
            </label>
          </div>

          {error && (
            <div className="rounded-xl bg-red-500/10 border border-red-500/20 p-3 text-sm text-red-400 text-center">
              {error}
            </div>
          )}

          <button 
            type="submit"
            disabled={isLoading}
            className="group relative flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-brand text-base font-bold text-primary-foreground shadow-card transition-all hover:opacity-90 hover:shadow-lg hover:shadow-primary/20 mt-4 overflow-hidden disabled:opacity-70 disabled:cursor-not-allowed"
          >
            <span className="relative z-10 flex items-center gap-2">
              {isLoading ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Verifying...
                </>
              ) : (
                <>
                  Sign In
                  <ChevronRight className="size-4 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </span>
            {/* Glossy overlay effect */}
            <div className="absolute inset-0 z-0 bg-gradient-to-t from-black/10 to-transparent" />
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-xs text-white/50">
            Secure connection • Sindbad Daska Admin Portal
          </p>
        </div>
      </main>
    </div>
  );
}
