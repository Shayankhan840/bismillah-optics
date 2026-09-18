import { useState } from "react";
import {
  X,
  Star,
  Check,
  Shield,
  ShoppingBag,
  Heart,
  Glasses,
  Sparkles,
  MessageCircle,
  Maximize2
} from "lucide-react";

export default function ProductQuickView({
  product,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  storeInfo
}) {
  if (!product) return null;

  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const currentColor = product.colors?.[selectedColorIdx] || { name: "Standard", hex: "#eab308" };

  const handleWhatsAppInquiry = () => {
    const text = encodeURIComponent(
      `Assalam o Alaikum! I am interested in *${product.name}* (Price: Rs. ${product.price.toLocaleString()}, Color: ${currentColor.name}) from Bismillah Optics. Can you please share availability and prescription options?`
    );
    window.open(`https://wa.me/${storeInfo?.whatsapp?.replace(/[^0-9]/g, "") || "923001234567"}?text=${text}`, "_blank");
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-content glass-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: "800px",
          padding: "0",
          border: "1px solid var(--border-glass-hover)"
        }}
      >
        {/* Modal Header Bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "20px 24px",
            borderBottom: "1px solid var(--border-glass)"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span
              style={{
                fontSize: "0.75rem",
                fontWeight: 700,
                padding: "3px 10px",
                borderRadius: "var(--radius-full)",
                background: "rgba(245, 158, 11, 0.2)",
                color: "var(--accent-gold-light)"
              }}
            >
              {product.tag || "Designer Frame"}
            </span>
            <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
              SKU: {product.id.toUpperCase()}
            </span>
          </div>

          <button
            onClick={onClose}
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              background: "rgba(255,255,255,0.06)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--text-primary)"
            }}
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "28px",
            padding: "28px"
          }}
          className="quickview-grid"
        >
          {/* Eyewear Visual Display */}
          <div
            style={{
              borderRadius: "var(--radius-md)",
              background: "linear-gradient(180deg, rgba(15, 23, 42, 0.8) 0%, rgba(7, 10, 18, 0.9) 100%)",
              border: "1px solid var(--border-glass)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "32px 20px",
              position: "relative",
              minHeight: "260px"
            }}
          >
            {/* Wishlist quick toggle */}
            <button
              onClick={() => onToggleWishlist && onToggleWishlist(product)}
              style={{
                position: "absolute",
                top: "16px",
                right: "16px",
                width: "38px",
                height: "38px",
                borderRadius: "50%",
                background: "rgba(0,0,0,0.5)",
                border: "1px solid var(--border-glass)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: isWishlisted ? "#ef4444" : "var(--text-muted)"
              }}
            >
              <Heart size={18} fill={isWishlisted ? "#ef4444" : "none"} />
            </button>

            {/* Simulated Vector Eyewear Render */}
            <svg
              viewBox="0 0 320 120"
              style={{
                width: "85%",
                maxWidth: "320px",
                filter: "drop-shadow(0 15px 25px rgba(0,0,0,0.6))"
              }}
            >
              <defs>
                <linearGradient id="qvSpecular" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(255,255,255,0.4)" />
                  <stop offset="40%" stopColor="rgba(255,255,255,0.05)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                </linearGradient>
              </defs>
              {/* Left Lens */}
              <ellipse
                cx="105"
                cy="60"
                rx="48"
                ry="38"
                fill={currentColor.lensColor || "rgba(56, 189, 248, 0.2)"}
                stroke={currentColor.hex}
                strokeWidth="4"
              />
              <path d="M 75 42 Q 105 32 135 48 Q 105 44 75 42 Z" fill="url(#qvSpecular)" />
              {/* Right Lens */}
              <ellipse
                cx="215"
                cy="60"
                rx="48"
                ry="38"
                fill={currentColor.lensColor || "rgba(56, 189, 248, 0.2)"}
                stroke={currentColor.hex}
                strokeWidth="4"
              />
              <path d="M 185 42 Q 215 32 245 48 Q 215 44 185 42 Z" fill="url(#qvSpecular)" />
              {/* Bridge */}
              <path d="M 153 50 Q 160 42 167 50" stroke={currentColor.hex} strokeWidth="4" fill="none" strokeLinecap="round" />
              {/* Temples */}
              <path d="M 57 52 L 20 48" stroke={currentColor.hex} strokeWidth="3.5" strokeLinecap="round" />
              <path d="M 263 52 L 300 48" stroke={currentColor.hex} strokeWidth="3.5" strokeLinecap="round" />
            </svg>

            {/* Frame specs footer */}
            <div
              style={{
                display: "flex",
                gap: "16px",
                fontSize: "0.78rem",
                color: "var(--text-muted)",
                marginTop: "16px"
              }}
            >
              <span>Dimensions: {product.dimensions || "52-18-140 mm"}</span>
              <span>•</span>
              <span>Weight: {product.weight || "16.4g"}</span>
            </div>
          </div>

          {/* Product Info & Actions */}
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <h3 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: "8px" }}>
                {product.name}
              </h3>

              {/* Rating & Reviews */}
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
                <div style={{ display: "flex", color: "#f59e0b" }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} fill="#f59e0b" />
                  ))}
                </div>
                <span style={{ fontSize: "0.85rem", fontWeight: 700 }}>{product.rating}</span>
                <span style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                  ({product.reviews} verified reviews)
                </span>
              </div>

              {/* Price & Savings */}
              <div style={{ display: "flex", alignItems: "baseline", gap: "12px", marginBottom: "16px" }}>
                <span style={{ fontSize: "1.8rem", fontWeight: 800, color: "var(--text-primary)" }}>
                  Rs. {product.price.toLocaleString()}
                </span>
                {product.originalPrice && (
                  <span style={{ fontSize: "1.1rem", color: "var(--text-muted)", textDecoration: "line-through" }}>
                    Rs. {product.originalPrice.toLocaleString()}
                  </span>
                )}
                <span
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: "var(--accent-emerald)",
                    background: "rgba(16, 185, 129, 0.15)",
                    padding: "3px 8px",
                    borderRadius: "var(--radius-full)"
                  }}
                >
                  Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                </span>
              </div>

              <p style={{ fontSize: "0.92rem", color: "var(--text-secondary)", lineHeight: "1.6", marginBottom: "20px" }}>
                {product.description}
              </p>

              {/* Color Swatches */}
              <div style={{ marginBottom: "20px" }}>
                <div style={{ fontSize: "0.82rem", fontWeight: 700, marginBottom: "8px" }}>
                  Colorway: <span style={{ color: "var(--accent-cyan-light)" }}>{currentColor.name}</span>
                </div>
                <div style={{ display: "flex", gap: "10px" }}>
                  {product.colors.map((c, idx) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColorIdx(idx)}
                      style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "50%",
                        background: c.hex,
                        border: selectedColorIdx === idx ? "3px solid #ffffff" : "2px solid transparent",
                        boxShadow: selectedColorIdx === idx ? `0 0 10px ${c.hex}` : "none",
                        transform: selectedColorIdx === idx ? "scale(1.15)" : "scale(1)",
                        transition: "all 0.2s ease"
                      }}
                      title={c.name}
                    />
                  ))}
                </div>
              </div>

              {/* Key Features List */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "24px" }}>
                {product.features?.map((f, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                    <Check size={14} color="var(--accent-emerald)" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <button
                onClick={() => {
                  onAddToCart({
                    ...product,
                    selectedColor: currentColor.name,
                    selectedLens: "Single Vision HD"
                  });
                  onClose();
                }}
                className="btn-primary"
                style={{ flex: 1, padding: "13px 20px" }}
              >
                <ShoppingBag size={18} />
                <span>Add To Bag</span>
              </button>

              <button
                onClick={handleWhatsAppInquiry}
                className="btn-whatsapp"
                style={{ padding: "13px 20px" }}
              >
                <MessageCircle size={18} />
                <span>Inquire on WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .quickview-grid {
            grid-template-columns: 1fr 1.15fr !important;
          }
        }
      `}</style>
    </div>
  );
}
