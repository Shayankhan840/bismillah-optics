import { useState, useEffect } from "react";
import {
  Glasses,
  Sun,
  Moon,
  Phone,
  Clock,
  Menu,
  X,
  Calendar,
  Sparkles,
  MapPin,
  ChevronRight
} from "lucide-react";

export default function Navbar({
  onOpenAppointment,
  theme,
  onToggleTheme,
  storeInfo
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isOpenNow, setIsOpenNow] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const currentHour = new Date().getHours();
    const openH = storeInfo?.hours?.openHour || 10;
    const closeH = storeInfo?.hours?.closeHour || 22;
    setIsOpenNow(currentHour >= openH && currentHour < closeH);
  }, [storeInfo]);

  const navLinks = [
    { label: "Virtual Try-On", href: "#try-on" },
    { label: "Lens Lab", href: "#lens-lab" },
    { label: "Vision Test", href: "#vision-screener" },
    { label: "Contact & Location", href: "#contact" }
  ];

  const scrollToSection = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const elem = document.querySelector(href);
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: "var(--nav-height)",
          zIndex: 100,
          transition: "all 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
          background: "var(--bg-glass)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: "1px solid var(--border-glass)",
          boxShadow: scrolled ? "var(--shadow-card)" : "none"
        }}
      >
        <div
          className="container"
          style={{
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px"
          }}
        >
          {/* Logo & Brand Identity */}
          <a
            href="#"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              textDecoration: "none",
              flexShrink: 0,
              minWidth: 0
            }}
          >
            <div
              className="brand-logo-icon"
              style={{
                borderRadius: "12px",
                background: "linear-gradient(135deg, rgba(6, 182, 212, 0.2), rgba(245, 158, 11, 0.2))",
                border: "1px solid rgba(56, 189, 248, 0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--accent-gold)",
                boxShadow: "0 0 15px rgba(245, 158, 11, 0.2)",
                flexShrink: 0
              }}
            >
              <Glasses className="brand-logo-svg" strokeWidth={2.2} />
            </div>
            <div>
              <div
                className="brand-title"
                style={{
                  fontFamily: "var(--font-heading)",
                  fontWeight: 800,
                  letterSpacing: "-0.01em",
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  lineHeight: 1.1
                }}
              >
                <span>BISMILLAH</span>
                <span className="text-gradient-gold">OPTICS</span>
              </div>
              <div
                className="brand-subtitle"
                style={{
                  color: "var(--text-secondary)",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  fontWeight: 600,
                  marginTop: "2px"
                }}
              >
                Vision Care & Optical Studio
              </div>
            </div>
          </a>

          {/* Desktop Navigation Links (Clean, No-Wrap, Centered) */}
          <nav
            style={{
              display: "none",
              alignItems: "center",
              gap: "clamp(16px, 2vw, 28px)",
              flexShrink: 0
            }}
            className="desktop-nav"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                style={{
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  color: "var(--text-primary)",
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                  padding: "8px 12px",
                  borderRadius: "var(--radius-sm)",
                  transition: "all 0.2s ease"
                }}
                className="nav-link-pill"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action Section */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              flexShrink: 0
            }}
          >
            {/* Live Store Status Badge */}
            <div
              style={{
                display: "none",
                alignItems: "center",
                gap: "8px",
                padding: "6px 14px",
                borderRadius: "var(--radius-full)",
                background: isOpenNow ? "rgba(16, 185, 129, 0.12)" : "rgba(239, 68, 68, 0.12)",
                border: `1px solid ${isOpenNow ? "rgba(16, 185, 129, 0.3)" : "rgba(239, 68, 68, 0.3)"}`,
                fontSize: "0.78rem",
                fontWeight: 600,
                whiteSpace: "nowrap",
                flexShrink: 0
              }}
              className="store-status-badge"
            >
              <span
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: isOpenNow ? "#10b981" : "#ef4444",
                  flexShrink: 0
                }}
                className={isOpenNow ? "pulse-online" : ""}
              />
              <span style={{ color: isOpenNow ? "#10b981" : "#ef4444", whiteSpace: "nowrap" }}>
                {isOpenNow ? "Store Open" : "Store Closed"}
              </span>
            </div>

            {/* Quick Call Button (Visible on wide screens) */}
            <a
              href={`tel:${storeInfo?.phoneRaw || storeInfo?.phone?.replace(/[^0-9+]/g, "")}`}
              className="btn-secondary desktop-call-btn"
              style={{
                padding: "8px 16px",
                fontSize: "0.82rem",
                display: "none",
                gap: "8px",
                whiteSpace: "nowrap",
                flexShrink: 0
              }}
              title="Direct Hotline"
            >
              <Phone size={14} color="var(--accent-emerald)" />
              <span style={{ whiteSpace: "nowrap" }}>{storeInfo?.phone}</span>
            </a>



            {/* Dark / Light Theme Toggle */}
            <button
              onClick={onToggleTheme}
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid var(--border-glass)",
                color: "var(--text-primary)",
                transition: "all 0.2s ease",
                flexShrink: 0
              }}
              aria-label="Toggle dark/light mode"
              title="Toggle theme"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid var(--border-glass)",
                color: "var(--text-primary)",
                flexShrink: 0
              }}
              className="mobile-menu-toggle"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-down Menu */}
      {mobileMenuOpen && (
        <div
          style={{
            position: "fixed",
            top: "var(--nav-height)",
            left: 0,
            right: 0,
            background: "var(--bg-surface)",
            borderBottom: "1px solid var(--border-glass)",
            padding: "24px",
            zIndex: 99,
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            boxShadow: "var(--shadow-dropdown)"
          }}
          className="animate-slide-up"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              style={{
                fontSize: "1.05rem",
                fontWeight: 600,
                color: "var(--text-primary)",
                padding: "10px 14px",
                borderRadius: "var(--radius-sm)",
                background: "rgba(255,255,255,0.03)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between"
              }}
            >
              <span>{link.label}</span>
              <ChevronRight size={16} color="var(--accent-cyan)" />
            </a>
          ))}

          <a
            href={`tel:${storeInfo?.phoneRaw || storeInfo?.phone?.replace(/[^0-9+]/g, "")}`}
            className="btn-secondary"
            style={{
              marginTop: "8px",
              justifyContent: "center",
              padding: "12px",
              whiteSpace: "nowrap"
            }}
          >
            <Phone size={16} color="var(--accent-emerald)" />
            <span>Call {storeInfo?.phone}</span>
          </a>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenAppointment();
            }}
            className="btn-primary"
            style={{
              marginTop: "4px",
              padding: "13px",
              whiteSpace: "nowrap"
            }}
          >
            <Calendar size={18} />
            <span>Book Free Eye Exam</span>
          </button>
        </div>
      )}

      <style>{`
        .nav-link-pill:hover {
          color: var(--accent-cyan-light) !important;
          background: rgba(6, 182, 212, 0.08);
        }

        .brand-logo-icon {
          width: 44px;
          height: 44px;
        }
        .brand-logo-svg {
          width: 24px;
          height: 24px;
        }
        .brand-title {
          font-size: 1.25rem;
        }
        .brand-subtitle {
          font-size: 0.68rem;
        }

        /* Clean responsive breakpoints preventing squishing */
        @media (max-width: 768px) {
          .brand-logo-icon {
            width: 38px;
            height: 38px;
          }
          .brand-logo-svg {
            width: 20px;
            height: 20px;
          }
          .brand-title {
            font-size: 1.1rem;
          }
          .brand-subtitle {
            font-size: 0.62rem;
            letter-spacing: 0.08em;
          }
        }

        @media (max-width: 420px) {
          .brand-title {
            font-size: 0.98rem;
          }
          .brand-subtitle {
            font-size: 0.56rem;
            letter-spacing: 0.04em;
          }
        }

        @media (max-width: 340px) {
          .brand-subtitle {
            display: none;
          }
        }

        @media (min-width: 1024px) {
          .desktop-nav {
            display: flex !important;
          }
          .mobile-menu-toggle {
            display: none !important;
          }
          #book-exam-nav-btn {
            display: inline-flex !important;
          }
          .store-status-badge {
            display: inline-flex !important;
          }
        }

        @media (min-width: 1240px) {
          .desktop-call-btn {
            display: inline-flex !important;
          }
        }
      `}</style>
    </>
  );
}
