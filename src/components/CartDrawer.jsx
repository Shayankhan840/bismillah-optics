import { useState } from "react";
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  MessageCircle,
  Truck
} from "lucide-react";
import confetti from "canvas-confetti";

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  storeInfo
}) {
  if (!isOpen) return null;

  const [customerName, setCustomerName] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [prescriptionNote, setPrescriptionNote] = useState("");

  const subtotal = cart.reduce((acc, item) => acc + item.price * (item.quantity || 1), 0);
  const deliveryFee = subtotal > 5000 || subtotal === 0 ? 0 : 250;
  const grandTotal = subtotal + deliveryFee;

  const handleWhatsAppCheckout = () => {
    if (cart.length === 0) return;

    try {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 }
      });
    } catch (e) {}

    let itemsText = cart
      .map(
        (item, i) =>
          `${i + 1}. *${item.name}*\n   • Shade: ${item.selectedColor || "Standard"}\n   • Lens: ${item.selectedLens || "Standard HD"}\n   • Qty: ${item.quantity || 1} × Rs. ${item.price.toLocaleString()} = Rs. ${((item.quantity || 1) * item.price).toLocaleString()}`
      )
      .join("\n\n");

    const message = `Assalam o Alaikum! I would like to order from *Bismillah Optics*:\n\n${itemsText}\n\n*Subtotal:* Rs. ${subtotal.toLocaleString()}\n*Delivery:* ${deliveryFee === 0 ? "FREE (Orders over Rs. 5,000)" : `Rs. ${deliveryFee}`}\n*Grand Total:* Rs. ${grandTotal.toLocaleString()}\n\n*Customer Name:* ${customerName || "Customer"}\n*Delivery Address:* ${customerAddress || "Store Pickup"}\n*Prescription / Power Notes:* ${prescriptionNote || "I will send prescription photo"}\n\nPlease confirm availability and dispatch!`;

    window.open(`https://wa.me/${storeInfo?.whatsapp?.replace(/[^0-9]/g, "") || "923001234567"}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <div className="modal-backdrop" onClick={onClose} style={{ justifyContent: "flex-end", padding: 0 }}>
      <div
        className="glass-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: "480px",
          height: "100vh",
          borderRadius: "0",
          borderLeft: "1px solid var(--border-glass-hover)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "28px",
          background: "var(--bg-surface)",
          animation: "drawerSlideRight 0.35s cubic-bezier(0.16, 1, 0.3, 1)"
        }}
      >
        {/* Drawer Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingBottom: "20px",
            borderBottom: "1px solid var(--border-glass)"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <ShoppingBag size={22} color="var(--accent-gold)" />
            <h3 style={{ fontSize: "1.25rem", fontWeight: 800 }}>Your Optical Bag</h3>
            <span
              style={{
                fontSize: "0.78rem",
                padding: "2px 8px",
                borderRadius: "var(--radius-full)",
                background: "rgba(245, 158, 11, 0.2)",
                color: "var(--accent-gold-light)",
                fontWeight: 700
              }}
            >
              {cart.reduce((acc, item) => acc + (item.quantity || 1), 0)} items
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
          >
            <X size={18} />
          </button>
        </div>

        {/* Cart Items Scrollable List */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "20px 0",
            display: "flex",
            flexDirection: "column",
            gap: "16px"
          }}
        >
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 0", color: "var(--text-secondary)" }}>
              <ShoppingBag size={48} strokeWidth={1.2} style={{ margin: "0 auto 16px auto", opacity: 0.4 }} />
              <p style={{ fontSize: "1.05rem", fontWeight: 600 }}>Your bag is currently empty.</p>
              <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginTop: "6px" }}>
                Explore our sunglasses, frames, or custom lens packages to add items!
              </p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                style={{
                  padding: "16px",
                  borderRadius: "var(--radius-sm)",
                  background: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid var(--border-glass)",
                  display: "flex",
                  gap: "14px",
                  alignItems: "center"
                }}
              >
                {/* Visual Icon */}
                <div
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "10px",
                    background: "rgba(6, 182, 212, 0.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--accent-cyan-light)",
                    flexShrink: 0
                  }}
                >
                  <ShoppingBag size={22} />
                </div>

                {/* Details */}
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: "0.92rem", marginBottom: "2px" }}>
                    {item.name}
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>
                    Color: {item.selectedColor || "Standard"} • {item.selectedLens || "Clear HD"}
                  </div>
                  <div style={{ fontSize: "0.92rem", fontWeight: 800, color: "var(--accent-gold-light)", marginTop: "4px" }}>
                    Rs. {(item.price * (item.quantity || 1)).toLocaleString()}
                  </div>
                </div>

                {/* Quantity Controls & Delete */}
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <button
                    onClick={() => onUpdateQty(item.id, (item.quantity || 1) - 1)}
                    style={{
                      width: "26px",
                      height: "26px",
                      borderRadius: "6px",
                      background: "rgba(255,255,255,0.06)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--text-primary)"
                    }}
                  >
                    <Minus size={12} />
                  </button>
                  <span style={{ fontSize: "0.85rem", fontWeight: 700, minWidth: "18px", textAlign: "center" }}>
                    {item.quantity || 1}
                  </span>
                  <button
                    onClick={() => onUpdateQty(item.id, (item.quantity || 1) + 1)}
                    style={{
                      width: "26px",
                      height: "26px",
                      borderRadius: "6px",
                      background: "rgba(255,255,255,0.06)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--text-primary)"
                    }}
                  >
                    <Plus size={12} />
                  </button>

                  <button
                    onClick={() => onRemoveItem(item.id)}
                    style={{
                      width: "26px",
                      height: "26px",
                      borderRadius: "6px",
                      background: "rgba(239, 68, 68, 0.12)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#ef4444",
                      marginLeft: "6px"
                    }}
                    title="Remove item"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))
          )}

          {/* Quick Checkout Details Form if cart has items */}
          {cart.length > 0 && (
            <div style={{ marginTop: "12px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <input
                type="text"
                placeholder="Your Name (Optional)"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="glass-input"
                style={{ fontSize: "0.85rem", padding: "10px 14px" }}
              />
              <input
                type="text"
                placeholder="Delivery Address / City (or Store Pickup)"
                value={customerAddress}
                onChange={(e) => setCustomerAddress(e.target.value)}
                className="glass-input"
                style={{ fontSize: "0.85rem", padding: "10px 14px" }}
              />
              <input
                type="text"
                placeholder="Prescription Notes (e.g. SPH -2.5, CYL -0.5)"
                value={prescriptionNote}
                onChange={(e) => setPrescriptionNote(e.target.value)}
                className="glass-input"
                style={{ fontSize: "0.85rem", padding: "10px 14px" }}
              />
            </div>
          )}
        </div>

        {/* Drawer Footer & Checkout */}
        {cart.length > 0 && (
          <div
            style={{
              paddingTop: "16px",
              borderTop: "1px solid var(--border-glass)",
              display: "flex",
              flexDirection: "column",
              gap: "12px"
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", color: "var(--text-secondary)" }}>
              <span>Subtotal:</span>
              <span>Rs. {subtotal.toLocaleString()}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", color: "var(--text-secondary)" }}>
              <span>Delivery Charges:</span>
              <span>{deliveryFee === 0 ? "FREE" : `Rs. ${deliveryFee}`}</span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "1.3rem",
                fontWeight: 800,
                color: "var(--text-primary)"
              }}
            >
              <span>Grand Total:</span>
              <span className="text-gradient-gold">Rs. {grandTotal.toLocaleString()}</span>
            </div>

            <button
              onClick={handleWhatsAppCheckout}
              className="btn-whatsapp"
              style={{ width: "100%", padding: "14px", fontSize: "0.95rem" }}
            >
              <MessageCircle size={19} />
              <span>Checkout via WhatsApp</span>
            </button>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", fontSize: "0.72rem", color: "var(--text-muted)" }}>
              <ShieldCheck size={14} color="var(--accent-emerald)" />
              <span>Official Bismillah Optics Guarantee • Pay on Delivery / In-Store</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
