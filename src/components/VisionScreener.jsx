import { useState } from "react";
import {
  Eye,
  CheckCircle,
  AlertTriangle,
  RotateCcw,
  Sparkles,
  Calendar,
  ChevronRight,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight
} from "lucide-react";

export default function VisionScreener({ onOpenAppointment }) {
  const [activeTab, setActiveTab] = useState("acuity"); // acuity, astigmatism, duochrome, color

  // Acuity test state
  const acuityLevels = [
    { level: 1, size: 68, direction: "right", score: "20/70" },
    { level: 2, size: 48, direction: "up", score: "20/50" },
    { level: 3, size: 36, direction: "left", score: "20/30" },
    { level: 4, size: 26, direction: "down", score: "20/20 (Normal HD)" },
    { level: 5, size: 18, direction: "right", score: "20/15 (Eagle Vision)" }
  ];
  const [acuityIndex, setAcuityIndex] = useState(0);
  const [acuityCompleted, setAcuityCompleted] = useState(false);
  const [acuityScore, setAcuityScore] = useState("20/20");

  // Astigmatism state
  const [astigmatismResult, setAstigmatismResult] = useState(null);

  // Duochrome state
  const [duochromeResult, setDuochromeResult] = useState(null);

  // Color test state
  const [colorAnswer, setColorAnswer] = useState("");
  const [colorResult, setColorResult] = useState(null);

  const handleAcuityChoice = (selectedDir) => {
    const current = acuityLevels[acuityIndex];
    if (selectedDir === current.direction) {
      if (acuityIndex < acuityLevels.length - 1) {
        setAcuityIndex(acuityIndex + 1);
      } else {
        setAcuityScore(current.score);
        setAcuityCompleted(true);
      }
    } else {
      setAcuityScore(acuityLevels[Math.max(0, acuityIndex - 1)].score);
      setAcuityCompleted(true);
    }
  };

  const handleResetAcuity = () => {
    setAcuityIndex(0);
    setAcuityCompleted(false);
  };

  return (
    <section id="vision-screener" className="section-wrapper" style={{ background: "var(--bg-section-alt)" }}>
      <div className="container">
        {/* Heading */}
        <div className="section-heading-group">
          <div className="section-badge">
            <Eye size={14} />
            <span>Complimentary Self-Check</span>
          </div>
          <h2 className="section-title">
            Interactive Online <span className="text-gradient-laser">Vision Screener</span>
          </h2>
          <p className="section-subtitle">
            Perform a quick 2-minute visual checkup from your device. While not a substitute for our in-clinic
            Japanese computerized exam, it helps detect common refractive shifts.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="screener-tabs-container">
          {[
            { id: "acuity", label: "1. Visual Acuity (E-Chart)" },
            { id: "astigmatism", label: "2. Astigmatism Dial" },
            { id: "duochrome", label: "3. Duochrome Balance" },
            { id: "color", label: "4. Color Vision Plate" }
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="screener-tab-btn"
                style={{
                  background: isActive ? "var(--accent-cyan)" : "var(--bg-button-inactive)",
                  color: isActive ? "#000000" : "var(--text-secondary)",
                  border: isActive ? "1px solid var(--accent-cyan)" : "1px solid var(--border-inactive)",
                  boxShadow: isActive ? "0 4px 14px rgba(6, 182, 212, 0.3)" : "0 2px 5px rgba(0,0,0,0.03)"
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Screening Card Container */}
        <div
          className="glass-card screener-card"
          style={{
            maxWidth: "780px",
            margin: "0 auto",
            minHeight: "420px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between"
          }}
        >
          {/* TAB 1: SNELLEN E-CHART */}
          {activeTab === "acuity" && (
            <div>
              <div style={{ textAlign: "center", marginBottom: "24px" }}>
                <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "6px" }}>
                  Tumbling 'E' Visual Acuity Test
                </h3>
                <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                  Hold your phone or sit approximately 1 arm-length (about 60cm) from the screen. Cover one eye and choose which direction the 'E' prongs are pointing.
                </p>
              </div>

              {!acuityCompleted ? (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "28px" }}>
                  {/* The E Symbol */}
                  <div
                    style={{
                      width: "160px",
                      height: "160px",
                      borderRadius: "16px",
                      background: "#ffffff",
                      border: "1px solid var(--border-glass)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)"
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "monospace",
                        fontWeight: 900,
                        fontSize: `${acuityLevels[acuityIndex].size}px`,
                        color: "#000000",
                        transform:
                          acuityLevels[acuityIndex].direction === "up"
                            ? "rotate(-90deg)"
                            : acuityLevels[acuityIndex].direction === "down"
                              ? "rotate(90deg)"
                              : acuityLevels[acuityIndex].direction === "left"
                                ? "rotate(180deg)"
                                : "rotate(0deg)",
                        display: "inline-block",
                        lineHeight: 1,
                        userSelect: "none"
                      }}
                    >
                      E
                    </span>
                  </div>

                  <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 600 }}>
                    Step {acuityIndex + 1} of {acuityLevels.length}
                  </div>

                  {/* 4 Direction Buttons */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px", maxWidth: "340px", width: "100%" }}>
                    <button
                      onClick={() => handleAcuityChoice("left")}
                      className="btn-secondary"
                      style={{ padding: "14px", display: "flex", justifyContent: "center" }}
                      title="Pointing Left"
                    >
                      <ArrowLeft size={22} />
                    </button>
                    <button
                      onClick={() => handleAcuityChoice("up")}
                      className="btn-secondary"
                      style={{ padding: "14px", display: "flex", justifyContent: "center" }}
                      title="Pointing Up"
                    >
                      <ArrowUp size={22} />
                    </button>
                    <button
                      onClick={() => handleAcuityChoice("down")}
                      className="btn-secondary"
                      style={{ padding: "14px", display: "flex", justifyContent: "center" }}
                      title="Pointing Down"
                    >
                      <ArrowDown size={22} />
                    </button>
                    <button
                      onClick={() => handleAcuityChoice("right")}
                      className="btn-secondary"
                      style={{ padding: "14px", display: "flex", justifyContent: "center" }}
                      title="Pointing Right"
                    >
                      <ArrowRight size={22} />
                    </button>
                  </div>
                </div>
              ) : (
                <div style={{ textAlign: "center", padding: "20px 0" }}>
                  <div
                    style={{
                      width: "60px",
                      height: "60px",
                      borderRadius: "50%",
                      background: "rgba(16, 185, 129, 0.15)",
                      color: "var(--accent-emerald)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 16px auto"
                    }}
                  >
                    <CheckCircle size={32} />
                  </div>
                  <h4 style={{ fontSize: "1.4rem", fontWeight: 800, marginBottom: "8px" }}>
                    Estimated Visual Acuity: <span className="text-gradient-cyan">{acuityScore}</span>
                  </h4>
                  <p style={{ fontSize: "0.92rem", color: "var(--text-secondary)", maxWidth: "480px", margin: "0 auto 24px auto" }}>
                    Your visual sharpness is tested at {acuityScore}. For a certified prescription and computerized
                    refraction testing, book a complimentary exam at our Bismillah Optics clinic.
                  </p>
                  <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
                    <button onClick={handleResetAcuity} className="btn-secondary">
                      <RotateCcw size={16} />
                      <span>Retest</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: ASTIGMATISM RADIAL FAN */}
          {activeTab === "astigmatism" && (
            <div>
              <div style={{ textAlign: "center", marginBottom: "24px" }}>
                <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "6px" }}>
                  Astigmatism Sunburst Dial Test
                </h3>
                <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                  Look at the center circle below with one eye at a time. Do all radiating spokes appear
                  equally sharp, dark, and clear? Or do some lines appear bolder/darker than others?
                </p>
              </div>

              {/* Radial spokes SVG */}
              <div style={{ display: "flex", justifyContent: "center", marginBottom: "28px" }}>
                <svg viewBox="0 0 240 240" style={{ width: "220px", height: "220px" }}>
                  <circle cx="120" cy="120" r="115" fill="var(--bg-surface-elevated)" stroke="var(--border-glass)" strokeWidth="2" />
                  {/* 12 spokes */}
                  {[...Array(12)].map((_, i) => {
                    const angle = (i * 30 * Math.PI) / 180;
                    const x1 = 120 + 20 * Math.cos(angle);
                    const y1 = 120 + 20 * Math.sin(angle);
                    const x2 = 120 + 105 * Math.cos(angle);
                    const y2 = 120 + 105 * Math.sin(angle);
                    return (
                      <line
                        key={i}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke="var(--text-primary)"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />
                    );
                  })}
                  <circle cx="120" cy="120" r="14" fill="var(--accent-cyan)" />
                  <circle cx="120" cy="120" r="5" fill="#ffffff" />
                </svg>
              </div>

              {/* Response buttons */}
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "480px", margin: "0 auto" }}>
                <button
                  onClick={() => setAstigmatismResult("normal")}
                  style={{
                    padding: "14px 18px",
                    borderRadius: "var(--radius-sm)",
                    background: astigmatismResult === "normal" ? "rgba(16, 185, 129, 0.18)" : "var(--bg-button-inactive)",
                    border: astigmatismResult === "normal" ? "1px solid var(--accent-emerald)" : "1px solid var(--border-inactive)",
                    color: "var(--text-primary)",
                    fontWeight: 600,
                    textAlign: "left",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.03)"
                  }}
                >
                  ✔ All lines appear uniformly sharp and equally clear.
                </button>

                <button
                  onClick={() => setAstigmatismResult("astigmatic")}
                  style={{
                    padding: "14px 18px",
                    borderRadius: "var(--radius-sm)",
                    background: astigmatismResult === "astigmatic" ? "rgba(245, 158, 11, 0.18)" : "var(--bg-button-inactive)",
                    border: astigmatismResult === "astigmatic" ? "1px solid var(--accent-gold)" : "1px solid var(--border-inactive)",
                    color: "var(--text-primary)",
                    fontWeight: 600,
                    textAlign: "left",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.03)"
                  }}
                >
                  ⚠ Some lines look noticeably bolder, darker or more blurred.
                </button>
              </div>

              {astigmatismResult && (
                <div style={{ textAlign: "center", marginTop: "24px" }}>
                  {astigmatismResult === "normal" ? (
                    <p style={{ color: "var(--accent-emerald)", fontWeight: 700 }}>
                      Great! No significant astigmatism detected in this quick screening.
                    </p>
                  ) : (
                    <p style={{ color: "var(--accent-gold)", fontWeight: 700 }}>
                      Notice: You may have slight corneal astigmatism. We recommend cylindrical toric lenses.
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: DUOCHROME RED-GREEN BALANCE */}
          {activeTab === "duochrome" && (
            <div>
              <div style={{ textAlign: "center", marginBottom: "20px" }}>
                <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "6px" }}>
                  Duochrome Red-Green Refraction Balance
                </h3>
                <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                  Different wavelengths of light focus at slightly different distances inside the eye. Look at the letters
                  below: which side appears clearer or sharper?
                </p>
              </div>

              {/* Red-Green Split Box */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  borderRadius: "var(--radius-md)",
                  overflow: "hidden",
                  height: "180px",
                  marginBottom: "24px",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.12)"
                }}
              >
                {/* Red Side */}
                <div
                  style={{
                    background: "#dc2626",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#000000",
                    fontWeight: 900,
                    fontSize: "2.5rem",
                    letterSpacing: "0.2em"
                  }}
                >
                  <span>O C D</span>
                  <span style={{ fontSize: "1.5rem" }}>Z P T</span>
                </div>

                {/* Green Side */}
                <div
                  style={{
                    background: "#16a34a",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#000000",
                    fontWeight: 900,
                    fontSize: "2.5rem",
                    letterSpacing: "0.2em"
                  }}
                >
                  <span>O C D</span>
                  <span style={{ fontSize: "1.5rem" }}>Z P T</span>
                </div>
              </div>

              {/* Duochrome Selection */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "10px" }}>
                <button
                  onClick={() => setDuochromeResult("red")}
                  style={{
                    padding: "12px",
                    borderRadius: "var(--radius-sm)",
                    background: duochromeResult === "red" ? "rgba(220, 38, 38, 0.2)" : "var(--bg-button-inactive)",
                    border: duochromeResult === "red" ? "1px solid #ef4444" : "1px solid var(--border-inactive)",
                    color: "var(--text-primary)",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    boxShadow: "0 2px 6px rgba(0,0,0,0.03)"
                  }}
                >
                  🔴 Letters on RED are sharper (Slight Myopia)
                </button>
                <button
                  onClick={() => setDuochromeResult("equal")}
                  style={{
                    padding: "12px",
                    borderRadius: "var(--radius-sm)",
                    background: duochromeResult === "equal" ? "rgba(6, 182, 212, 0.2)" : "var(--bg-button-inactive)",
                    border: duochromeResult === "equal" ? "1px solid var(--accent-cyan)" : "1px solid var(--border-inactive)",
                    color: "var(--text-primary)",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    boxShadow: "0 2px 6px rgba(0,0,0,0.03)"
                  }}
                >
                  ⚖ Both sides appear equally clear (Balanced)
                </button>
                <button
                  onClick={() => setDuochromeResult("green")}
                  style={{
                    padding: "12px",
                    borderRadius: "var(--radius-sm)",
                    background: duochromeResult === "green" ? "rgba(22, 163, 74, 0.2)" : "var(--bg-button-inactive)",
                    border: duochromeResult === "green" ? "1px solid #16a34a" : "1px solid var(--border-inactive)",
                    color: "var(--text-primary)",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    boxShadow: "0 2px 6px rgba(0,0,0,0.03)"
                  }}
                >
                  🟢 Letters on GREEN are sharper (Hyperopia)
                </button>
              </div>
            </div>
          )}

          {/* TAB 4: COLOR VISION PLATE */}
          {activeTab === "color" && (
            <div>
              <div style={{ textAlign: "center", marginBottom: "20px" }}>
                <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "6px" }}>
                  Ishihara Pseudoisochromatic Color Plate
                </h3>
                <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                  What two-digit number do you see embedded within the optical colored dots below?
                </p>
              </div>

              {/* Dot plate simulation */}
              <div style={{ display: "flex", justifyContent: "center", marginBottom: "24px" }}>
                <div
                  style={{
                    width: "200px",
                    height: "200px",
                    borderRadius: "50%",
                    background: "radial-gradient(circle, #fde047 20%, #4ade80 60%, #16a34a 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    boxShadow: "0 8px 30px rgba(74, 222, 128, 0.25)"
                  }}
                >
                  <span
                    style={{
                      fontFamily: "monospace",
                      fontSize: "4.5rem",
                      fontWeight: 900,
                      color: "#ea580c",
                      letterSpacing: "4px",
                      opacity: 0.9
                    }}
                  >
                    74
                  </span>
                </div>
              </div>

              {/* Number guess options */}
              <div style={{ display: "flex", gap: "10px", justifyContent: "center", marginBottom: "20px", flexWrap: "wrap" }}>
                {["74", "21", "12", "I don't see any number"].map((opt) => (
                  <button
                    key={opt}
                    onClick={() => {
                      setColorAnswer(opt);
                      setColorResult(opt === "74" ? "correct" : "flagged");
                    }}
                    style={{
                      padding: "10px 18px",
                      borderRadius: "var(--radius-sm)",
                      background: colorAnswer === opt ? "var(--accent-cyan)" : "var(--bg-button-inactive)",
                      color: colorAnswer === opt ? "#000" : "var(--text-primary)",
                      fontWeight: 700,
                      fontSize: "0.9rem",
                      border: "1px solid var(--border-inactive)",
                      boxShadow: "0 2px 6px rgba(0,0,0,0.03)"
                    }}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              {colorResult && (
                <div style={{ textAlign: "center", color: colorResult === "correct" ? "var(--accent-emerald)" : "var(--accent-gold)", fontWeight: 700 }}>
                  {colorResult === "correct"
                    ? "✔ Perfect! You correctly identified number 74. Normal red-green trichromatic color perception."
                    : "Notice: That plate reveals '74'. We recommend a full 38-plate Ishihara test in our store."}
                </div>
              )}
            </div>
          )}

          {/* Footer Call to Action */}
          <div
            style={{
              marginTop: "32px",
              paddingTop: "20px",
              borderTop: "1px solid var(--border-glass)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "14px"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.85rem", color: "var(--text-secondary)" }}>
              <Sparkles size={16} color="var(--accent-gold)" />
              <span>Complimentary in-store computerized test available 7 days a week</span>
            </div>


          </div>
        </div>
      </div>

      <style>{`
        .screener-tabs-container {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-bottom: 32px;
          flex-wrap: wrap;
        }

        .screener-tab-btn {
          padding: 9px 18px;
          border-radius: var(--radius-full);
          font-size: 0.85rem;
          font-weight: 700;
          transition: all 0.2s ease;
          white-space: nowrap;
          flex-shrink: 0;
        }

        .screener-card {
          padding: 36px;
        }

        @media (max-width: 768px) {
          .screener-card {
            padding: 24px 18px !important;
          }
        }

        @media (max-width: 640px) {
          .screener-tabs-container {
            display: flex;
            flex-wrap: nowrap;
            overflow-x: auto;
            justify-content: flex-start;
            padding: 4px 4px 10px 4px;
            margin-bottom: 20px;
            gap: 8px;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
          }
          .screener-tabs-container::-webkit-scrollbar {
            display: none;
          }
          .screener-tab-btn {
            padding: 8px 14px;
            font-size: 0.8rem;
            white-space: nowrap;
          }
          .screener-card {
            padding: 18px 14px !important;
          }
        }
      `}</style>
    </section>
  );
}
