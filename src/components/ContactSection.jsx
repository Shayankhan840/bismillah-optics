import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Navigation,
  Copy,
  Check,
  MessageCircle,
  Settings,
  Send,
  Sparkles,
  ExternalLink
} from "lucide-react";

export default function ContactSection({ storeInfo, onOpenEditStoreInfo }) {
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Quick inquiry form
  const [inquiryName, setInquiryName] = useState("");
  const [inquiryEmail, setInquiryEmail] = useState("");
  const [inquiryMsg, setInquiryMsg] = useState("");
  const [inquirySent, setInquirySent] = useState(false);

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    if (type === "address") {
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2000);
    } else if (type === "phone") {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } else if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const handleSendEmail = (e) => {
    e.preventDefault();
    const mailto = `mailto:${storeInfo.gmail}?subject=Inquiry from ${encodeURIComponent(inquiryName)}&body=${encodeURIComponent(
      `Name: ${inquiryName}\nEmail: ${inquiryEmail}\n\nMessage:\n${inquiryMsg}`
    )}`;
    window.location.href = mailto;
    setInquirySent(true);
    setTimeout(() => setInquirySent(false), 4000);
  };

  return (
    <section id="contact" className="section-wrapper" style={{ background: "var(--bg-section-alt)" }}>
      <div className="container">
        {/* Section Heading */}
        <div className="section-heading-group">
          <div className="section-badge">
            <MapPin size={14} />
            <span>Store Hub & Vision Center</span>
          </div>
          <h2 className="section-title">
            Visit <span className="text-gradient-gold">Bismillah Optics</span> Today
          </h2>
          <p className="section-subtitle">
            Walk into our flagship optical studio or connect directly via phone, WhatsApp, or Gmail.
            Our certified opticians are ready to craft your perfect vision.
          </p>
        </div>

        {/* 3 Core Contact Cards: Address, Phone, Gmail */}
        <div
          className="contact-cards-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: "20px",
            marginBottom: "44px"
          }}
        >
          {/* 1. ADDRESS CARD */}
          <div
            className="glass-card"
            style={{
              padding: "32px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              position: "relative",
              overflow: "hidden"
            }}
          >
            <div>
              <div
                style={{
                  width: "50px",
                  height: "50px",
                  borderRadius: "14px",
                  background: "rgba(245, 158, 11, 0.15)",
                  color: "var(--accent-gold)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "20px"
                }}
              >
                <MapPin size={26} />
              </div>

              <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--accent-gold-light)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                Physical Store Address
              </div>
              <h3 style={{ fontSize: "1.35rem", fontWeight: 800, marginTop: "4px", marginBottom: "12px" }}>
                Store Location
              </h3>

              <p style={{ fontSize: "1.05rem", fontWeight: 600, color: "var(--text-primary)", lineHeight: "1.5", marginBottom: "8px" }}>
                {storeInfo.address}
              </p>
              <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: "20px" }}>
                📍 {storeInfo.directionsHint || "Centrally located with dedicated customer parking"}
              </p>
            </div>

            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <button
                onClick={() => handleCopy(storeInfo.address, "address")}
                className="btn-secondary"
                style={{ flex: 1, padding: "10px", fontSize: "0.82rem" }}
              >
                {copiedAddress ? <Check size={14} color="var(--accent-emerald)" /> : <Copy size={14} />}
                <span>{copiedAddress ? "Address Copied!" : "Copy Address"}</span>
              </button>

              <a
                href={storeInfo.mapUrl || `https://maps.google.com/?q=${encodeURIComponent(storeInfo.address)}`}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
                style={{
                  borderColor: "rgba(245, 158, 11, 0.4)",
                  color: "var(--accent-gold-light)",
                  padding: "10px 14px",
                  fontSize: "0.82rem"
                }}
              >
                <ExternalLink size={14} />
                <span>Maps</span>
              </a>
            </div>
          </div>

          {/* 2. PHONE NUMBER CARD */}
          <div
            className="glass-card"
            style={{
              padding: "32px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              position: "relative",
              overflow: "hidden"
            }}
          >
            <div>
              <div
                style={{
                  width: "50px",
                  height: "50px",
                  borderRadius: "14px",
                  background: "rgba(16, 185, 129, 0.15)",
                  color: "var(--accent-emerald)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "20px"
                }}
              >
                <Phone size={26} />
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--accent-emerald)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                  Phone & WhatsApp
                </span>
                <span
                  style={{
                    width: "7px",
                    height: "7px",
                    borderRadius: "50%",
                    background: "#10b981"
                  }}
                  className="pulse-online"
                />
              </div>

              <h3 style={{ fontSize: "1.35rem", fontWeight: 800, marginTop: "4px", marginBottom: "12px" }}>
                Direct Hotline
              </h3>

              <div style={{ fontSize: "1.4rem", fontWeight: 800, color: "var(--text-primary)", marginBottom: "8px" }}>
                {storeInfo.phone}
              </div>
              <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: "20px" }}>
                Instant phone consultation for prescription questions & frame orders.
              </p>
            </div>

            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <a
                href={`tel:${storeInfo.phoneRaw || storeInfo.phone.replace(/[^0-9+]/g, "")}`}
                className="btn-secondary"
                style={{ flex: 1, padding: "10px", fontSize: "0.82rem" }}
              >
                <Phone size={14} />
                <span>Call Now</span>
              </a>

              <a
                href={`https://wa.me/${storeInfo.whatsapp.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noreferrer"
                className="btn-whatsapp"
                style={{ padding: "10px 16px", fontSize: "0.82rem" }}
              >
                <MessageCircle size={14} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* 3. GMAIL CARD */}
          <div
            className="glass-card"
            style={{
              padding: "32px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              position: "relative",
              overflow: "hidden"
            }}
          >
            <div>
              <div
                style={{
                  width: "50px",
                  height: "50px",
                  borderRadius: "14px",
                  background: "rgba(6, 182, 212, 0.15)",
                  color: "var(--accent-cyan-light)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "20px"
                }}
              >
                <Mail size={26} />
              </div>

              <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--accent-cyan-light)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                Official Gmail Address
              </div>
              <h3 style={{ fontSize: "1.35rem", fontWeight: 800, marginTop: "4px", marginBottom: "12px" }}>
                Email Inquiries
              </h3>

              <div style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "8px", wordBreak: "break-all" }}>
                {storeInfo.gmail}
              </div>
              <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: "20px" }}>
                Send us doctor prescription slips, corporate inquiries, or customer support questions.
              </p>
            </div>

            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <button
                onClick={() => handleCopy(storeInfo.gmail, "email")}
                className="btn-secondary"
                style={{ flex: 1, padding: "10px", fontSize: "0.82rem" }}
              >
                {copiedEmail ? <Check size={14} color="var(--accent-emerald)" /> : <Copy size={14} />}
                <span>{copiedEmail ? "Email Copied!" : "Copy Gmail"}</span>
              </button>

              <a
                href={`mailto:${storeInfo.gmail}`}
                className="btn-secondary"
                style={{
                  borderColor: "rgba(6, 182, 212, 0.4)",
                  color: "var(--accent-cyan-light)",
                  padding: "10px 14px",
                  fontSize: "0.82rem"
                }}
              >
                <Send size={14} />
                <span>Compose</span>
              </a>
            </div>
          </div>
        </div>

        {/* Working Hours & Quick Message Box */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "28px"
          }}
          className="hours-contact-grid"
        >
          {/* Working Schedule */}
          <div className="glass-card" style={{ padding: "32px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
              <Clock size={22} color="var(--accent-cyan)" />
              <h3 style={{ fontSize: "1.25rem", fontWeight: 700 }}>Store Operating Schedule</h3>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", paddingBottom: "10px", borderBottom: "1px solid var(--border-glass)" }}>
                <span style={{ fontWeight: 600 }}>Monday – Saturday:</span>
                <span style={{ color: "var(--text-secondary)" }}>{storeInfo?.hours?.weekdays || "10:00 AM - 10:00 PM"}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", paddingBottom: "10px", borderBottom: "1px solid var(--border-glass)" }}>
                <span style={{ fontWeight: 600 }}>Friday:</span>
                <span style={{ color: "var(--text-secondary)" }}>{storeInfo?.hours?.friday || "02:30 PM - 10:00 PM"}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 600 }}>Doctor Visiting:</span>
                <span style={{ color: "var(--text-secondary)" }}>{storeInfo?.hours?.DoctorVisit}</span>
              </div>
            </div>

            <div
              style={{
                marginTop: "24px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "12px"
              }}
            >
              <div style={{ fontSize: "0.82rem", color: "var(--accent-emerald)", fontWeight: 700 }}>
                ✔ Certified Optometrist on Duty During All Operating Hours
              </div>

              {/* Edit Store Info Trigger for the shop owner */}
              {/* <button
                onClick={onOpenEditStoreInfo}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "0.78rem",
                  color: "var(--text-muted)",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid var(--border-glass)",
                  padding: "6px 12px",
                  borderRadius: "var(--radius-sm)",
                  cursor: "pointer"
                }}
                title="Update your address, phone, or gmail"
              >
                <Settings size={13} />
                <span>Edit Store Details</span>
              </button> */}
            </div>
          </div>

          {/* Quick Contact Form */}
          <div className="glass-card" style={{ padding: "32px" }}>
            <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "16px" }}>
              Quick Direct Inquiry
            </h3>
            <form onSubmit={handleSendEmail} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={inquiryName}
                  onChange={(e) => setInquiryName(e.target.value)}
                  className="glass-input"
                />
                <input
                  type="email"
                  required
                  placeholder="Your Email / Phone"
                  value={inquiryEmail}
                  onChange={(e) => setInquiryEmail(e.target.value)}
                  className="glass-input"
                />
              </div>
              <textarea
                rows="3"
                required
                placeholder="Ask about frame models, prescription lenses, eye testing, or custom orders..."
                value={inquiryMsg}
                onChange={(e) => setInquiryMsg(e.target.value)}
                className="glass-input"
              />
              <button type="submit" className="btn-primary contact-submit-btn" style={{ alignSelf: "flex-start", padding: "12px 24px" }}>
                <Send size={16} />
                <span>Send Message to Gmail</span>
              </button>
              {inquirySent && (
                <div style={{ fontSize: "0.85rem", color: "var(--accent-emerald)", fontWeight: 700 }}>
                  ✔ Email client initiated! You can also reach us directly at {storeInfo.gmail}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 540px) {
          .contact-submit-btn {
            width: 100%;
            align-self: stretch !important;
            justify-content: center;
          }
        }

        @media (min-width: 992px) {
          .hours-contact-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
