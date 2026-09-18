import { useState } from "react";
import {
  Layers,
  Sparkles,
  Shield,
  Eye,
  Sliders,
  Check,
  Zap,
  Info,
  ChevronRight,
  MessageCircle
} from "lucide-react";
import { lensCoatings, lensIndexes } from "../data/lensTypes";

export default function LensLab({ storeInfo }) {
  const [sliderPos, setSliderPos] = useState(50);
  const [selectedCoatingId, setSelectedCoatingId] = useState("blue-defense");
  const [selectedIndex, setSelectedIndex] = useState("1.61");
  const [sphPower, setSphPower] = useState(-2.5);

  const activeCoating = lensCoatings.find((c) => c.id === selectedCoatingId) || lensCoatings[1];
  const activeIndexObj = lensIndexes.find((i) => i.index === selectedIndex) || lensIndexes[1];

  // Lens edge thickness calculation simulator
  const absSph = Math.abs(sphPower);
  const rawEdgeThickness = Math.max(2, 2 + absSph * 0.9);
  const finalEdgeThickness = ((rawEdgeThickness * activeIndexObj.thicknessPct) / 100).toFixed(1);

  const handleWhatsAppLensInquiry = () => {
    const text = encodeURIComponent(
      `Assalam o Alaikum! I would like to consult about ophthalmic lenses at Bismillah Optics:\n\n• Coating: *${activeCoating.name}*\n• Refractive Index: *${activeIndexObj.index} (${activeIndexObj.name})*\n• My Estimated Sphere: *${sphPower > 0 ? "+" : ""}${sphPower.toFixed(2)} D*\n\nCan I get this fitted at your shop?`
    );
    window.open(`https://wa.me/${storeInfo?.whatsapp?.replace(/[^0-9]/g, "") || "923001234567"}?text=${text}`, "_blank");
  };

  return (
    <section id="lens-lab" className="section-wrapper">
      <div className="container">
        {/* Section Heading */}
        <div className="section-heading-group">
          <div className="section-badge">
            <Layers size={14} />
            <span>High-Definition Ophthalmic Science</span>
          </div>
          <h2 className="section-title">
            The Interactive <span className="text-gradient-cyan">Lens Lab</span> & Thickness Simulator
          </h2>
          <p className="section-subtitle">
            Experience the difference in clarity between standard lenses and specialized anti-reflective
            coatings, and visualize edge thickness based on your prescription power.
          </p>
        </div>

        {/* 1. Interactive Split-Screen Optical Vision Simulator */}
        <div
          className="glass-card"
          style={{
            padding: "32px",
            marginBottom: "48px",
            overflow: "hidden"
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px",
              flexWrap: "wrap",
              gap: "12px"
            }}
          >
            <div>
              <h3 style={{ fontSize: "1.2rem", fontWeight: 700 }}>
                Interactive Clarity & Glare Comparison
              </h3>
              <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                Drag the slider to compare Standard Uncoated Lens vs <strong>Bismillah Blue-Shield AR</strong>
              </p>
            </div>
            <div className="glass-pill" style={{ fontSize: "0.8rem" }}>
              <Sparkles size={14} color="var(--accent-cyan-light)" />
              <span>Drag Center Divider</span>
            </div>
          </div>

          {/* Interactive Split View Canvas/Container */}
          <div
            className="lens-split-stage"
            style={{
              position: "relative",
              borderRadius: "var(--radius-md)",
              overflow: "hidden",
              border: "1px solid var(--border-glass)",
              userSelect: "none",
              cursor: "ew-resize"
            }}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
              setSliderPos((x / rect.width) * 100);
            }}
            onTouchMove={(e) => {
              if (!e.touches[0]) return;
              const rect = e.currentTarget.getBoundingClientRect();
              const x = Math.max(0, Math.min(e.touches[0].clientX - rect.left, rect.width));
              setSliderPos((x / rect.width) * 100);
            }}
          >
            {/* Background 1: Standard Uncoated Lens */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden"
              }}
            >
              <div
                style={{
                  width: "80%",
                  height: "75%",
                  borderRadius: "16px",
                  background: "#090d16",
                  border: "2px solid #334155",
                  padding: "24px",
                  position: "relative",
                  filter: "blur(1.5px)"
                }}
              >
                <div style={{ color: "#38bdf8", fontFamily: "monospace", fontSize: "0.85rem", marginBottom: "8px" }}>
                  &gt; Screen Fatigue & Harsh Reflected Glares Active...
                </div>
                <div style={{ color: "#94a3b8", fontSize: "0.8rem", lineHeight: "1.6" }}>
                  Standard untreated lenses reflect 12% to 15% of ambient office light, creating double
                  images, eye fatigue, and blurred contrast.
                </div>
                <div
                  style={{
                    position: "absolute",
                    top: "30%",
                    left: "25%",
                    width: "120px",
                    height: "120px",
                    borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(255,255,255,0.7) 0%, rgba(56,189,248,0.4) 40%, transparent 70%)",
                    filter: "blur(15px)"
                  }}
                />
              </div>

              <div
                style={{
                  position: "absolute",
                  bottom: "20px",
                  left: "24px",
                  background: "rgba(0,0,0,0.6)",
                  padding: "6px 14px",
                  borderRadius: "var(--radius-full)",
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  color: "#ef4444"
                }}
              >
                ✖ Standard Uncoated (Glare & Reflections)
              </div>
            </div>

            {/* Background 2: Bismillah Blue-Shield HD Lens */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                bottom: 0,
                width: `${sliderPos}%`,
                background: "linear-gradient(135deg, #071326 0%, #030712 100%)",
                borderRight: "3px solid var(--accent-cyan)",
                overflow: "hidden",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "5px 0 25px rgba(6, 182, 212, 0.4)"
              }}
            >
              <div
                style={{
                  width: "80vw",
                  maxWidth: "800px",
                  height: "75%",
                  borderRadius: "16px",
                  background: "#080f1d",
                  border: "2px solid #0284c7",
                  padding: "24px",
                  position: "relative",
                  boxShadow: "0 0 40px rgba(6, 182, 212, 0.2)"
                }}
              >
                <div
                  style={{
                    color: "var(--accent-emerald)",
                    fontFamily: "monospace",
                    fontSize: "0.85rem",
                    marginBottom: "8px",
                    fontWeight: 700
                  }}
                >
                  ✔ 99.8% Transmittance & 420nm Blue-Shield Filter Enabled
                </div>
                <div style={{ color: "#f8fafc", fontSize: "0.85rem", lineHeight: "1.6", fontWeight: 500 }}>
                  Razor-sharp typography, ultra-high contrast, and zero surface reflections. Experience
                  pure relaxed vision during long screen sessions and night driving.
                </div>
              </div>

              <div
                style={{
                  position: "absolute",
                  bottom: "20px",
                  left: "24px",
                  background: "rgba(6, 182, 212, 0.3)",
                  border: "1px solid var(--accent-cyan)",
                  padding: "6px 14px",
                  borderRadius: "var(--radius-full)",
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  color: "#ffffff"
                }}
              >
                ✔ Bismillah Optics HD Blue-Defense
              </div>
            </div>

            {/* Slider Handle Divider */}
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: `${sliderPos}%`,
                transform: "translate(-50%, -50%)",
                width: "42px",
                height: "42px",
                borderRadius: "50%",
                background: "var(--accent-cyan)",
                boxShadow: "0 0 20px var(--accent-cyan)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#000",
                pointerEvents: "none"
              }}
            >
              <Sliders size={20} />
            </div>
          </div>
        </div>

        {/* 2. Prescription Index & Thickness Simulator */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "36px"
          }}
          className="lens-calculator-grid"
        >
          {/* Left: Interactive Parameters */}
          <div className="glass-card" style={{ padding: "32px" }}>
            <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "20px" }}>
              1. Select Ophthalmic Lens Technology
            </h3>

            {/* Sphere Power Slider */}
            <div style={{ marginBottom: "24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                <span style={{ fontSize: "0.88rem", fontWeight: 600 }}>Sphere Power (SPH / Distance):</span>
                <span style={{ fontWeight: 800, color: "var(--accent-cyan-light)" }}>
                  {sphPower > 0 ? `+${sphPower.toFixed(2)}` : `${sphPower.toFixed(2)}`} D
                </span>
              </div>
              <input
                type="range"
                min="-8.00"
                max="4.00"
                step="0.25"
                value={sphPower}
                onChange={(e) => setSphPower(parseFloat(e.target.value))}
                style={{ width: "100%", accentColor: "var(--accent-cyan)" }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.72rem", color: "var(--text-muted)", marginTop: "4px" }}>
                <span>-8.00 (High Myopia)</span>
                <span>0.00 (Plano)</span>
                <span>+4.00 (Hyperopia)</span>
              </div>
            </div>

            {/* High Index Selector */}
            <div style={{ marginBottom: "28px" }}>
              <div style={{ fontSize: "0.88rem", fontWeight: 600, marginBottom: "10px" }}>
                Refractive Index (Profile Slimness):
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: "10px" }}>
                {lensIndexes.map((idx) => {
                  const isSel = selectedIndex === idx.index;
                  return (
                    <button
                      key={idx.index}
                      onClick={() => setSelectedIndex(idx.index)}
                      style={{
                        padding: "12px",
                        borderRadius: "var(--radius-sm)",
                        background: isSel ? "rgba(6, 182, 212, 0.15)" : "var(--bg-button-inactive)",
                        border: isSel ? "1px solid var(--accent-cyan)" : "1px solid var(--border-inactive)",
                        textAlign: "left",
                        transition: "all 0.2s ease",
                        boxShadow: "0 2px 5px rgba(0,0,0,0.03)"
                      }}
                    >
                      <div style={{ fontWeight: 800, fontSize: "1.05rem", color: isSel ? "var(--accent-cyan)" : "var(--text-primary)" }}>
                        {idx.index}
                      </div>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-secondary)", marginTop: "2px" }}>
                        {idx.name}
                      </div>
                      <div style={{ fontSize: "0.72rem", color: "var(--accent-emerald)", fontWeight: 700, marginTop: "4px" }}>
                        {100 - idx.thicknessPct === 0 ? "Standard" : `${100 - idx.thicknessPct}% Thinner`}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Specialized Coating Selection */}
            <div>
              <div style={{ fontSize: "0.88rem", fontWeight: 600, marginBottom: "12px" }}>
                Specialized Lens Treatment:
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {lensCoatings.map((coat) => {
                  const isSel = selectedCoatingId === coat.id;
                  return (
                    <div
                      key={coat.id}
                      onClick={() => setSelectedCoatingId(coat.id)}
                      style={{
                        padding: "14px 18px",
                        borderRadius: "var(--radius-sm)",
                        background: isSel ? "rgba(245, 158, 11, 0.14)" : "var(--bg-button-inactive)",
                        border: isSel ? "1px solid var(--accent-gold)" : "1px solid var(--border-inactive)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                        boxShadow: "0 2px 5px rgba(0,0,0,0.03)"
                      }}
                    >
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <span style={{ fontWeight: 700, fontSize: "0.95rem" }}>{coat.name}</span>
                          <span
                            style={{
                              fontSize: "0.7rem",
                              padding: "2px 8px",
                              borderRadius: "var(--radius-full)",
                              background: "rgba(245, 158, 11, 0.2)",
                              color: "var(--accent-gold-light)",
                              fontWeight: 700
                            }}
                          >
                            {coat.badge}
                          </span>
                        </div>
                        <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)", marginTop: "4px" }}>
                          {coat.description}
                        </div>
                      </div>
                      <div style={{ fontSize: "0.82rem", color: isSel ? "var(--accent-gold-light)" : "var(--text-muted)", fontWeight: 700 }}>
                        {isSel ? "Selected" : "Select"}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Simulated Physical Cross-Section & Benefits Overview */}
          <div className="glass-card" style={{ padding: "32px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "16px" }}>
                2. Optical Profile & Thickness Simulation
              </h3>

              {/* Simulated Lens Edge Cross Section Drawing */}
              <div
                style={{
                  background: "var(--bg-surface-elevated)",
                  padding: "24px",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid var(--border-glass)",
                  marginBottom: "24px",
                  textAlign: "center"
                }}
              >
                <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginBottom: "16px" }}>
                  Estimated Lens Profile ({activeIndexObj.index} High Index)
                </div>

                <div
                  style={{
                    height: "90px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}
                >
                  <svg viewBox="0 0 280 80" style={{ width: "240px", height: "70px" }}>
                    <defs>
                      <linearGradient id="lensGlassGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="rgba(56, 189, 248, 0.6)" />
                        <stop offset="50%" stopColor="rgba(56, 189, 248, 0.15)" />
                        <stop offset="100%" stopColor="rgba(56, 189, 248, 0.6)" />
                      </linearGradient>
                    </defs>

                    <path
                      d={`M 20 ${40 - finalEdgeThickness * 3} Q 140 ${40 - 4} 260 ${40 - finalEdgeThickness * 3} L 260 ${40 + finalEdgeThickness * 3} Q 140 ${40 + 4} 20 ${40 + finalEdgeThickness * 3} Z`}
                      fill="url(#lensGlassGrad2)"
                      stroke="var(--accent-cyan)"
                      strokeWidth="2"
                    />
                    <line x1="10" y1={40 - finalEdgeThickness * 3} x2="10" y2={40 + finalEdgeThickness * 3} stroke="#f59e0b" strokeWidth="1.5" />
                  </svg>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-around",
                    fontSize: "0.82rem",
                    paddingTop: "12px",
                    borderTop: "1px solid var(--border-glass)"
                  }}
                >
                  <div>
                    <span style={{ color: "var(--text-muted)" }}>Edge Thickness: </span>
                    <strong style={{ color: "var(--accent-cyan-light)" }}>{finalEdgeThickness} mm</strong>
                  </div>
                  <div>
                    <span style={{ color: "var(--text-muted)" }}>Weight Reduction: </span>
                    <strong style={{ color: "var(--accent-emerald)" }}>{100 - activeIndexObj.thicknessPct}% lighter</strong>
                  </div>
                </div>
              </div>

              {/* Benefits & Protection Breakdown (Zero Prices) */}
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "24px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.88rem", paddingBottom: "8px", borderBottom: "1px solid var(--border-glass)" }}>
                  <span style={{ color: "var(--text-secondary)" }}>Selected Technology:</span>
                  <strong style={{ color: "var(--text-primary)" }}>{activeCoating.name}</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.88rem", paddingBottom: "8px", borderBottom: "1px solid var(--border-glass)" }}>
                  <span style={{ color: "var(--text-secondary)" }}>Blue Light Block:</span>
                  <strong style={{ color: "var(--accent-cyan-light)" }}>{activeCoating.blueBlock}% Shield</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.88rem", paddingBottom: "8px", borderBottom: "1px solid var(--border-glass)" }}>
                  <span style={{ color: "var(--text-secondary)" }}>UV Filtration:</span>
                  <strong style={{ color: "var(--accent-emerald)" }}>{activeCoating.uvProtection}</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.88rem", paddingBottom: "8px", borderBottom: "1px solid var(--border-glass)" }}>
                  <span style={{ color: "var(--text-secondary)" }}>Recommended Use:</span>
                  <span style={{ color: "var(--accent-gold-light)", fontWeight: 600 }}>{activeCoating.idealFor}</span>
                </div>
              </div>
            </div>

            {/* Inquire on WhatsApp Button */}
            <button
              onClick={handleWhatsAppLensInquiry}
              className="btn-whatsapp"
              style={{ width: "100%", padding: "14px" }}
            >
              <MessageCircle size={18} />
              <span>Chat us on WhatsApp</span>
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .lens-split-stage {
          height: 360px;
        }

        @media (max-width: 768px) {
          .lens-split-stage {
            height: 290px;
          }
        }

        @media (max-width: 480px) {
          .lens-split-stage {
            height: 240px;
          }
        }

        @media (min-width: 992px) {
          .lens-calculator-grid {
            grid-template-columns: 1.2fr 0.8fr !important;
          }
        }
      `}</style>
    </section>
  );
}
