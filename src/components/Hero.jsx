import { useState } from "react";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Eye,
  CheckCircle2,
  Calendar,
  MessageCircle,
  Glasses,
  Phone,
  MapPin
} from "lucide-react";

export default function Hero({ onOpenTryOn, onOpenAppointment, storeInfo }) {
  const [activeHeroLens, setActiveHeroLens] = useState("gold");

  const lensOptions = [
    { id: "gold", name: "Amber Polarized", color: "rgba(245, 158, 11, 0.45)", ring: "#f59e0b" },
    { id: "cyan", name: "Ocean Laser AR", color: "rgba(6, 182, 212, 0.4)", ring: "#06b6d4" },
    { id: "dark", name: "Midnight Gradient", color: "rgba(15, 23, 42, 0.8)", ring: "#64748b" },
    { id: "clear", name: "Blue-Cut Clear", color: "rgba(56, 189, 248, 0.18)", ring: "#38bdf8" }
  ];

  const currentLens = lensOptions.find((l) => l.id === activeHeroLens);

  const handleWhatsAppChat = () => {
    const text = encodeURIComponent(
      "Assalam o Alaikum! I would like to inquire about frames, prescription lenses, and eye examination timings at Bismillah Optics."
    );
    window.open(`https://wa.me/${storeInfo?.whatsapp?.replace(/[^0-9]/g, "") || "923001234567"}?text=${text}`, "_blank");
  };

  return (
    <section
      className="hero-section"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden"
      }}
    >
      {/* Ambient background light halos */}
      <div
        style={{
          position: "absolute",
          top: "15%",
          left: "10%",
          width: "35vw",
          height: "35vw",
          maxWidth: "450px",
          maxHeight: "450px",
          background: "radial-gradient(circle, rgba(6, 182, 212, 0.12) 0%, transparent 70%)",
          filter: "blur(60px)",
          pointerEvents: "none",
          zIndex: 1
        }}
        className="animate-pulse-glow"
      />
      <div
        style={{
          position: "absolute",
          top: "25%",
          right: "10%",
          width: "40vw",
          height: "40vw",
          maxWidth: "500px",
          maxHeight: "500px",
          background: "radial-gradient(circle, rgba(245, 158, 11, 0.1) 0%, transparent 70%)",
          filter: "blur(70px)",
          pointerEvents: "none",
          zIndex: 1
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 3 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "40px",
            alignItems: "center"
          }}
          className="hero-grid"
        >
          {/* Left Column: Vision Statement & Contact CTAs */}
          <div>
            <div className="glass-pill hero-badge-pill" style={{ marginBottom: "18px" }}>
              <Sparkles size={15} color="var(--accent-gold)" style={{ flexShrink: 0 }} />
              <span className="text-gradient-gold">Precision Optical Care & Eyewear Studio</span>
            </div>

            <h1
              className="hero-main-title"
              style={{
                fontSize: "clamp(1.85rem, 5.2vw, 4.2rem)",
                fontWeight: 800,
                lineHeight: 1.15,
                marginBottom: "20px"
              }}
            >
              See The World In <br />
              <span className="text-gradient-laser">Flawless Clarity</span> &{" "}
              <span className="text-gradient-gold">Precision Vision</span>
            </h1>

            <p
              className="hero-description"
              style={{
                fontSize: "clamp(0.95rem, 1.6vw, 1.2rem)",
                maxWidth: "580px",
                lineHeight: 1.65,
                marginBottom: "32px",
                color: "var(--text-secondary)"
              }}
            >
              Welcome to <strong>Bismillah Optics</strong>. Your trusted local eye care studio offering
              computerized vision testing, customized prescription lenses, anti-blue light protection,
              and designer eyewear fittings. Visit us today or contact our certified opticians directly.
            </p>

            {/* CTAs */}
            <div className="hero-cta-group" style={{ marginBottom: "36px" }}>
              <a href="#contact" className="btn-primary hero-btn">
                <MapPin size={18} />
                <span>Visit Our Shop</span>
              </a>

              <button
                onClick={onOpenTryOn}
                className="btn-secondary hero-btn"
                id="hero-tryon-btn"
              >
                <Glasses size={18} />
                <span>Virtual Try-On</span>
              </button>

              <button
                onClick={onOpenAppointment}
                className="btn-secondary hero-btn hero-btn-appointment"
                style={{
                  borderColor: "rgba(16, 185, 129, 0.4)",
                  color: "#10b981"
                }}
              >
                <Calendar size={18} />
                <span>Book Free Eye Exam</span>
              </button>
            </div>

            {/* Trust Highlights */}
            <div className="hero-trust-grid">
              <div className="hero-trust-item">
                <CheckCircle2 size={18} color="var(--accent-emerald)" style={{ flexShrink: 0 }} />
                <span>Free Eye Testing</span>
              </div>
              <div className="hero-trust-item">
                <ShieldCheck size={18} color="var(--accent-cyan)" style={{ flexShrink: 0 }} />
                <span>100% UV400 Protection</span>
              </div>
              <div className="hero-trust-item">
                <Eye size={18} color="var(--accent-gold)" style={{ flexShrink: 0 }} />
                <span>Same-Day Lens Lab</span>
              </div>
            </div>
          </div>

          {/* Right Column: Eyewear Showcase Card (Zero Prices) */}
          <div style={{ display: "flex", justifyContent: "center", position: "relative", width: "100%" }}>
            <div
              className="glass-card animate-float hero-showcase-card"
              style={{
                width: "100%",
                maxWidth: "520px",
                position: "relative",
                overflow: "hidden",
                border: "1px solid rgba(255, 255, 255, 0.12)"
              }}
            >
              {/* Card Header */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "20px",
                  flexWrap: "wrap",
                  gap: "8px"
                }}
              >
                <div className="glass-pill" style={{ fontSize: "0.74rem", padding: "4px 12px" }}>
                  <Sparkles size={12} color="var(--accent-gold)" />
                  <span>Custom Handcrafted</span>
                </div>
                <div style={{ fontSize: "0.82rem", color: "var(--text-secondary)", fontWeight: 600 }}>
                  AeroTitan Aviator Series
                </div>
              </div>

              {/* Eyewear Dynamic SVG Vector with Interactive Lens Glare */}
              <div
                style={{
                  position: "relative",
                  height: "220px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "20px 0"
                }}
              >
                <svg
                  viewBox="0 0 400 160"
                  style={{ width: "100%", height: "auto", filter: "drop-shadow(0 15px 25px rgba(0,0,0,0.5))" }}
                >
                  <defs>
                    <linearGradient id="goldFrame" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#fef08a" />
                      <stop offset="50%" stopColor="#f59e0b" />
                      <stop offset="100%" stopColor="#b45309" />
                    </linearGradient>
                    <linearGradient id="lensReflect" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="rgba(255,255,255,0.4)" />
                      <stop offset="40%" stopColor="rgba(255,255,255,0.05)" />
                      <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                    </linearGradient>
                  </defs>

                  {/* Left Temple */}
                  <path d="M 20 60 Q 40 45 80 50" stroke="url(#goldFrame)" strokeWidth="4" fill="none" strokeLinecap="round"/>
                  {/* Right Temple */}
                  <path d="M 380 60 Q 360 45 320 50" stroke="url(#goldFrame)" strokeWidth="4" fill="none" strokeLinecap="round"/>

                  {/* Left Eyewear Rim & Lens */}
                  <ellipse
                    cx="135"
                    cy="80"
                    rx="58"
                    ry="46"
                    fill={currentLens?.color || "rgba(245, 158, 11, 0.4)"}
                    stroke="url(#goldFrame)"
                    strokeWidth="5"
                    style={{ transition: "fill 0.4s ease" }}
                  />
                  {/* Left Lens Glare */}
                  <path
                    d="M 95 60 Q 130 50 165 68 Q 130 62 95 60 Z"
                    fill="url(#lensReflect)"
                    opacity="0.8"
                  />

                  {/* Right Eyewear Rim & Lens */}
                  <ellipse
                    cx="265"
                    cy="80"
                    rx="58"
                    ry="46"
                    fill={currentLens?.color || "rgba(245, 158, 11, 0.4)"}
                    stroke="url(#goldFrame)"
                    strokeWidth="5"
                    style={{ transition: "fill 0.4s ease" }}
                  />
                  {/* Right Lens Glare */}
                  <path
                    d="M 225 60 Q 260 50 295 68 Q 260 62 225 60 Z"
                    fill="url(#lensReflect)"
                    opacity="0.8"
                  />

                  {/* Double Top & Nose Bridge */}
                  <path d="M 178 52 Q 200 48 222 52" stroke="url(#goldFrame)" strokeWidth="4.5" fill="none" strokeLinecap="round"/>
                  <path d="M 183 75 Q 200 68 217 75" stroke="url(#goldFrame)" strokeWidth="4.5" fill="none" strokeLinecap="round"/>

                  {/* Nose pads */}
                  <ellipse cx="188" cy="85" rx="3.5" ry="7" fill="rgba(255,255,255,0.7)"/>
                  <ellipse cx="212" cy="85" rx="3.5" ry="7" fill="rgba(255,255,255,0.7)"/>
                </svg>
              </div>

              {/* Interactive Lens Tint Selector */}
              <div
                style={{
                  background: "var(--bg-surface-elevated)",
                  padding: "16px 20px",
                  borderRadius: "var(--radius-sm)",
                  border: "1px solid var(--border-glass)",
                  marginBottom: "20px"
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "10px"
                  }}
                >
                  <span style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--text-secondary)" }}>
                    Filter & Coating Preview:
                  </span>
                  <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--accent-cyan)" }}>
                    {currentLens?.name}
                  </span>
                </div>
                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  {lensOptions.map((lens) => (
                    <button
                      key={lens.id}
                      onClick={() => setActiveHeroLens(lens.id)}
                      style={{
                        width: "28px",
                        height: "28px",
                        borderRadius: "50%",
                        background: lens.ring,
                        border: activeHeroLens === lens.id ? "3px solid #ffffff" : "2px solid transparent",
                        boxShadow: activeHeroLens === lens.id ? `0 0 12px ${lens.ring}` : "none",
                        transform: activeHeroLens === lens.id ? "scale(1.15)" : "scale(1)",
                        transition: "all 0.2s ease"
                      }}
                      title={lens.name}
                    />
                  ))}
                </div>
              </div>

              {/* Information & Consultation Footer (Zero Prices) */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "12px"
                }}
              >
                <div>
                  <div style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)" }}>
                    Japanese Beta-Titanium
                  </div>
                  <div style={{ fontSize: "0.78rem", color: "var(--accent-emerald)" }}>
                    ✔ Available in Our Store
                  </div>
                </div>

                <button
                  onClick={handleWhatsAppChat}
                  className="btn-whatsapp"
                  style={{ padding: "10px 18px", fontSize: "0.85rem" }}
                >
                  <MessageCircle size={16} />
                  <span>Inquire on WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-section {
          padding-top: calc(var(--nav-height) + 40px);
          padding-bottom: 80px;
        }

        .hero-cta-group {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          align-items: center;
        }

        .hero-trust-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 16px 24px;
          align-items: center;
          max-width: 620px;
          padding-top: 22px;
          border-top: 1px solid var(--border-glass);
        }

        .hero-trust-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.88rem;
          font-weight: 600;
        }

        .hero-showcase-card {
          padding: 34px;
        }

        @media (max-width: 768px) {
          .hero-section {
            padding-top: calc(var(--nav-height) + 20px) !important;
            padding-bottom: 48px !important;
            min-height: auto !important;
          }
          .hero-showcase-card {
            padding: 24px 20px;
          }
          .hero-trust-grid {
            gap: 12px 18px;
            padding-top: 18px;
          }
        }

        @media (max-width: 540px) {
          .hero-badge-pill {
            font-size: 0.76rem !important;
            padding: 5px 12px !important;
          }
          .hero-cta-group {
            flex-direction: column;
            align-items: stretch;
            gap: 10px;
          }
          .hero-btn {
            width: 100%;
            justify-content: center;
          }
          .hero-trust-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
            gap: 10px;
          }
          .hero-trust-item {
            font-size: 0.8rem;
          }
          .hero-showcase-card {
            padding: 18px 14px !important;
          }
        }

        @media (min-width: 992px) {
          .hero-grid {
            grid-template-columns: 1.15fr 0.85fr !important;
          }
        }
      `}</style>
    </section>
  );
}
