import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

const teal = "#1a7a62";

export default function Navbar({ onLoginClick }) {
  const { user, isLoggedIn, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const initials = user?.name
    ? user.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()
    : "U";

  return (
    <>
      <nav style={styles.nav}>
        {/* Logo */}
        <div style={styles.logo}>
          <div style={styles.logoIcon}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </div>
          <span style={styles.logoText}>WanderVista</span>
        </div>

        {/* Nav links */}
        <div style={styles.navLinks}>
          <a href="#" style={styles.navLink}>Home</a>
          <a href="#" style={styles.navLink}>Packages</a>
          <a href="#" style={styles.navLink}>Destinations</a>
          <a href="#" style={styles.navLink}>Blog</a>
        </div>

        {/* Right section */}
        <div style={styles.rightSection}>
          {isLoggedIn ? (
            <div style={styles.profileWrap}>
              {/* Avatar button */}
              <button
                id="profile-avatar-btn"
                onClick={() => setDropdownOpen((v) => !v)}
                style={styles.avatarBtn}
                title={`Signed in as ${user.name}`}
              >
                <div style={styles.avatar}>{initials}</div>
                <div style={styles.onlineDot} />
              </button>

              {/* Dropdown */}
              {dropdownOpen && (
                <>
                  {/* Invisible backdrop to close the menu when clicking outside of it */}
                  <div
                    style={{ position: "fixed", inset: 0, zIndex: 998, cursor: "default" }}
                    onClick={(e) => {
                      e.stopPropagation(); // prevent clicking through!
                      setDropdownOpen(false);
                    }}
                  />
                  <div style={styles.dropdown}>
                    <div style={styles.dropdownHeader}>
                    <div style={{ ...styles.avatar, width: 40, height: 40, fontSize: 15 }}>{initials}</div>
                    <div>
                      <p style={styles.dropName}>{user.name}</p>
                      {user.email && <p style={styles.dropEmail}>{user.email}</p>}
                    </div>
                  </div>
                  <div style={styles.dropDivider} />
                  <button id="dropdown-profile-btn" style={styles.dropItem}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8 }}>
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                    </svg>
                    My Profile
                  </button>
                  <button id="dropdown-bookings-btn" style={styles.dropItem}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8 }}>
                      <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    My Bookings
                  </button>
                  <div style={styles.dropDivider} />
                  <button
                    id="dropdown-logout-btn"
                    style={{ ...styles.dropItem, color: "#dc2626" }}
                    onClick={async () => {
                      try {
                        await logout();
                        setDropdownOpen(false);
                      } catch (err) {
                        // THIS WILL POP UP A MESSAGE ON YOUR SCREEN WITH THE EXACT ERROR
                        alert("Logout failed: " + err.message);
                        console.error("Failed to log out", err);
                      }
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8 }}>
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
                    </svg>
                    Sign Out
                  </button>
                </div>
                </>
              )}
            </div>
          ) : (
            <button
              id="navbar-login-btn"
              onClick={onLoginClick}
              style={styles.loginBtn}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 6 }}>
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" /><polyline points="10 17 15 12 10 7" /><line x1="15" y1="12" x2="3" y2="12" />
              </svg>
              Login
            </button>
          )}
        </div>
      </nav>

    </>
  );
}

const styles = {
  nav: {
    position: "sticky",
    top: 0,
    zIndex: 100,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 24px",
    height: 62,
    background: "rgba(255,255,255,0.92)",
    backdropFilter: "blur(12px)",
    borderBottom: "1px solid rgba(26,122,98,0.12)",
    boxShadow: "0 2px 20px rgba(0,0,0,0.06)",
    fontFamily: "'Inter','Segoe UI',sans-serif",
  },
  logo: {
    display: "flex", alignItems: "center", gap: 9,
  },
  logoIcon: {
    background: `linear-gradient(135deg, ${teal}, #0a3d30)`,
    borderRadius: 9,
    width: 34, height: 34,
    display: "flex", alignItems: "center", justifyContent: "center",
  },
  logoText: {
    fontSize: 17, fontWeight: 800, color: "#111827", letterSpacing: "-0.3px",
  },
  navLinks: {
    display: "flex", gap: 28,
  },
  navLink: {
    textDecoration: "none",
    fontSize: 14, fontWeight: 500, color: "#374151",
    transition: "color 0.2s",
  },
  rightSection: {
    display: "flex", alignItems: "center", gap: 12,
  },
  loginBtn: {
    display: "flex", alignItems: "center",
    background: `linear-gradient(135deg, ${teal}, #0f5040)`,
    color: "white",
    border: "none", borderRadius: 22, padding: "8px 18px",
    fontSize: 13, fontWeight: 700, cursor: "pointer",
    transition: "opacity 0.2s",
    fontFamily: "inherit",
  },
  profileWrap: {
    position: "relative",
  },
  avatarBtn: {
    position: "relative",
    background: "none", border: "none", cursor: "pointer", padding: 0,
  },
  avatar: {
    width: 36, height: 36, borderRadius: "50%",
    background: `linear-gradient(135deg, ${teal}, #0a3d30)`,
    color: "white", fontSize: 13, fontWeight: 700,
    display: "flex", alignItems: "center", justifyContent: "center",
    boxShadow: "0 2px 8px rgba(26,122,98,0.35)",
    userSelect: "none",
  },
  onlineDot: {
    position: "absolute", bottom: 1, right: 1,
    width: 9, height: 9, borderRadius: "50%",
    background: "#22c55e",
    border: "2px solid white",
  },
  dropdown: {
    position: "absolute", top: "calc(100% + 10px)", right: 0,
    background: "white",
    borderRadius: 14,
    boxShadow: "0 12px 40px rgba(0,0,0,0.15)",
    border: "1px solid #f3f4f6",
    minWidth: 220,
    zIndex: 999,
    overflow: "hidden",
    animation: "dropIn 0.2s ease",
  },
  dropdownHeader: {
    display: "flex", alignItems: "center", gap: 12,
    padding: "16px 16px 12px 16px",
    background: "#f9fafb",
  },
  dropName: {
    margin: 0, fontSize: 14, fontWeight: 700, color: "#111827",
  },
  dropEmail: {
    margin: 0, fontSize: 11, color: "#9ca3af", marginTop: 2,
  },
  dropDivider: {
    height: 1, background: "#f3f4f6",
  },
  dropItem: {
    display: "flex", alignItems: "center",
    width: "100%", padding: "11px 16px",
    background: "none", border: "none",
    fontSize: 13, fontWeight: 500, color: "#374151",
    cursor: "pointer", textAlign: "left",
    fontFamily: "inherit",
    transition: "background 0.15s",
  },
};
