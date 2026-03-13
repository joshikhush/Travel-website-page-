import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

const destinations = [
  { label: "Mexico", emoji: "🌮" },
  { label: "Himalayas", emoji: "🏔️" },
  { label: "Europe", emoji: "🏛️" },
  { label: "Maldives", emoji: "🏝️" },
];

const teal = "#1a7a62";
const tealDark = "#15634f";

export default function LoginModal({ onClose }) {
  const [activeTab, setActiveTab] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [shaking, setShaking] = useState(false);
  const [error, setError] = useState(""); // Add place to store Firebase errors

  // We grab login, signup, and loginWithGoogle from our global Firebase context
  const { login, signup, loginWithGoogle } = useAuth();

  // Prevent body scroll while modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  // Making this "async" so we can pause while Firebase checks the password
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // Clear old error

    if (!email || !password) {
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
      return;
    }

    try {
      if (activeTab === "signup") {
        await signup(email, password); // Tell Firebase to make standard account
      } else {
        await login(email, password); // Tell Firebase to log them in
      }

      // If it works perfectly without an error, we close the popup modal!
      onClose();
    } catch (err) {
      // If it fails (like wrong password), we show the red box instead and shake the modal
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
      setError("Failed to " + activeTab + ". " + err.message);
    }
  };

  return (
    <div style={s.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div
        style={{ ...s.modal, animation: shaking ? "shake 0.5s ease" : undefined }}
      >
        {/* ── Left Panel ── */}
        <div style={s.left}>
          <div style={s.blobTR} />
          <div style={s.blobBL} />

          {/* Logo */}
          <div style={s.logo}>
            <div style={s.logoIcon}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <span style={s.logoText}>WanderVista</span>
          </div>

          {/* Hero text */}
          <h2 style={s.heroTitle}>Explore the<br />World With<br />Confidence</h2>
          <p style={s.heroSub}>Sign in to access packages, bookings &amp; personalised travel recommendations.</p>

          {/* Stats badge */}
          <div style={s.badge}>
            <span style={s.badgeNum}>50,000+</span>
            <span style={s.badgeLabel}>Happy Travellers</span>
          </div>

          {/* Destination tags */}
          <div style={s.destRow}>
            {destinations.map((d) => (
              <span key={d.label} style={s.destTag}>
                {d.emoji} {d.label}
              </span>
            ))}
          </div>
        </div>

        {/* ── Right Panel ── */}
        <div style={s.right}>
          {/* Close button */}
          <button id="modal-close-btn" onClick={onClose} style={s.closeBtn} title="Close">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <h3 style={s.formTitle}>Sign in to your<br />account</h3>
          <p style={s.formSub}>Plan your next trip, manage bookings &amp; more</p>

          {/* Tabs */}
          <div style={s.tabRow}>
            <button id="modal-login-tab" style={activeTab === "login" ? s.tabActive : s.tabInactive} onClick={() => setActiveTab("login")}>Login</button>
            <button id="modal-signup-tab" style={activeTab === "signup" ? s.tabActive : s.tabInactive} onClick={() => setActiveTab("signup")}>Sign Up</button>
          </div>

          {/* Show the Red Error box if Firebase rejects them */}
          {error && (
            <div style={{ padding: "10px", backgroundColor: "#fef2f2", borderLeft: "4px solid #ef4444", color: "#991b1b", borderRadius: "8px", marginBottom: "16px", fontSize: "12px" }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={s.form}>
            {activeTab === "signup" && (
              <div style={s.field}>
                <label style={s.label}>FULL NAME</label>
                <div style={s.inputWrap}>
                  <span style={s.icon}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={teal} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                    </svg>
                  </span>
                  <input id="modal-name" type="text" placeholder="Jane Doe" value={name} onChange={(e) => setName(e.target.value)} style={s.input} />
                </div>
              </div>
            )}

            <div style={s.field}>
              <label style={s.label}>EMAIL ADDRESS</label>
              <div style={s.inputWrap}>
                <span style={s.icon}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={teal} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
                  </svg>
                </span>
                <input id="modal-email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} style={s.input} required />
              </div>
            </div>

            <div style={s.field}>
              <label style={s.label}>PASSWORD</label>
              <div style={s.inputWrap}>
                <span style={s.icon}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={teal} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                <input id="modal-password" type={showPassword ? "text" : "password"} placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} style={s.input} required />
                <button type="button" onClick={() => setShowPassword(!showPassword)} style={s.eyeBtn}>
                  {showPassword ? (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
              {activeTab === "login" && (
                <div style={{ textAlign: "right", marginTop: 4 }}>
                  <button type="button" style={s.forgotBtn}>Forgot password?</button>
                </div>
              )}
            </div>

            <button id="modal-submit-btn" type="submit" style={s.submitBtn}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8 }}>
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                <polyline points="10 17 15 12 10 7" /><line x1="15" y1="12" x2="3" y2="12" />
              </svg>
              {activeTab === "login" ? "Login to My Account" : "Create My Account"}
            </button>
          </form>

          {/* Divider */}
          <div style={s.divRow}>
            <div style={s.divLine} /><span style={s.divText}>or continue with</span><div style={s.divLine} />
          </div>

          {/* Social */}
          <div style={s.socialRow}>
            <button id="modal-google-btn" type="button" style={s.socialBtn} onClick={async () => {
              // Wait for the popup!
              try {
                await loginWithGoogle();
                onClose(); // Close the modal if they sign in!
              } catch(err) {
                setError("Google login failed.");
              }
            }}>
              <svg width="17" height="17" viewBox="0 0 24 24" style={{ marginRight: 7 }}>
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Google
            </button>
            <button id="modal-facebook-btn" type="button" style={s.socialBtn} onClick={() => { login({ name: "Facebook User", email: "user@facebook.com" }); onClose(); }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="#1877F2" style={{ marginRight: 7 }}>
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Facebook
            </button>
          </div>

          <p style={s.switchText}>
            {activeTab === "login" ? "Don't have an account? " : "Already have an account? "}
            <button type="button" style={s.switchBtn} onClick={() => setActiveTab(activeTab === "login" ? "signup" : "login")}>
              {activeTab === "login" ? "Sign Up" : "Login"}
            </button>
          </p>
        </div>
      </div>

      <style>{`
        @keyframes shake {
          0%,100% { transform: translateX(0); }
          20% { transform: translateX(-8px); }
          40% { transform: translateX(8px); }
          60% { transform: translateX(-6px); }
          80% { transform: translateX(6px); }
        }
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.93) translateY(20px); }
          to   { opacity: 1; transform: scale(1)    translateY(0); }
        }
      `}</style>
    </div>
  );
}

/* ── Styles ── */
const s = {
  overlay: {
    position: "fixed", inset: 0, zIndex: 9999,
    background: "rgba(0,0,0,0.55)",
    backdropFilter: "blur(6px)",
    display: "flex", alignItems: "center", justifyContent: "center",
    padding: 16,
  },
  modal: {
    display: "flex",
    width: "100%", maxWidth: 860,
    borderRadius: 20,
    overflow: "hidden",
    boxShadow: "0 32px 80px rgba(0,0,0,0.35)",
    animation: "modalIn 0.35s cubic-bezier(.34,1.56,.64,1)",
    maxHeight: "90vh",
  },

  /* Left */
  left: {
    flex: "0 0 42%",
    background: "linear-gradient(145deg, #1a7a62 0%, #0f5040 55%, #0a3d30 100%)",
    position: "relative", overflow: "hidden",
    display: "flex", flexDirection: "column",
    padding: "32px 30px",
    color: "white",
  },
  blobTR: { position: "absolute", top: -70, right: -70, width: 220, height: 220, borderRadius: "50%", background: "rgba(255,255,255,0.07)" },
  blobBL: { position: "absolute", bottom: -80, left: -50, width: 240, height: 240, borderRadius: "50%", background: "rgba(255,255,255,0.05)" },
  logo: { display: "flex", alignItems: "center", gap: 9, marginBottom: 32, position: "relative", zIndex: 1 },
  logoIcon: { background: "rgba(255,255,255,0.2)", borderRadius: 9, width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center" },
  logoText: { fontSize: 18, fontWeight: 700 },
  heroTitle: { fontSize: 30, fontWeight: 800, lineHeight: 1.2, margin: "0 0 14px 0", position: "relative", zIndex: 1 },
  heroSub: { fontSize: 13, color: "rgba(255,255,255,0.75)", lineHeight: 1.6, margin: "0 0 auto 0", position: "relative", zIndex: 1 },
  badge: { background: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.22)", borderRadius: 12, padding: "8px 16px", display: "inline-flex", flexDirection: "column", width: "fit-content", marginTop: 28, position: "relative", zIndex: 1 },
  badgeNum: { fontSize: 20, fontWeight: 800, lineHeight: 1.1 },
  badgeLabel: { fontSize: 10, color: "rgba(255,255,255,0.7)", marginTop: 2 },
  destRow: { display: "flex", flexWrap: "wrap", gap: 6, marginTop: 16, position: "relative", zIndex: 1 },
  destTag: { background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 20, padding: "4px 10px", fontSize: 11, fontWeight: 500 },

  /* Right */
  right: {
    flex: 1, background: "#f9fafb",
    padding: "30px 32px",
    overflowY: "auto",
    position: "relative",
    fontFamily: "'Inter','Segoe UI',sans-serif",
  },
  closeBtn: { position: "absolute", top: 16, right: 16, background: "#f3f4f6", border: "none", borderRadius: "50%", width: 32, height: 32, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" },
  formTitle: { fontSize: 26, fontWeight: 800, color: "#111827", margin: "0 0 6px 0", lineHeight: 1.2 },
  formSub: { fontSize: 13, color: "#6b7280", margin: "0 0 24px 0" },

  tabRow: { display: "flex", background: "#e5eeeb", borderRadius: 10, padding: 3, marginBottom: 22, gap: 3 },
  tabActive: { flex: 1, padding: "9px 0", borderRadius: 8, border: "none", background: teal, color: "white", fontWeight: 700, fontSize: 13, cursor: "pointer" },
  tabInactive: { flex: 1, padding: "9px 0", borderRadius: 8, border: "none", background: "transparent", color: "#6b7280", fontWeight: 600, fontSize: 13, cursor: "pointer" },

  form: { display: "flex", flexDirection: "column", gap: 16 },
  field: { display: "flex", flexDirection: "column", gap: 5 },
  label: { fontSize: 10, fontWeight: 700, color: "#374151", letterSpacing: "0.06em" },
  inputWrap: { position: "relative", display: "flex", alignItems: "center" },
  icon: { position: "absolute", left: 13, display: "flex", alignItems: "center", pointerEvents: "none" },
  input: { width: "100%", padding: "11px 36px 11px 38px", border: "1.5px solid #d1fae5", borderRadius: 9, fontSize: 13, color: "#111827", background: "white", outline: "none", boxSizing: "border-box", fontFamily: "inherit" },
  eyeBtn: { position: "absolute", right: 11, background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", padding: 0 },
  forgotBtn: { background: "none", border: "none", color: teal, fontSize: 12, cursor: "pointer", fontWeight: 600, padding: 0, fontFamily: "inherit" },
  submitBtn: { width: "100%", padding: "13px 0", background: `linear-gradient(135deg, ${teal} 0%, ${tealDark} 100%)`, color: "white", border: "none", borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", marginTop: 2, fontFamily: "inherit" },

  divRow: { display: "flex", alignItems: "center", gap: 10, margin: "20px 0" },
  divLine: { flex: 1, height: 1, background: "#e5e7eb" },
  divText: { fontSize: 11, color: "#9ca3af", whiteSpace: "nowrap" },

  socialRow: { display: "flex", gap: 10 },
  socialBtn: { flex: 1, padding: "10px 0", border: "1.5px solid #e5e7eb", borderRadius: 9, background: "white", fontSize: 13, fontWeight: 600, color: "#374151", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "inherit" },

  switchText: { textAlign: "center", fontSize: 12, color: "#6b7280", margin: "18px 0 0 0" },
  switchBtn: { background: "none", border: "none", color: teal, fontWeight: 700, fontSize: 12, cursor: "pointer", padding: 0, fontFamily: "inherit" },
};
