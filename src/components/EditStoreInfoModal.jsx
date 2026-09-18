import { useState } from "react";
import {
  X,
  Settings,
  Save,
  RotateCcw,
  MapPin,
  Phone,
  Mail,
  CheckCircle2
} from "lucide-react";
import { defaultStoreInfo } from "../data/defaultStoreInfo";

export default function EditStoreInfoModal({ isOpen, onClose, currentInfo, onSave }) {
  if (!isOpen) return null;

  const [formData, setFormData] = useState({
    address: currentInfo.address || "",
    directionsHint: currentInfo.directionsHint || "",
    phone: currentInfo.phone || "",
    whatsapp: currentInfo.whatsapp || "",
    gmail: currentInfo.gmail || "",
    mapUrl: currentInfo.mapUrl || ""
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1200);
  };

  const handleResetToDefault = () => {
    setFormData({
      address: defaultStoreInfo.address,
      directionsHint: defaultStoreInfo.directionsHint,
      phone: defaultStoreInfo.phone,
      whatsapp: defaultStoreInfo.whatsapp,
      gmail: defaultStoreInfo.gmail,
      mapUrl: defaultStoreInfo.mapUrl
    });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-content glass-card"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: "560px", padding: "32px" }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "24px"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "10px",
                background: "rgba(245, 158, 11, 0.15)",
                color: "var(--accent-gold)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <Settings size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 800 }}>Customize Store Details</h3>
              <p style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>
                Edit Address, Phone, & Gmail (Persisted Instantly)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              width: "34px",
              height: "34px",
              borderRadius: "50%",
              background: "rgba(255,255,255,0.06)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--text-primary)"
            }}
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {/* Address */}
          <div>
            <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.82rem", fontWeight: 600, marginBottom: "6px" }}>
              <MapPin size={14} color="var(--accent-gold)" />
              <span>Shop Address *</span>
            </label>
            <input
              type="text"
              required
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="glass-input"
              placeholder="Enter your exact shop address..."
            />
          </div>

          {/* Directions / Landmark */}
          <div>
            <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, marginBottom: "6px" }}>
              Landmark / Directions Hint
            </label>
            <input
              type="text"
              value={formData.directionsHint}
              onChange={(e) => setFormData({ ...formData, directionsHint: e.target.value })}
              className="glass-input"
              placeholder="e.g. Opposite Grand Mall, Near Central Metro Station"
            />
          </div>

          {/* Phone & WhatsApp */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <div>
              <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.82rem", fontWeight: 600, marginBottom: "6px" }}>
                <Phone size={14} color="var(--accent-emerald)" />
                <span>Phone Number *</span>
              </label>
              <input
                type="text"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="glass-input"
                placeholder="e.g. +92 300 1234567"
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, marginBottom: "6px" }}>
                WhatsApp Number *
              </label>
              <input
                type="text"
                required
                value={formData.whatsapp}
                onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                className="glass-input"
                placeholder="e.g. +923001234567"
              />
            </div>
          </div>

          {/* Gmail */}
          <div>
            <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.82rem", fontWeight: 600, marginBottom: "6px" }}>
              <Mail size={14} color="var(--accent-cyan-light)" />
              <span>Official Gmail Address *</span>
            </label>
            <input
              type="email"
              required
              value={formData.gmail}
              onChange={(e) => setFormData({ ...formData, gmail: e.target.value })}
              className="glass-input"
              placeholder="e.g. bismillahoptics.pk@gmail.com"
            />
          </div>

          {/* Google Maps Link */}
          <div>
            <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, marginBottom: "6px" }}>
              Google Maps URL (Optional)
            </label>
            <input
              type="url"
              value={formData.mapUrl}
              onChange={(e) => setFormData({ ...formData, mapUrl: e.target.value })}
              className="glass-input"
              placeholder="https://maps.google.com/?q=..."
            />
          </div>

          {/* Actions */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "12px" }}>
            <button
              type="button"
              onClick={handleResetToDefault}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                fontSize: "0.82rem",
                color: "var(--text-muted)",
                cursor: "pointer"
              }}
            >
              <RotateCcw size={14} />
              <span>Reset Defaults</span>
            </button>

            <button type="submit" className="btn-primary" style={{ padding: "12px 24px" }}>
              {savedSuccess ? <CheckCircle2 size={18} /> : <Save size={18} />}
              <span>{savedSuccess ? "Saved Successfully!" : "Save Changes"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
