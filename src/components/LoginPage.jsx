import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const destinations = ["Mexico", "Himalayas", "Europe", "Maldives"];

const destIcons = {
  Mexico: "🌮",
  Himalayas: "🏔️",
  Europe: "🏛️",
  Maldives: "🏝️",
};

export default function LoginPage() {
  const [activeTab, setActiveTab] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState(""); // We need a place to store any errors Firebase gives us

  const navigate = useNavigate();
  // We grab the new 'signup' and 'loginWithGoogle' functions we created in AuthContext
  const { login, signup, loginWithGoogle } = useAuth();

  const handleSubmit = async (e) => { // Added 'async' because Firebase takes a second to talk to the server
    e.preventDefault();
    setError(""); // Let's clear any old errors when the user tries to submit again!
    if (!email || !password) return;

    try {
      if (activeTab === "signup") {
        // Wait for Firebase to create standard email/password account
        await signup(email, password);
      } else {
        // Wait for Firebase to log them in!
        await login(email, password);
      }
      
      // If the above code worked without throwing an error, we send them to the Home Page!
      navigate("/");
      
    } catch (err) {
      // If Firebase says "Wrong Password" or "Email already exists", it throws an error here!
      setError("Failed to " + activeTab + ". " + err.message);
    }
  };

  return (
    <div style={styles.pageWrapper}>
      {/* ── Left Panel ── */}
      <div style={styles.leftPanel}>
        {/* Decorative blobs */}
        <div style={styles.blobTopRight} />
        <div style={styles.blobBottomLeft} />

        {/* Logo */}
        <div style={styles.logo}>
          <div style={styles.logoIcon}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </div>
          <span style={styles.logoText}>WanderVista</span>
        </div>

        {/* Floating card */}
        <div style={styles.floatingCard}>
          <div style={styles.cardDots}>
            <span style={{ ...styles.dot, background: "#ff5e5e" }} />
            <span style={{ ...styles.dot, background: "#ffc107" }} />
            <span style={{ ...styles.dot, background: "#4caf50" }} />
          </div>
          <p style={styles.cardLabel}>Your next adventure awaits</p>
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80"
            alt="Adventure"
            style={styles.cardImg}
          />
        </div>

        {/* Hero copy */}
        <div style={styles.heroCopy}>
          <h1 style={styles.heroTitle}>
            Explore the<br />World With<br />Confidence
          </h1>
          <p style={styles.heroSub}>
            Sign in to access your saved packages, bookings, and personalised travel recommendations.
          </p>
        </div>

        {/* Stats badge */}
        <div style={styles.statsBadge}>
          <span style={styles.statsNum}>50,000+</span>
          <span style={styles.statsLabel}>Happy Travellers</span>
        </div>

        {/* Destination tags */}
        <div style={styles.destRow}>
          {destinations.map((d) => (
            <span key={d} style={styles.destTag}>
              <span style={{ fontSize: 13 }}>{destIcons[d]}</span> {d}
            </span>
          ))}
        </div>
      </div>

      {/* ── Right Panel ── */}
      <div style={styles.rightPanel}>
        {/* Top decorative circles */}
        <div style={styles.circleTopRight} />
        <div style={styles.circleMidRight} />

        <div style={styles.formContainer}>
          <h2 style={styles.formTitle}>Sign in to your<br />account</h2>
          <p style={styles.formSub}>Plan your next trip, manage bookings &amp; more</p>

          {/* Tab toggle */}
          <div style={styles.tabRow}>
            <button
              id="login-tab"
              style={activeTab === "login" ? styles.tabActive : styles.tabInactive}
              onClick={() => setActiveTab("login")}
            >
              Login
            </button>
            <button
              id="signup-tab"
              style={activeTab === "signup" ? styles.tabActive : styles.tabInactive}
              onClick={() => setActiveTab("signup")}
            >
              Sign Up
            </button>
          </div>

          {/* This is where we show the red error box if they screw up! */}
          {error && (
            <div style={{ padding: "12px", backgroundColor: "#fef2f2", borderLeft: "4px solid #ef4444", color: "#991b1b", borderRadius: "8px", marginBottom: "16px", fontSize: "13px" }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={styles.form}>
            {/* Name field – only on Sign Up */}
            {activeTab === "signup" && (
              <div style={styles.fieldGroup}>
                <label style={styles.label}>FULL NAME</label>
                <div style={styles.inputWrap}>
                  <span style={styles.inputIcon}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1a7562" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </span>
                  <input
                    id="name-input"
                    type="text"
                    placeholder="Jane Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={styles.input}
                    required
                  />
                </div>
              </div>
            )}

            {/* Email */}
            <div style={styles.fieldGroup}>
              <label style={styles.label}>EMAIL ADDRESS</label>
              <div style={styles.inputWrap}>
                <span style={styles.inputIcon}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1a7562" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </span>
                <input
                  id="email-input"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={styles.input}
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div style={styles.fieldGroup}>
              <label style={styles.label}>PASSWORD</label>
              <div style={styles.inputWrap}>
                <span style={styles.inputIcon}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1a7562" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                <input
                  id="password-input"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={styles.input}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={styles.eyeBtn}
                  title={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
              {activeTab === "login" && (
                <div style={{ textAlign: "right", marginTop: 6 }}>
                  <button type="button" style={styles.forgotBtn}>Forgot password?</button>
                </div>
              )}
            </div>

            {/* Submit */}
            <button id="submit-btn" type="submit" style={styles.submitBtn}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8 }}>
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                <polyline points="10 17 15 12 10 7" />
                <line x1="15" y1="12" x2="3" y2="12" />
              </svg>
              {activeTab === "login" ? "Login to My Account" : "Create My Account"}
            </button>
          </form>

          {/* Divider */}
          <div style={styles.dividerRow}>
            <div style={styles.dividerLine} />
            <span style={styles.dividerText}>or continue with</span>
            <div style={styles.dividerLine} />
          </div>

          {/* Social buttons */}
          <div style={styles.socialRow}>
            <button id="google-btn" type="button" style={styles.socialBtn} onClick={async () => {
               // Make this 'async' so we can wait for the Google Popup
               try {
                 await loginWithGoogle(); // Open the popup!
                 navigate("/"); // Send them home!
               } catch (err) {
                 setError("Google login failed: " + err.message);
               }
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" style={{ marginRight: 8 }}>
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Google
            </button>
            <button id="facebook-btn" type="button" style={styles.socialBtn} onClick={() => {
              login({ name: "Facebook User", email: "user@facebook.com" });
              navigate("/");
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#1877F2" style={{ marginRight: 8 }}>
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Facebook
            </button>
          </div>

          {/* Switch tab link */}
          <p style={styles.switchText}>
            {activeTab === "login" ? "Don't have an account? " : "Already have an account? "}
            <button
              type="button"
              style={styles.switchBtn}
              onClick={() => setActiveTab(activeTab === "login" ? "signup" : "login")}
            >
              {activeTab === "login" ? "Sign Up" : "Login"}
            </button>
          </p>

          {/* Back to home */}
          <p style={{ ...styles.switchText, marginTop: 8 }}>
            <button type="button" style={styles.switchBtn} onClick={() => navigate("/")}>
              ← Back to Home
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

/* ─── Inline styles ─── */
const teal = "#1a7a62";
const tealDark = "#15634f";
const tealLight = "#e8f5f1";

const styles = {
  pageWrapper: {
    display: "flex",
    minHeight: "100vh",
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
  },

  /* LEFT */
  leftPanel: {
    flex: "0 0 48%",
    background: "linear-gradient(145deg, #1a7a62 0%, #0f5040 50%, #0a3d30 100%)",
    position: "relative",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    padding: "36px 44px",
    color: "white",
  },
  blobTopRight: {
    position: "absolute",
    top: -80,
    right: -80,
    width: 280,
    height: 280,
    borderRadius: "50%",
    background: "rgba(255,255,255,0.07)",
  },
  blobBottomLeft: {
    position: "absolute",
    bottom: -100,
    left: -60,
    width: 320,
    height: 320,
    borderRadius: "50%",
    background: "rgba(255,255,255,0.05)",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    marginBottom: 40,
    position: "relative",
    zIndex: 1,
  },
  logoIcon: {
    background: "rgba(255,255,255,0.2)",
    borderRadius: 10,
    width: 40,
    height: 40,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    fontSize: 20,
    fontWeight: 700,
    letterSpacing: "-0.3px",
  },
  floatingCard: {
    background: "rgba(255,255,255,0.12)",
    backdropFilter: "blur(12px)",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: 16,
    padding: "14px 16px",
    marginBottom: 36,
    width: 220,
    position: "relative",
    zIndex: 1,
  },
  cardDots: {
    display: "flex",
    gap: 5,
    marginBottom: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: "50%",
    display: "inline-block",
  },
  cardLabel: {
    fontSize: 11,
    color: "rgba(255,255,255,0.75)",
    marginBottom: 8,
    margin: "0 0 8px 0",
  },
  cardImg: {
    width: "100%",
    height: 90,
    objectFit: "cover",
    borderRadius: 10,
  },
  heroCopy: {
    position: "relative",
    zIndex: 1,
    marginBottom: "auto",
  },
  heroTitle: {
    fontSize: 40,
    fontWeight: 800,
    lineHeight: 1.15,
    margin: "0 0 16px 0",
    letterSpacing: "-0.5px",
  },
  heroSub: {
    fontSize: 14,
    color: "rgba(255,255,255,0.78)",
    lineHeight: 1.6,
    maxWidth: 320,
    margin: 0,
  },
  statsBadge: {
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(8px)",
    border: "1px solid rgba(255,255,255,0.25)",
    borderRadius: 14,
    padding: "10px 18px",
    display: "inline-flex",
    flexDirection: "column",
    width: "fit-content",
    marginTop: 32,
    position: "relative",
    zIndex: 1,
  },
  statsNum: {
    fontSize: 22,
    fontWeight: 800,
    lineHeight: 1.1,
  },
  statsLabel: {
    fontSize: 11,
    color: "rgba(255,255,255,0.72)",
    marginTop: 2,
  },
  destRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 20,
    position: "relative",
    zIndex: 1,
  },
  destTag: {
    background: "rgba(255,255,255,0.15)",
    border: "1px solid rgba(255,255,255,0.22)",
    borderRadius: 20,
    padding: "5px 12px",
    fontSize: 12,
    fontWeight: 500,
    display: "flex",
    alignItems: "center",
    gap: 5,
  },

  /* RIGHT */
  rightPanel: {
    flex: 1,
    background: "#f9fafb",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
    padding: "40px 20px",
  },
  circleTopRight: {
    position: "absolute",
    top: -120,
    right: -120,
    width: 300,
    height: 300,
    borderRadius: "50%",
    background: "rgba(26,122,98,0.07)",
  },
  circleMidRight: {
    position: "absolute",
    bottom: -80,
    right: 60,
    width: 180,
    height: 180,
    borderRadius: "50%",
    background: "rgba(26,122,98,0.05)",
  },
  formContainer: {
    width: "100%",
    maxWidth: 440,
    position: "relative",
    zIndex: 1,
  },
  formTitle: {
    fontSize: 32,
    fontWeight: 800,
    color: "#111827",
    margin: "0 0 8px 0",
    lineHeight: 1.2,
    letterSpacing: "-0.5px",
  },
  formSub: {
    fontSize: 14,
    color: "#6b7280",
    margin: "0 0 28px 0",
  },

  /* Tabs */
  tabRow: {
    display: "flex",
    background: "#e9f0ee",
    borderRadius: 12,
    padding: 4,
    marginBottom: 28,
    gap: 4,
  },
  tabActive: {
    flex: 1,
    padding: "10px 0",
    borderRadius: 10,
    border: "none",
    background: teal,
    color: "white",
    fontWeight: 700,
    fontSize: 14,
    cursor: "pointer",
    transition: "all 0.2s",
  },
  tabInactive: {
    flex: 1,
    padding: "10px 0",
    borderRadius: 10,
    border: "none",
    background: "transparent",
    color: "#6b7280",
    fontWeight: 600,
    fontSize: 14,
    cursor: "pointer",
    transition: "all 0.2s",
  },

  /* Form */
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 18,
  },
  fieldGroup: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  label: {
    fontSize: 11,
    fontWeight: 700,
    color: "#374151",
    letterSpacing: "0.06em",
  },
  inputWrap: {
    position: "relative",
    display: "flex",
    alignItems: "center",
  },
  inputIcon: {
    position: "absolute",
    left: 14,
    display: "flex",
    alignItems: "center",
    pointerEvents: "none",
  },
  input: {
    width: "100%",
    padding: "12px 40px 12px 42px",
    border: "1.5px solid #d1fae5",
    borderRadius: 10,
    fontSize: 14,
    color: "#111827",
    background: "white",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s",
    fontFamily: "inherit",
  },
  eyeBtn: {
    position: "absolute",
    right: 12,
    background: "none",
    border: "none",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    padding: 0,
  },
  forgotBtn: {
    background: "none",
    border: "none",
    color: teal,
    fontSize: 13,
    cursor: "pointer",
    fontWeight: 600,
    padding: 0,
  },
  submitBtn: {
    width: "100%",
    padding: "14px 0",
    background: `linear-gradient(135deg, ${teal} 0%, ${tealDark} 100%)`,
    color: "white",
    border: "none",
    borderRadius: 12,
    fontSize: 15,
    fontWeight: 700,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    letterSpacing: "0.01em",
    transition: "opacity 0.2s, transform 0.15s",
    marginTop: 4,
  },

  /* Divider */
  dividerRow: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    margin: "24px 0",
  },
  dividerLine: {
    flex: 1,
    height: 1,
    background: "#e5e7eb",
  },
  dividerText: {
    fontSize: 12,
    color: "#9ca3af",
    whiteSpace: "nowrap",
  },

  /* Social */
  socialRow: {
    display: "flex",
    gap: 12,
  },
  socialBtn: {
    flex: 1,
    padding: "11px 0",
    border: "1.5px solid #e5e7eb",
    borderRadius: 10,
    background: "white",
    fontSize: 14,
    fontWeight: 600,
    color: "#374151",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "border-color 0.2s, box-shadow 0.2s",
    fontFamily: "inherit",
  },

  /* Switch */
  switchText: {
    textAlign: "center",
    fontSize: 13,
    color: "#6b7280",
    margin: "20px 0 0 0",
  },
  switchBtn: {
    background: "none",
    border: "none",
    color: teal,
    fontWeight: 700,
    fontSize: 13,
    cursor: "pointer",
    padding: 0,
    fontFamily: "inherit",
  },
};
