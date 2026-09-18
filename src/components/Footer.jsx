import {
  Glasses,
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Award,
  Sparkles,
  ArrowUp
} from "lucide-react";

export default function Footer({ storeInfo }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      style={{
        background: "var(--bg-footer)",
        borderTop: "1px solid var(--border-glass)",
        paddingTop: "70px",
        paddingBottom: "36px",
        position: "relative",
        zIndex: 2
      }}
    >
      <div className="container">
        {/* Top Trust Banner */}
        <div
          className="footer-trust-banner"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
            gap: "20px",
            paddingBottom: "40px",
            borderBottom: "1px solid var(--border-glass)",
            marginBottom: "40px"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                background: "rgba(245, 158, 11, 0.12)",
                color: "var(--accent-gold)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <Award size={22} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: "0.95rem" }}>100% Genuine Eyewear</div>
              <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>Handcrafted acetates & titanium</div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                background: "rgba(6, 182, 212, 0.12)",
                color: "var(--accent-cyan-light)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <ShieldCheck size={22} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: "0.95rem" }}>Certified Optical Quality</div>
              <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>Free nose pad & screw adjustments</div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                background: "rgba(16, 185, 129, 0.12)",
                color: "var(--accent-emerald)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <Sparkles size={22} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: "0.95rem" }}>Free Computerized Test</div>
              <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>Japanese auto-refraction machines</div>
            </div>
          </div>
        </div>

        {/* Footer Columns */}
        <div
          className="footer-columns-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
            gap: "32px",
            marginBottom: "44px"
          }}
        >
          {/* Brand Col */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "10px",
                  background: "rgba(245, 158, 11, 0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--accent-gold)"
                }}
              >
                <Glasses size={20} />
              </div>
              <span style={{ fontSize: "1.25rem", fontWeight: 800, letterSpacing: "-0.01em" }}>
                BISMILLAH <span className="text-gradient-gold">OPTICS</span>
              </span>
            </div>
            <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)", lineHeight: "1.7", marginBottom: "20px" }}>
              {storeInfo.description ||
                "Your premier optical studio dedicated to precision eye examinations, high-definition prescription lenses, and luxury handcrafted eyewear."}
            </p>
            <div style={{ fontSize: "0.82rem", color: "var(--accent-emerald)", fontWeight: 700 }}>
              ● Certified Opticians & Vision Specialists
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div>
            <h4 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "18px", color: "var(--text-primary)" }}>
              Optical Services
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.88rem", color: "var(--text-secondary)" }}>
              <a href="#try-on" className="hover-cyan">Virtual Frame Try-On</a>
              <a href="#lens-lab" className="hover-cyan">Interactive Lens Lab</a>
              <a href="#vision-screener" className="hover-cyan">Complimentary Vision Test</a>
              <a href="#contact" className="hover-cyan">Store Operating Schedule</a>
              <a href="#contact" className="hover-cyan">Get Directions on Maps</a>
            </div>
          </div>

          {/* Contact Details Specifically Highlighted */}
          <div>
            <h4 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "18px", color: "var(--text-primary)" }}>
              Store Contact Details
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", fontSize: "0.88rem" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                <MapPin size={17} color="var(--accent-gold)" style={{ flexShrink: 0, marginTop: "3px" }} />
                <span style={{ color: "var(--text-secondary)", lineHeight: "1.5" }}>
                  {storeInfo.address}
                </span>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Phone size={17} color="var(--accent-emerald)" style={{ flexShrink: 0 }} />
                <a href={`tel:${storeInfo.phoneRaw || storeInfo.phone}`} style={{ color: "var(--text-primary)", fontWeight: 700 }}>
                  {storeInfo.phone}
                </a>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Mail size={17} color="var(--accent-cyan-light)" style={{ flexShrink: 0 }} />
                <a href={`mailto:${storeInfo.gmail}`} style={{ color: "var(--text-secondary)", wordBreak: "break-all" }}>
                  {storeInfo.gmail}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            paddingTop: "24px",
            borderTop: "1px solid var(--border-glass)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "16px",
            fontSize: "0.82rem",
            color: "var(--text-muted)"
          }}
        >
          <div>
            © {new Date().getFullYear()} <strong>Bismillah Optics</strong>. All rights reserved. Precision Vision Studio.
          </div>

          <button
            onClick={scrollToTop}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              color: "var(--text-secondary)",
              background: "rgba(255,255,255,0.05)",
              padding: "6px 12px",
              borderRadius: "var(--radius-full)",
              border: "1px solid var(--border-glass)"
            }}
          >
            <span>Back to top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>

      <style>{`
        .hover-cyan:hover {
          color: var(--accent-cyan-light) !important;
          transform: translateX(3px);
          transition: all 0.2s ease;
        }
      `}</style>
    </footer>
  );
}
