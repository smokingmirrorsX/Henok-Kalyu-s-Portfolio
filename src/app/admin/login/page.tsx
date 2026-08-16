"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Lock, Eye, EyeOff, Film } from "lucide-react";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (res.ok) {
        router.push("/admin");
      } else {
        const data = await res.json();
        setError(data.error || "Invalid password");
      }
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ background: "#0A0A0A" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="w-full max-w-sm mx-4"
      >
        <div className="flex items-center justify-center gap-3 mb-10">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center"
            style={{ background: "#C9A84C" }}
          >
            <Film className="w-5 h-5" style={{ color: "#0A0A0A" }} />
          </div>
          <div>
            <h1
              style={{
                fontFamily: "var(--font-outfit)",
                fontSize: "18px",
                fontWeight: 600,
                color: "#F5F5F5",
              }}
            >
              Admin Access
            </h1>
            <p
              style={{
                fontFamily: "var(--font-outfit)",
                fontSize: "12px",
                color: "#666",
              }}
            >
              Portfolio CMS
            </p>
          </div>
        </div>

        <div
          className="rounded-xl p-6"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid #222",
          }}
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                className="block mb-2"
                style={{
                  fontFamily: "var(--font-outfit)",
                  fontSize: "13px",
                  color: "#888",
                }}
              >
                Password
              </label>
              <div className="relative">
                <Lock
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
                  style={{ color: "#444" }}
                />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  required
                  autoFocus
                  className="w-full rounded-lg px-10 py-3 text-sm outline-none transition-all duration-200 focus:ring-2 focus:ring-[#C9A84C]/30"
                  style={{
                    fontFamily: "var(--font-outfit)",
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid #333",
                    color: "#F5F5F5",
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: "#555" }}
                  tabIndex={-1}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p
                className="text-sm rounded-lg px-3 py-2"
                style={{
                  fontFamily: "var(--font-outfit)",
                  color: "#f87171",
                  background: "rgba(248, 113, 113, 0.08)",
                  border: "1px solid rgba(248, 113, 113, 0.15)",
                }}
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || !password}
              className="w-full rounded-lg py-3 text-sm font-medium transition-all duration-200 disabled:opacity-40"
              style={{
                fontFamily: "var(--font-outfit)",
                background: "#C9A84C",
                color: "#0A0A0A",
              }}
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>

        <div className="text-center mt-6">
          <a
            href="/"
            style={{
              fontFamily: "var(--font-outfit)",
              fontSize: "13px",
              color: "#555",
            }}
            className="hover:text-[#C9A84C] transition-colors"
          >
            &larr; Back to portfolio
          </a>
        </div>
      </motion.div>
    </div>
  );
}
