import { useState, FormEvent } from "react";
import { useLocation } from "wouter";
import { useRole, CurrentUser, UserRole, CustomPermissions, checkAccess } from "@/context/RoleContext";
import { UserCircle2, Mail, Lock, Eye, EyeOff, LogIn } from "lucide-react";

const ALL_PATHS = [
  "/", "/customers", "/quotes", "/invoices", "/sales-leads",
  "/vendors", "/purchase-orders", "/bills",
  "/products", "/shipments",
  "/tax-rates", "/accounting", "/banking",
  "/users", "/settings",
];

function firstAccessiblePath(role: UserRole, customPermissions?: CustomPermissions): string {
  return ALL_PATHS.find(p => checkAccess(role, p, customPermissions)) ?? "/";
}

export default function UserSelectModal() {
  const { currentUser, setCurrentUser } = useRole();
  const [, navigate] = useLocation();

  const [email, setEmail]         = useState("");
  const [password, setPassword]   = useState("");
  const [showPw, setShowPw]       = useState(false);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState("");

  if (currentUser) return null;

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    if (!email || !password) { setError("Please enter your email and password."); return; }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim().toLowerCase(), password }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error ?? "Login failed."); return; }

      let customPermissions: CustomPermissions | undefined;
      if (data.role === "custom" && data.customPermissions) {
        try { customPermissions = JSON.parse(data.customPermissions); } catch {}
      }

      const user: CurrentUser = {
        id:    data.id,
        email: data.email,
        name:  data.name ?? undefined,
        role:  data.role as UserRole,
        customPermissions,
      };
      setCurrentUser(user);
      navigate(firstAccessiblePath(user.role, customPermissions));
    } catch {
      setError("Could not connect to server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center"
      style={{ background: "rgba(2,4,10,0.90)", backdropFilter: "blur(14px)" }}
    >
      <div
        className="w-full max-w-sm rounded-2xl p-8"
        style={{
          background: "rgba(8,14,28,0.97)",
          backdropFilter: "blur(24px)",
          boxShadow: "0 0 0 1px rgba(255,255,255,0.08), 0 24px 80px rgba(0,0,0,0.65), 0 0 60px rgba(59,130,246,0.10)",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {/* Header */}
        <div className="flex flex-col items-center mb-7">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
            style={{ background: "linear-gradient(135deg, #3b82f6, #2563eb)", boxShadow: "0 4px 20px rgba(59,130,246,0.45)" }}
          >
            <UserCircle2 size={24} color="#fff" />
          </div>
          <h2 className="text-[20px] font-black leading-none" style={{ color: "#ffffff", letterSpacing: "-0.02em" }}>
            Sign In
          </h2>
          <p className="text-[12.5px] font-semibold mt-1.5 text-center" style={{ color: "rgba(255,255,255,0.40)" }}>
            Enter your credentials to continue
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="flex flex-col gap-3">
          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-black uppercase tracking-wider" style={{ color: "rgba(255,255,255,0.45)" }}>
              Email
            </label>
            <div className="relative">
              <Mail
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: "rgba(255,255,255,0.28)" }}
              />
              <input
                type="email"
                autoComplete="email"
                placeholder="your@email.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full rounded-xl pl-9 pr-4 py-3 text-[13px] font-semibold outline-none transition-all"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  color: "#ffffff",
                }}
                onFocus={e => { e.currentTarget.style.borderColor = "rgba(59,130,246,0.50)"; e.currentTarget.style.background = "rgba(59,130,246,0.07)"; }}
                onBlur={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; e.currentTarget.style.background = "rgba(255,255,255,0.06)"; }}
              />
            </div>
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-black uppercase tracking-wider" style={{ color: "rgba(255,255,255,0.45)" }}>
              Password
            </label>
            <div className="relative">
              <Lock
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: "rgba(255,255,255,0.28)" }}
              />
              <input
                type={showPw ? "text" : "password"}
                autoComplete="current-password"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full rounded-xl pl-9 pr-10 py-3 text-[13px] font-semibold outline-none transition-all"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  color: "#ffffff",
                }}
                onFocus={e => { e.currentTarget.style.borderColor = "rgba(59,130,246,0.50)"; e.currentTarget.style.background = "rgba(59,130,246,0.07)"; }}
                onBlur={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; e.currentTarget.style.background = "rgba(255,255,255,0.06)"; }}
              />
              <button
                type="button"
                onClick={() => setShowPw(v => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
                style={{ color: "rgba(255,255,255,0.30)" }}
                tabIndex={-1}
              >
                {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div
              className="px-3 py-2.5 rounded-xl text-[12px] font-bold"
              style={{ background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.25)", color: "#fca5a5" }}
            >
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-[14px] font-black text-white mt-1 transition-all hover:scale-[1.02] active:scale-[0.98]"
            style={{
              background: loading ? "rgba(59,130,246,0.50)" : "linear-gradient(135deg, #3b82f6, #2563eb)",
              boxShadow: loading ? "none" : "0 4px 18px rgba(59,130,246,0.40)",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            <LogIn size={16} />
            {loading ? "Signing in…" : "Sign In"}
          </button>
        </form>

        {/* Default credentials hint */}
        <p className="text-center text-[11px] font-semibold mt-5" style={{ color: "rgba(255,255,255,0.22)" }}>
          Default: developer@gmail.com · developer143
        </p>
      </div>
    </div>
  );
}
