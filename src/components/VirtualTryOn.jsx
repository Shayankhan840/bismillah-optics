import { useState } from "react";
import {
  Glasses,
  Sliders,
  Sparkles,
  RotateCcw,
  User,
  MessageCircle,
  CheckCircle2
} from "lucide-react";

export default function VirtualTryOn({ storeInfo }) {
  const [selectedFrame, setSelectedFrame] = useState("aviator");
  const [faceShape, setFaceShape] = useState("oval");
  const [lensTint, setLensTint] = useState("clear");
  const [frameScale, setFrameScale] = useState(100);
  const [frameY, setFrameY] = useState(0);
  const [tiltAngle, setTiltAngle] = useState(0);
  const [frameColor, setFrameColor] = useState("gold");

  const faceShapes = [
    { id: "oval", label: "Oval Face", tip: "Almost all frame shapes suit an oval face." },
    { id: "round", label: "Round Face", tip: "Angular, geometric and rectangular frames add structure." },
    { id: "square", label: "Square Face", tip: "Curved, round or aviator frames soften strong jawlines." },
    { id: "heart", label: "Heart Face", tip: "Lightweight rimless or bottom-heavy frames balance the chin." },
    { id: "diamond", label: "Diamond Face", tip: "Cat-eye and oval frames flatter prominent cheekbones." }
  ];

  const frameModels = [
    {
      id: "aviator",
      name: "AeroTitan Gold Aviator",
      shape: "Aviator",
      material: "Beta Titanium",
      recommendedFor: ["oval", "square", "heart"]
    },
    {
      id: "wayfarer",
      name: "Milano Acetate Wayfarer",
      shape: "Wayfarer",
      material: "Handcrafted Acetate",
      recommendedFor: ["oval", "round"]
    },
    {
      id: "round",
      name: "Nordic Minimalist Round",
      shape: "Round",
      material: "Memory Titanium",
      recommendedFor: ["oval", "square"]
    },
    {
      id: "cat-eye",
      name: "Venice Luxury Cat-Eye",
      shape: "Cat-Eye",
      material: "Layered Acetate",
      recommendedFor: ["round", "diamond", "oval"]
    },
    {
      id: "geometric",
      name: "HexaPro Geometric Rimless",
      shape: "Geometric",
      material: "Rimless Compression Titanium",
      recommendedFor: ["round", "oval", "heart"]
    }
  ];

  const lensTints = [
    { id: "clear", name: "Blue-Cut Clear", color: "rgba(56, 189, 248, 0.18)" },
    { id: "smoke", name: "Polarized Smoke", color: "rgba(15, 23, 42, 0.82)" },
    { id: "amber", name: "Sunset Amber", color: "rgba(245, 158, 11, 0.5)" },
    { id: "emerald", name: "Emerald Mirror", color: "rgba(16, 185, 129, 0.55)" },
    { id: "ocean", name: "Ocean Sapphire", color: "rgba(6, 182, 212, 0.55)" }
  ];

  const frameColors = [
    { id: "gold", name: "Imperial Gold", stroke: "#eab308" },
    { id: "black", name: "Onyx Black", stroke: "#18181b" },
    { id: "silver", name: "Titanium Silver", stroke: "#94a3b8" },
    { id: "tortoise", name: "Havana Brown", stroke: "#78350f" }
  ];

  const currentFrameModel = frameModels.find((f) => f.id === selectedFrame);
  const currentTint = lensTints.find((t) => t.id === lensTint);
  const currentColor = frameColors.find((c) => c.id === frameColor);

  const handleResetAdjustments = () => {
    setFrameScale(100);
    setFrameY(0);
    setTiltAngle(0);
  };

  const handleWhatsAppConsult = () => {
    const text = encodeURIComponent(
      `Assalam o Alaikum! I tried the Virtual Frame Try-On for Bismillah Optics:\n\n• Frame Model: *${currentFrameModel.name}* (${currentFrameModel.shape})\n• Frame Color: *${currentColor.name}*\n• Lens Tint: *${currentTint.name}*\n• Face Shape: *${faceShape.toUpperCase()}*\n\nCan I try this frame in your shop or check lens fitting options?`
    );
    window.open(`https://wa.me/${storeInfo?.whatsapp?.replace(/[^0-9]/g, "") || "923001234567"}?text=${text}`, "_blank");
  };

  return (
    <section id="try-on" className="section-wrapper" style={{ background: "var(--bg-section-alt)" }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-heading-group">
          <div className="section-badge">
            <Sparkles size={14} />
            <span>Interactive Eyewear Studio</span>
          </div>
          <h2 className="section-title">
            Virtual Frame <span className="text-gradient-laser">Try-On Mirror</span>
          </h2>
          <p className="section-subtitle">
            Find the ideal frame proportions for your facial structure. Experiment with frame styles,
            temple finishes, and specialized lens coatings before visiting our shop.
          </p>
        </div>

        {/* Main Studio Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "36px",
            alignItems: "start"
          }}
          className="tryon-layout"
        >
          {/* Virtual Mirror Simulation Stage */}
          <div
            className="glass-card"
            style={{
              padding: "32px",
              position: "relative",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              alignItems: "center"
            }}
          >
            {/* Mirror Header Status */}
            <div
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "20px"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    background: "var(--accent-cyan)"
                  }}
                  className="pulse-online"
                />
                <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--accent-cyan-light)" }}>
                  LIVE FITTING MIRROR
                </span>
              </div>
              <button
                onClick={handleResetAdjustments}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "0.8rem",
                  color: "var(--text-secondary)",
                  background: "rgba(255,255,255,0.05)",
                  padding: "5px 12px",
                  borderRadius: "var(--radius-full)"
                }}
              >
                <RotateCcw size={13} />
                <span>Reset Sliders</span>
              </button>
            </div>

            {/* Simulated Face & Eyewear Canvas Stage */}
            <div
              className="tryon-stage-box"
              style={{
                position: "relative",
                width: "100%",
                maxWidth: "460px",
                borderRadius: "var(--radius-lg)",
                background: "linear-gradient(180deg, #0d1424 0%, #080c16 100%)",
                border: "1px solid var(--border-glass)",
                overflow: "hidden",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "inset 0 0 60px rgba(0,0,0,0.8)"
              }}
            >
              {/* Studio lighting caustic effect */}
              <div
                style={{
                  position: "absolute",
                  top: "-20%",
                  left: "20%",
                  width: "250px",
                  height: "250px",
                  background: "radial-gradient(circle, rgba(56, 189, 248, 0.15) 0%, transparent 70%)",
                  filter: "blur(30px)",
                  pointerEvents: "none"
                }}
              />

              {/* Face Anatomical Silhouette SVG */}
              <svg
                viewBox="0 0 300 360"
                className="tryon-face-svg"
                style={{
                  filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.4))",
                  opacity: 0.85
                }}
              >
                <defs>
                  <linearGradient id="faceGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#1e293b" />
                    <stop offset="100%" stopColor="#0f172a" />
                  </linearGradient>
                </defs>

                {/* Face contour according to face shape */}
                {faceShape === "round" && (
                  <path
                    d="M 60 140 C 60 70, 240 70, 240 140 C 240 230, 210 270, 150 285 C 90 270, 60 230, 60 140 Z"
                    fill="url(#faceGrad)"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="1.5"
                  />
                )}
                {faceShape === "square" && (
                  <path
                    d="M 65 130 C 65 80, 235 80, 235 130 C 235 220, 230 260, 185 280 C 150 285, 115 280, 65 260 C 65 220, 65 170, 65 130 Z"
                    fill="url(#faceGrad)"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="1.5"
                  />
                )}
                {faceShape === "heart" && (
                  <path
                    d="M 55 120 C 55 70, 245 70, 245 120 C 245 200, 200 250, 150 295 C 100 250, 55 200, 55 120 Z"
                    fill="url(#faceGrad)"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="1.5"
                  />
                )}
                {faceShape === "diamond" && (
                  <path
                    d="M 80 100 C 110 70, 190 70, 220 100 C 260 150, 230 230, 150 290 C 70 230, 40 150, 80 100 Z"
                    fill="url(#faceGrad)"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="1.5"
                  />
                )}
                {faceShape === "oval" && (
                  <path
                    d="M 65 130 C 65 65, 235 65, 235 130 C 235 225, 210 280, 150 290 C 90 280, 65 225, 65 130 Z"
                    fill="url(#faceGrad)"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="1.5"
                  />
                )}

                {/* Eyebrows */}
                <path d="M 85 142 Q 115 135 135 142" stroke="rgba(255,255,255,0.25)" strokeWidth="3" fill="none" strokeLinecap="round" />
                <path d="M 165 142 Q 185 135 215 142" stroke="rgba(255,255,255,0.25)" strokeWidth="3" fill="none" strokeLinecap="round" />

                {/* Eyes */}
                <ellipse cx="110" cy="158" rx="14" ry="7" fill="#0f172a" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                <circle cx="110" cy="158" r="4.5" fill="#38bdf8" />
                <circle cx="112" cy="156" r="1.5" fill="#ffffff" />

                <ellipse cx="190" cy="158" rx="14" ry="7" fill="#0f172a" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                <circle cx="190" cy="158" r="4.5" fill="#38bdf8" />
                <circle cx="192" cy="156" r="1.5" fill="#ffffff" />

                {/* Nose bridge */}
                <path d="M 150 160 L 146 195 L 155 198" stroke="rgba(255,255,255,0.18)" strokeWidth="2" fill="none" strokeLinecap="round" />

                {/* Lips */}
                <path d="M 130 235 Q 150 242 170 235" stroke="rgba(255,255,255,0.2)" strokeWidth="2" fill="none" strokeLinecap="round" />
              </svg>

              {/* Dynamic Eyewear Layer with Real-Time Transforms */}
              <div
                style={{
                  position: "absolute",
                  top: "44%",
                  left: "50%",
                  transform: `translate(-50%, calc(-50% + ${frameY}px)) scale(${frameScale / 100}) rotate(${tiltAngle}deg)`,
                  transformOrigin: "center center",
                  transition: "transform 0.15s ease-out",
                  width: "320px",
                  height: "120px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  pointerEvents: "none"
                }}
              >
                <svg
                  viewBox="0 0 320 110"
                  style={{ width: "100%", height: "100%", filter: "drop-shadow(0 12px 20px rgba(0,0,0,0.7))" }}
                >
                  <defs>
                    <linearGradient id="specularGlint" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="rgba(255,255,255,0.5)" />
                      <stop offset="30%" stopColor="rgba(255,255,255,0.05)" />
                      <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                    </linearGradient>
                  </defs>

                  {/* Frame variations */}
                  {selectedFrame === "aviator" && (
                    <>
                      <ellipse cx="105" cy="55" rx="46" ry="38" fill={currentTint.color} stroke={currentColor.stroke} strokeWidth="4" />
                      <path d="M 75 38 Q 105 28 135 44 Q 105 40 75 38 Z" fill="url(#specularGlint)" />
                      <ellipse cx="215" cy="55" rx="46" ry="38" fill={currentTint.color} stroke={currentColor.stroke} strokeWidth="4" />
                      <path d="M 185 38 Q 215 28 245 44 Q 215 40 185 38 Z" fill="url(#specularGlint)" />
                      <path d="M 143 32 Q 160 28 177 32" stroke={currentColor.stroke} strokeWidth="3.5" fill="none" strokeLinecap="round" />
                      <path d="M 148 50 Q 160 45 172 50" stroke={currentColor.stroke} strokeWidth="3.5" fill="none" strokeLinecap="round" />
                      <path d="M 59 48 Q 30 38 12 44" stroke={currentColor.stroke} strokeWidth="3.5" fill="none" strokeLinecap="round" />
                      <path d="M 261 48 Q 290 38 308 44" stroke={currentColor.stroke} strokeWidth="3.5" fill="none" strokeLinecap="round" />
                    </>
                  )}

                  {selectedFrame === "wayfarer" && (
                    <>
                      <rect x="58" y="24" width="88" height="66" rx="14" fill={currentTint.color} stroke={currentColor.stroke} strokeWidth="7" />
                      <path d="M 68 34 Q 100 28 136 38 Q 100 36 68 34 Z" fill="url(#specularGlint)" />
                      <rect x="174" y="24" width="88" height="66" rx="14" fill={currentTint.color} stroke={currentColor.stroke} strokeWidth="7" />
                      <path d="M 184 34 Q 216 28 252 38 Q 216 36 184 34 Z" fill="url(#specularGlint)" />
                      <path d="M 146 36 Q 160 28 174 36" stroke={currentColor.stroke} strokeWidth="7" fill="none" strokeLinecap="round" />
                      <ellipse cx="62" cy="30" rx="2" ry="1.2" fill="#ffffff" />
                      <ellipse cx="258" cy="30" rx="2" ry="1.2" fill="#ffffff" />
                    </>
                  )}

                  {selectedFrame === "round" && (
                    <>
                      <circle cx="105" cy="55" r="42" fill={currentTint.color} stroke={currentColor.stroke} strokeWidth="3.5" />
                      <path d="M 75 36 Q 105 26 135 44 Q 105 38 75 36 Z" fill="url(#specularGlint)" />
                      <circle cx="215" cy="55" r="42" fill={currentTint.color} stroke={currentColor.stroke} strokeWidth="3.5" />
                      <path d="M 185 36 Q 215 26 245 44 Q 215 38 185 36 Z" fill="url(#specularGlint)" />
                      <path d="M 147 48 Q 160 32 173 48" stroke={currentColor.stroke} strokeWidth="3.5" fill="none" strokeLinecap="round" />
                      <path d="M 63 55 L 20 52" stroke={currentColor.stroke} strokeWidth="3" strokeLinecap="round" />
                      <path d="M 257 55 L 300 52" stroke={currentColor.stroke} strokeWidth="3" strokeLinecap="round" />
                    </>
                  )}

                  {selectedFrame === "cat-eye" && (
                    <>
                      <path
                        d="M 52 24 C 85 16, 140 28, 146 54 C 146 76, 115 88, 88 88 C 62 88, 45 65, 52 24 Z"
                        fill={currentTint.color}
                        stroke={currentColor.stroke}
                        strokeWidth="6"
                      />
                      <path
                        d="M 268 24 C 235 16, 180 28, 174 54 C 174 76, 205 88, 232 88 C 258 88, 275 65, 268 24 Z"
                        fill={currentTint.color}
                        stroke={currentColor.stroke}
                        strokeWidth="6"
                      />
                      <path d="M 146 42 Q 160 34 174 42" stroke={currentColor.stroke} strokeWidth="5.5" fill="none" strokeLinecap="round" />
                    </>
                  )}

                  {selectedFrame === "geometric" && (
                    <>
                      <polygon
                        points="80,24 130,24 146,55 130,86 80,86 64,55"
                        fill={currentTint.color}
                        stroke={currentColor.stroke}
                        strokeWidth="2.5"
                      />
                      <polygon
                        points="190,24 240,24 256,55 240,86 190,86 174,55"
                        fill={currentTint.color}
                        stroke={currentColor.stroke}
                        strokeWidth="2.5"
                      />
                      <path d="M 146 50 Q 160 40 174 50" stroke={currentColor.stroke} strokeWidth="3" fill="none" />
                    </>
                  )}
                </svg>
              </div>
            </div>

            {/* Proportional Fine-Tuning Sliders */}
            <div
              className="tryon-sliders-grid"
              style={{
                width: "100%",
                maxWidth: "460px",
                marginTop: "24px"
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", marginBottom: "6px" }}>
                  <span style={{ color: "var(--text-secondary)" }}>Frame Width / Scale</span>
                  <span style={{ fontWeight: 700 }}>{frameScale}%</span>
                </div>
                <input
                  type="range"
                  min="80"
                  max="120"
                  value={frameScale}
                  onChange={(e) => setFrameScale(Number(e.target.value))}
                  style={{ width: "100%", accentColor: "var(--accent-cyan)" }}
                />
              </div>

              <div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", marginBottom: "6px" }}>
                  <span style={{ color: "var(--text-secondary)" }}>Bridge Height</span>
                  <span style={{ fontWeight: 700 }}>{frameY > 0 ? `+${frameY}` : frameY}px</span>
                </div>
                <input
                  type="range"
                  min="-25"
                  max="25"
                  value={frameY}
                  onChange={(e) => setFrameY(Number(e.target.value))}
                  style={{ width: "100%", accentColor: "var(--accent-cyan)" }}
                />
              </div>
            </div>

            {/* Inquire on WhatsApp Banner (Zero Prices) */}
            <div
              style={{
                width: "100%",
                maxWidth: "460px",
                marginTop: "24px",
                padding: "16px 20px",
                background: "rgba(6, 182, 212, 0.08)",
                border: "1px solid rgba(6, 182, 212, 0.25)",
                borderRadius: "var(--radius-md)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px",
                flexWrap: "wrap"
              }}
            >
              <div>
                <div style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>Selected Silhouette</div>
                <div style={{ fontSize: "1.05rem", fontWeight: 800, color: "var(--text-primary)" }}>
                  {currentFrameModel.name}
                </div>
              </div>
              <button
                onClick={handleWhatsAppConsult}
                className="btn-whatsapp"
                style={{ padding: "10px 18px", fontSize: "0.85rem" }}
              >
                <MessageCircle size={16} />
                <span>Inquire About This Fit</span>
              </button>
            </div>
          </div>

          {/* Right Control Panels */}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            {/* 1. Face Shape Recommendation Guide */}
            <div className="glass-card" style={{ padding: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
                <User size={18} color="var(--accent-cyan-light)" />
                <h3 style={{ fontSize: "1.05rem", fontWeight: 700 }}>1. Facial Geometry Guide</h3>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "14px" }}>
                {faceShapes.map((shape) => (
                  <button
                    key={shape.id}
                    onClick={() => setFaceShape(shape.id)}
                    style={{
                      padding: "8px 16px",
                      borderRadius: "var(--radius-full)",
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      background: faceShape === shape.id ? "var(--accent-cyan)" : "var(--bg-button-inactive)",
                      color: faceShape === shape.id ? "#000000" : "var(--text-secondary)",
                      border: faceShape === shape.id ? "1px solid var(--accent-cyan)" : "1px solid var(--border-inactive)",
                      transition: "all 0.2s ease",
                      whiteSpace: "nowrap",
                      flexShrink: 0
                    }}
                  >
                    {shape.label}
                  </button>
                ))}
              </div>
              <p style={{ fontSize: "0.85rem", color: "var(--accent-gold)", fontStyle: "italic" }}>
                💡 {faceShapes.find((s) => s.id === faceShape)?.tip}
              </p>
            </div>

            {/* 2. Frame Silhouette Selection (Zero Prices) */}
            <div className="glass-card" style={{ padding: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                <Glasses size={18} color="var(--accent-gold)" />
                <h3 style={{ fontSize: "1.05rem", fontWeight: 700 }}>2. Choose Eyewear Silhouette</h3>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "10px" }}>
                {frameModels.map((frame) => {
                  const isRecommended = frame.recommendedFor.includes(faceShape);
                  const isSelected = selectedFrame === frame.id;
                  return (
                    <div
                      key={frame.id}
                      onClick={() => setSelectedFrame(frame.id)}
                      className={`treatment-card ${isSelected ? "is-selected" : ""}`}
                      style={{
                        borderColor: isSelected ? "var(--accent-cyan)" : "var(--border-inactive)",
                        background: isSelected ? "rgba(6, 182, 212, 0.12)" : "var(--bg-button-inactive)"
                      }}
                    >
                      <div className="treatment-content">
                        <div style={{ fontWeight: 700, fontSize: "0.92rem", color: "var(--text-primary)" }}>{frame.name}</div>
                        <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "3px" }}>
                          <span>Material: {frame.material}</span>
                          {isRecommended && (
                            <span style={{ color: "var(--accent-emerald)", fontWeight: 700, whiteSpace: "nowrap" }}>
                              ✓ Recommended For Your Face
                            </span>
                          )}
                        </div>
                      </div>
                      <div
                        className={`treatment-indicator ${isSelected ? "selected" : "unselected"}`}
                        style={{
                          background: isSelected ? "var(--accent-cyan)" : "rgba(255, 255, 255, 0.05)",
                          color: isSelected ? "#060911" : "var(--text-muted)",
                          boxShadow: isSelected ? "0 2px 10px rgba(6, 182, 212, 0.35)" : "none"
                        }}
                      >
                        {isSelected && <CheckCircle2 size={13} strokeWidth={2.6} />}
                        <span>{isSelected ? "Selected" : "Select"}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 3. Lens Tint & Frame Color Swatches */}
            <div className="glass-card" style={{ padding: "24px" }}>
              <div style={{ marginBottom: "18px" }}>
                <div style={{ fontSize: "0.92rem", fontWeight: 700, marginBottom: "10px" }}>
                  Frame Material Color:
                </div>
                <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
                  {frameColors.map((color) => (
                    <button
                      key={color.id}
                      onClick={() => setFrameColor(color.id)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        padding: "6px 14px",
                        borderRadius: "var(--radius-full)",
                        background: frameColor === color.id ? "rgba(245, 158, 11, 0.2)" : "var(--bg-button-inactive)",
                        border: frameColor === color.id ? "1px solid var(--accent-gold)" : "1px solid var(--border-inactive)",
                        fontSize: "0.8rem",
                        fontWeight: 600,
                        color: "var(--text-primary)",
                        whiteSpace: "nowrap",
                        flexShrink: 0
                      }}
                    >
                      <span
                        style={{
                          width: "14px",
                          height: "14px",
                          borderRadius: "50%",
                          background: color.stroke
                        }}
                      />
                      <span>{color.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div style={{ fontSize: "0.92rem", fontWeight: 700, marginBottom: "10px" }}>
                  Lens Filter & Tint:
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  {lensTints.map((tint) => (
                    <button
                      key={tint.id}
                      onClick={() => setLensTint(tint.id)}
                      style={{
                        padding: "6px 14px",
                        borderRadius: "var(--radius-full)",
                        fontSize: "0.8rem",
                        fontWeight: 600,
                        background: lensTint === tint.id ? "rgba(6, 182, 212, 0.2)" : "var(--bg-button-inactive)",
                        color: lensTint === tint.id ? "var(--accent-cyan)" : "var(--text-secondary)",
                        border: lensTint === tint.id ? "1px solid var(--accent-cyan)" : "1px solid var(--border-inactive)",
                        whiteSpace: "nowrap",
                        flexShrink: 0
                      }}
                    >
                      {tint.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .tryon-stage-box {
          height: 380px;
        }
        .tryon-face-svg {
          width: 280px;
          height: 340px;
        }
        .tryon-sliders-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        @media (max-width: 768px) {
          .tryon-stage-box {
            height: 320px;
          }
          .tryon-face-svg {
            width: 250px;
            height: 300px;
          }
        }

        @media (max-width: 480px) {
          .tryon-stage-box {
            height: 270px;
          }
          .tryon-face-svg {
            width: 220px;
            height: 260px;
          }
          .tryon-sliders-grid {
            grid-template-columns: 1fr;
            gap: 12px;
          }
        }

        @media (min-width: 992px) {
          .tryon-layout {
            grid-template-columns: 1.15fr 0.85fr !important;
          }
        }
      `}</style>
    </section>
  );
}
