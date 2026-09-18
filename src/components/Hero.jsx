import { useState } from "react";
import {
  Sparkles,
  ShieldCheck,
  Eye,
  CheckCircle2,
  Calendar,
  MessageCircle,
  Glasses,
  MapPin
} from "lucide-react";

export default function Hero({ onOpenTryOn, onOpenAppointment, storeInfo }) {
  const [activeHeroLens, setActiveHeroLens] = useState("gold");

  const lensOptions = [
    { id: "gold", name: "Amber Polarized", color: "rgba(245, 158, 11, 0.5)", ring: "#f59e0b", highlight: "rgba(254, 240, 138, 0.4)" },
    { id: "cyan", name: "Ocean Laser AR", color: "rgba(6, 182, 212, 0.45)", ring: "#06b6d4", highlight: "rgba(165, 243, 252, 0.4)" },
    { id: "dark", name: "Midnight Gradient", color: "rgba(15, 23, 42, 0.85)", ring: "#475569", highlight: "rgba(203, 213, 225, 0.3)" },
    { id: "clear", name: "Blue-Cut Clear", color: "rgba(56, 189, 248, 0.2)", ring: "#38bdf8", highlight: "rgba(186, 230, 253, 0.45)" }
  ];

  const currentLens = lensOptions.find((l) => l.id === activeHeroLens);

  const handleWhatsAppChat = () => {
    const text = encodeURIComponent(
      "Assalam o Alaikum! I would like to inquire about frames, prescription lenses, and eye examination timings at Bismillah Optics."
    );
    window.open(`https://wa.me/${storeInfo?.whatsapp?.replace(/[^0-9]/g, "") || "923001234567"}?text=${text}`, "_blank");
  };

  return (
    <section className="hero-section">
      {/* Ambient background light halos */}
      <div className="hero-ambient-halo-left animate-pulse-glow" />
      <div className="hero-ambient-halo-right" />

      <div className="container hero-container">
        <div className="hero-grid">
          {/* Left Column: Vision Statement & Contact CTAs */}
          <div className="hero-content-col">
            <div className="glass-pill hero-badge-pill">
              <Sparkles size={14} color="var(--accent-gold)" style={{ flexShrink: 0 }} />
              <span className="text-gradient-gold">Precision Optical Care & Eyewear Studio</span>
            </div>

            <h1 className="hero-main-title">
              See The World In <br />
              <span className="text-gradient-laser">Flawless Clarity</span> &{" "}
              <span className="text-gradient-gold">Precision Vision</span>
            </h1>

            <p className="hero-description">
              Welcome to <strong>Bismillah Optics</strong>. Your trusted local eye care studio offering
              computerized vision testing, customized prescription lenses, anti-blue light protection,
              and designer eyewear fittings. Visit us today or contact our certified opticians directly.
            </p>

            {/* Balanced Luxury CTAs */}
            <div className="hero-cta-group">


              <button
                onClick={onOpenTryOn}
                className="btn-secondary hero-btn-sub"
                id="hero-tryon-btn"
              >
                <Glasses size={18} />
                <span>Virtual Try-On</span>
              </button>

              <a href="#contact" className="btn-secondary hero-btn-sub hero-btn-location">
                <MapPin size={17} />
                <span>Visit Studio</span>
              </a>
            </div>

            {/* Guaranteed Non-Clipping Trust Bar */}
            <div className="hero-trust-bar">
              <div className="hero-trust-chip">
                <CheckCircle2 size={16} color="var(--accent-emerald)" style={{ flexShrink: 0 }} />
                <span>Free Eye Testing</span>
              </div>
              <div className="hero-trust-chip">
                <ShieldCheck size={16} color="var(--accent-cyan)" style={{ flexShrink: 0 }} />
                <span>100% UV400 Protection</span>
              </div>
              <div className="hero-trust-chip">
                <Eye size={16} color="var(--accent-gold)" style={{ flexShrink: 0 }} />
                <span>Same-Day Lens Lab</span>
              </div>
            </div>
          </div>

          {/* Right Column: High-End Eyewear Showcase Card */}
          <div className="hero-showcase-wrapper">
            <div className="glass-card animate-float hero-showcase-card">
              {/* Card Header with zero truncation */}
              <div className="hero-card-header">
                <div className="glass-pill hero-card-badge">
                  <Sparkles size={12} color="var(--accent-gold)" />
                  <span>Custom Handcrafted</span>
                </div>
                <div className="hero-card-model-tag">
                  AeroTitan Aviator Series
                </div>
              </div>

              {/* Bespoke Photorealistic Designer Eyewear Artwork */}
              <div className="hero-glasses-stage">
                <svg
                  viewBox="0 0 520 230"
                  className="hero-glasses-svg"
                >
                  <defs>
                    {/* Multi-stop Titanium Gold Frame Gradient */}
                    <linearGradient id="titaniumGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#fffbeb" />
                      <stop offset="20%" stopColor="#fde68a" />
                      <stop offset="45%" stopColor="#f59e0b" />
                      <stop offset="75%" stopColor="#b45309" />
                      <stop offset="100%" stopColor="#78350f" />
                    </linearGradient>

                    {/* Darker Inner Bevel Gradient */}
                    <linearGradient id="innerBevelGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#92400e" />
                      <stop offset="50%" stopColor="#d97706" />
                      <stop offset="100%" stopColor="#fef08a" />
                    </linearGradient>

                    {/* Multi-Coating AR Iridescent Glare Sheen */}
                    <linearGradient id="arIridescentReflect" x1="15%" y1="10%" x2="85%" y2="90%">
                      <stop offset="0%" stopColor="rgba(255, 255, 255, 0.75)" />
                      <stop offset="25%" stopColor="rgba(56, 189, 248, 0.55)" />
                      <stop offset="55%" stopColor="rgba(16, 185, 129, 0.35)" />
                      <stop offset="80%" stopColor="rgba(168, 85, 247, 0.25)" />
                      <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
                    </linearGradient>

                    {/* Ambient Pedestal Shadow */}
                    <radialGradient id="eyewearShadow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="rgba(0, 0, 0, 0.65)" />
                      <stop offset="60%" stopColor="rgba(0, 0, 0, 0.25)" />
                      <stop offset="100%" stopColor="transparent" />
                    </radialGradient>
                  </defs>

                  {/* Soft Floating Studio Shadow */}
                  <ellipse cx="260" cy="208" rx="200" ry="14" fill="url(#eyewearShadow)" />

                  {/* Mechanical Spring Hinges & Temple Arms */}
                  {/* Left Temple Arm */}
                  <path
                    d="M 95 96 Q 60 92 25 106 Q 14 111 8 118"
                    stroke="url(#titaniumGoldGrad)"
                    strokeWidth="4"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 8 118 Q 4 125 12 132"
                    stroke="#b45309"
                    strokeWidth="5"
                    fill="none"
                    strokeLinecap="round"
                  />
                  {/* Left Hinge Barrel */}
                  <rect x="92" y="91" width="8" height="10" rx="2" fill="url(#titaniumGoldGrad)" />

                  {/* Right Temple Arm */}
                  <path
                    d="M 425 96 Q 460 92 495 106 Q 506 111 512 118"
                    stroke="url(#titaniumGoldGrad)"
                    strokeWidth="4"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 512 118 Q 516 125 508 132"
                    stroke="#b45309"
                    strokeWidth="5"
                    fill="none"
                    strokeLinecap="round"
                  />
                  {/* Right Hinge Barrel */}
                  <rect x="420" y="91" width="8" height="10" rx="2" fill="url(#titaniumGoldGrad)" />

                  {/* Left Eyewear Lens & Double Rim */}
                  <ellipse
                    cx="182"
                    cy="116"
                    rx="76"
                    ry="62"
                    fill={currentLens?.color || "rgba(245, 158, 11, 0.5)"}
                    stroke="url(#titaniumGoldGrad)"
                    strokeWidth="5"
                    style={{ transition: "fill 0.45s ease" }}
                  />
                  {/* Left Rim Inner Chamfer Highlight */}
                  <ellipse
                    cx="182"
                    cy="116"
                    rx="73.5"
                    ry="59.5"
                    fill="none"
                    stroke="url(#innerBevelGrad)"
                    strokeWidth="1.5"
                    opacity="0.8"
                  />
                  {/* Left Lens AR Iridescent Sheen */}
                  <path
                    d="M 132 82 Q 182 68 232 98 Q 182 86 132 82 Z"
                    fill="url(#arIridescentReflect)"
                  />
                  <ellipse cx="148" cy="98" rx="10" ry="4" fill="rgba(255,255,255,0.4)" transform="rotate(-20 148 98)" />

                  {/* Right Eyewear Lens & Double Rim */}
                  <ellipse
                    cx="338"
                    cy="116"
                    rx="76"
                    ry="62"
                    fill={currentLens?.color || "rgba(245, 158, 11, 0.5)"}
                    stroke="url(#titaniumGoldGrad)"
                    strokeWidth="5"
                    style={{ transition: "fill 0.45s ease" }}
                  />
                  {/* Right Rim Inner Chamfer Highlight */}
                  <ellipse
                    cx="338"
                    cy="116"
                    rx="73.5"
                    ry="59.5"
                    fill="none"
                    stroke="url(#innerBevelGrad)"
                    strokeWidth="1.5"
                    opacity="0.8"
                  />
                  {/* Right Lens AR Iridescent Sheen */}
                  <path
                    d="M 288 82 Q 338 68 388 98 Q 338 86 288 82 Z"
                    fill="url(#arIridescentReflect)"
                  />
                  <ellipse cx="304" cy="98" rx="10" ry="4" fill="rgba(255,255,255,0.4)" transform="rotate(-20 304 98)" />

                  {/* Aviator Double Bridge (Top Brow Bar & Center Bridge) */}
                  <path
                    d="M 230 76 Q 260 70 290 76"
                    stroke="url(#titaniumGoldGrad)"
                    strokeWidth="4.5"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 234 105 Q 260 96 286 105"
                    stroke="url(#titaniumGoldGrad)"
                    strokeWidth="5"
                    fill="none"
                    strokeLinecap="round"
                  />
                  {/* Center Micro Screw Detail */}
                  <circle cx="260" cy="73" r="2.5" fill="#fef08a" stroke="#78350f" strokeWidth="0.8" />

                  {/* Translucent Silicone Nose Pads & Stems */}
                  <path d="M 242 114 Q 240 126 244 135" stroke="url(#titaniumGoldGrad)" strokeWidth="2.5" fill="none" />
                  <ellipse cx="245" cy="135" rx="4.5" ry="9" fill="rgba(255, 255, 255, 0.45)" stroke="rgba(255, 255, 255, 0.8)" strokeWidth="1" />

                  <path d="M 278 114 Q 280 126 276 135" stroke="url(#titaniumGoldGrad)" strokeWidth="2.5" fill="none" />
                  <ellipse cx="275" cy="135" rx="4.5" ry="9" fill="rgba(255, 255, 255, 0.45)" stroke="rgba(255, 255, 255, 0.8)" strokeWidth="1" />
                </svg>
              </div>

              {/* Jewelry-Grade Interactive Lens Swatch Selector */}
              <div className="hero-lens-panel">
                <div className="hero-lens-header">
                  <span className="hero-lens-label">Filter & Coating Preview:</span>
                  <span className="hero-lens-name">{currentLens?.name}</span>
                </div>
                <div className="hero-swatch-cluster">
                  {lensOptions.map((lens) => {
                    const isSel = activeHeroLens === lens.id;
                    return (
                      <button
                        key={lens.id}
                        onClick={() => setActiveHeroLens(lens.id)}
                        className={`hero-swatch-disc ${isSel ? "selected" : ""}`}
                        title={lens.name}
                        aria-label={lens.name}
                      >
                        <span
                          className="hero-swatch-inner"
                          style={{
                            background: lens.ring,
                            boxShadow: isSel ? `0 0 12px ${lens.ring}` : "none"
                          }}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Consultation & Shop Availability Footer */}
              <div className="hero-card-footer">
                <div>
                  <div className="hero-footer-material">
                    Japanese Beta-Titanium
                  </div>
                  <div className="hero-footer-status">
                    ✔ Available in Our Store
                  </div>
                </div>

                <button
                  onClick={handleWhatsAppChat}
                  className="btn-whatsapp hero-footer-wa-btn"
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
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          overflow: hidden;
          padding-top: calc(var(--nav-height) + 32px);
          padding-bottom: 72px;
        }

        .hero-ambient-halo-left {
          position: absolute;
          top: 15%;
          left: 8%;
          width: 38vw;
          height: 38vw;
          max-width: 480px;
          max-height: 480px;
          background: radial-gradient(circle, rgba(6, 182, 212, 0.12) 0%, transparent 70%);
          filter: blur(65px);
          pointer-events: none;
          z-index: 1;
        }

        .hero-ambient-halo-right {
          position: absolute;
          top: 22%;
          right: 8%;
          width: 42vw;
          height: 42vw;
          max-width: 520px;
          max-height: 520px;
          background: radial-gradient(circle, rgba(245, 158, 11, 0.1) 0%, transparent 70%);
          filter: blur(75px);
          pointer-events: none;
          z-index: 1;
        }

        .hero-container {
          position: relative;
          z-index: 3;
        }

        .hero-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
          align-items: center;
        }

        .hero-badge-pill {
          margin-bottom: 18px;
        }

        .hero-main-title {
          font-size: clamp(1.85rem, 5vw, 3.8rem);
          font-weight: 800;
          line-height: 1.14;
          margin-bottom: 20px;
          letter-spacing: -0.025em;
        }

        .hero-description {
          font-size: clamp(0.95rem, 1.4vw, 1.15rem);
          max-width: 560px;
          line-height: 1.65;
          margin-bottom: 30px;
          color: var(--text-secondary);
        }

        .hero-cta-group {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          align-items: center;
          margin-bottom: 34px;
        }

        .hero-btn-main {
          padding: 12px 24px;
        }

        .hero-btn-sub {
          padding: 12px 20px;
        }

        .hero-trust-bar {
          display: flex;
          flex-wrap: wrap;
          gap: 12px 22px;
          align-items: center;
          max-width: 620px;
          padding-top: 22px;
          border-top: 1px solid var(--border-glass);
        }

        .hero-trust-chip {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.86rem;
          font-weight: 600;
          color: var(--text-primary);
          white-space: nowrap;
          flex-shrink: 0;
        }

        .hero-showcase-wrapper {
          display: flex;
          justifyContent: center;
          position: relative;
          width: 100%;
        }

        .hero-showcase-card {
          width: 100%;
          max-width: 540px;
          position: relative;
          overflow: hidden;
          padding: 28px;
          border: 1px solid rgba(255, 255, 255, 0.12);
        }

        .hero-card-header {
          display: flex;
          justifyContent: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 12px;
        }

        .hero-card-badge {
          font-size: 0.74rem;
          padding: 4px 12px;
        }

        .hero-card-model-tag {
          font-size: 0.82rem;
          color: var(--text-secondary);
          font-weight: 600;
          white-space: nowrap;
        }

        .hero-glasses-stage {
          position: relative;
          height: 220px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 12px 0;
        }

        .hero-glasses-svg {
          width: 100%;
          max-width: 480px;
          height: auto;
          filter: drop-shadow(0 12px 30px rgba(0, 0, 0, 0.6));
        }

        .hero-lens-panel {
          background: var(--bg-surface-elevated);
          padding: 14px 18px;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-glass);
          margin-bottom: 18px;
        }

        .hero-lens-header {
          display: flex;
          justifyContent: space-between;
          align-items: center;
          margin-bottom: 10px;
          flex-wrap: wrap;
          gap: 8px;
        }

        .hero-lens-label {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-secondary);
          white-space: nowrap;
        }

        .hero-lens-name {
          font-size: 0.82rem;
          font-weight: 700;
          color: var(--accent-cyan-light);
          white-space: nowrap;
        }

        .hero-swatch-cluster {
          display: flex;
          gap: 12px;
          align-items: center;
        }

        .hero-swatch-disc {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.05);
          border: 2px solid transparent;
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
          cursor: pointer;
          padding: 0;
        }

        .hero-swatch-disc:hover {
          transform: scale(1.1);
          background: rgba(255, 255, 255, 0.1);
        }

        .hero-swatch-disc.selected {
          border-color: #ffffff;
          transform: scale(1.16);
        }

        .hero-swatch-inner {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          display: block;
          transition: transform 0.2s ease;
        }

        .hero-card-footer {
          display: flex;
          justifyContent: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
        }

        .hero-footer-material {
          font-size: 0.92rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .hero-footer-status {
          font-size: 0.76rem;
          color: var(--accent-emerald);
          font-weight: 600;
        }

        .hero-footer-wa-btn {
          padding: 9px 16px;
          font-size: 0.82rem;
        }

        @media (min-width: 992px) {
          .hero-grid {
            grid-template-columns: 1.15fr 0.85fr;
          }
        }

        @media (max-width: 768px) {
          .hero-section {
            padding-top: calc(var(--nav-height) + 16px);
            padding-bottom: 44px;
            min-height: auto;
          }
          .hero-showcase-card {
            padding: 22px 18px;
          }
          .hero-glasses-stage {
            height: 180px;
          }
        }

        @media (max-width: 480px) {
          .hero-main-title {
            font-size: 1.85rem;
            line-height: 1.2;
          }
          .hero-description {
            font-size: 0.9rem;
            margin-bottom: 24px;
          }
          .hero-cta-group {
            flex-direction: column;
            align-items: stretch;
            gap: 10px;
            margin-bottom: 24px;
          }
          .hero-btn-main,
          .hero-btn-sub {
            width: 100%;
            justify-content: center;
          }
          .hero-trust-bar {
            gap: 10px 14px;
            padding-top: 16px;
          }
          .hero-trust-chip {
            font-size: 0.78rem;
          }
          .hero-showcase-card {
            padding: 16px 14px;
          }
          .hero-glasses-stage {
            height: 150px;
          }
          .hero-card-footer {
            flex-direction: column;
            align-items: stretch;
            gap: 10px;
          }
          .hero-footer-wa-btn {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}
