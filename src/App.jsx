import React, { useState, useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Hero from "./components/Hero";
import CallToAction from "./components/CallToActionBanner";
import TrendingPackages from "./components/TrendingPackages";
import OffersSection from "./components/OfferSection";
import BlogSection from "./components/BlogSection";
import Footer from "./components/footer";
import LoginPage from "./components/LoginPage";
import Navbar from "./components/Navbar";
import LoginModal from "./components/LoginModal";
import { AuthProvider, useAuth } from "./context/AuthContext";

function HomePage() {
  const { isLoggedIn } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      // If the user attempts to scroll past the Hero section (e.g. 150px) and isn't logged in
      if (!isLoggedIn && window.scrollY > 150) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        setShowModal(true);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isLoggedIn]);

  return (
    <div style={{ position: "relative" }}>
      {/* ── Top Navigation with Profile Icon ── */}
      <Navbar onLoginClick={() => navigate("/login")} />

      <div className="container mx-auto px-4" style={{ position: "relative" }}>
        {/* Always visible Hero section */}
        <Hero />
        
        {/* ── Gated Content (Blurred if NOT logged in) ── */}
        <div style={{
          position: "relative",
          filter: !isLoggedIn ? "blur(12px)" : "none",
          transition: "filter 0.5s ease",
          pointerEvents: !isLoggedIn ? "none" : "auto",
          opacity: !isLoggedIn ? 0.4 : 1,
          marginTop: "40px"
        }}>
          <CallToAction />
          <TrendingPackages />
          <OffersSection />
          <BlogSection />
          <Footer />
        </div>

        {/* Overlay block to invite login instead of scrolling */}
        {!isLoggedIn && (
          <div style={{
            position: "absolute",
            top: "850px", // Approximate height of hero section
            left: 0,
            right: 0,
            bottom: 0,
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "center",
            paddingTop: "60px",
            zIndex: 10
          }}>
            <div style={{
              background: "rgba(255, 255, 255, 0.95)",
              backdropFilter: "blur(10px)",
              padding: "40px 50px",
              borderRadius: "20px",
              boxShadow: "0 20px 60px rgba(26, 122, 98, 0.15)",
              textAlign: "center",
              pointerEvents: "auto",
              cursor: "pointer",
              border: "1px solid rgba(26, 122, 98, 0.1)",
              maxWidth: "400px"
            }} onClick={() => setShowModal(true)}>
              <div style={{ 
                width: "50px", height: "50px", borderRadius: "50%", background: "#e8f5f1",
                display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" 
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1a7a62" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </div>
              <h3 style={{ fontSize: "22px", fontWeight: "800", color: "#111827", margin: "0 0 10px 0" }}>
                Sign In to Explore
              </h3>
              <p style={{ color: "#6b7280", margin: "0 0 24px 0", fontSize: "14px", lineHeight: "1.6" }}>
                Login securely to unlock curated travel packages, secret offers, and personalised booking experiences.
              </p>
              <button style={{
                background: "linear-gradient(135deg, #1a7a62 0%, #15634f 100%)",
                color: "#fff",
                border: "none",
                padding: "14px 28px",
                borderRadius: "12px",
                fontSize: "15px",
                fontWeight: "700",
                cursor: "pointer",
                width: "100%",
                transition: "opacity 0.2s"
              }}>
                Login to Continue
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Pop-up modal when scroll triggered or blocked area clicked */}
      {showModal && !isLoggedIn && <LoginModal onClose={() => setShowModal(false)} />}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </AuthProvider>
  );
}
