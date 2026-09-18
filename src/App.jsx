import { useState, useEffect } from "react";
import OpticalCanvas from "./components/OpticalCanvas";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import VirtualTryOn from "./components/VirtualTryOn";
import LensLab from "./components/LensLab";
import VisionScreener from "./components/VisionScreener";
// import AppointmentModal from "./components/AppointmentModal";
import ContactSection from "./components/ContactSection";
import EditStoreInfoModal from "./components/EditStoreInfoModal";
import Footer from "./components/Footer";
import { getStoredStoreInfo, saveStoreInfo } from "./data/defaultStoreInfo";
import { MessageCircle, Check } from "lucide-react";

export default function App() {
  const [theme, setTheme] = useState("dark");
  const [storeInfo, setStoreInfo] = useState(getStoredStoreInfo);

  // Modals
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
  const [isEditStoreInfoOpen, setIsEditStoreInfoOpen] = useState(false);

  // Toast notifications
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Theme effect
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const handleSaveStoreInfo = (newInfo) => {
    const updated = { ...storeInfo, ...newInfo };
    setStoreInfo(updated);
    saveStoreInfo(updated);
    showToast("Store details updated successfully!");
  };

  return (
    <div className="app-root-container" style={{ position: "relative", minHeight: "100vh" }}>
      {/* Interactive Optical Refraction Canvas */}
      <OpticalCanvas />

      {/* Navigation Header */}
      <Navbar
        onOpenAppointment={() => setIsAppointmentOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
        storeInfo={storeInfo}
      />

      {/* Hero Section */}
      <Hero
        onOpenTryOn={() => {
          const el = document.getElementById("try-on");
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }}
        onOpenAppointment={() => setIsAppointmentOpen(true)}
        storeInfo={storeInfo}
      />

      {/* Interactive Virtual Try-On Mirror (Zero Prices) */}
      <VirtualTryOn storeInfo={storeInfo} />

      {/* Optical Lens Lab & Thickness Simulator (Zero Prices) */}
      <LensLab storeInfo={storeInfo} />

      {/* Online Vision Screener Self-Test */}
      <VisionScreener
        onOpenAppointment={() => setIsAppointmentOpen(true)}
      />

      {/* Store Location & Contact Details (Address, Phone, Gmail) */}
      <ContactSection
        storeInfo={storeInfo}
        onOpenEditStoreInfo={() => setIsEditStoreInfoOpen(true)}
      />

      {/* Boutique Footer */}
      <Footer storeInfo={storeInfo} />

      {/* Floating Action Button: Luxury WhatsApp Concierge */}
      <div className="floating-whatsapp-container">
        <a
          href={`https://wa.me/${storeInfo.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent("Assalam o Alaikum! I am visiting Bismillah Optics online and would like to inquire about store timings, frames, and eye examinations.")}`}
          target="_blank"
          rel="noreferrer"
          className="btn-whatsapp floating-whatsapp-btn"
          title="Direct WhatsApp Studio Support"
        >
          <MessageCircle size={20} />
          <span>Chat on WhatsApp</span>
        </a>
      </div>

      {/* Modals */}
      {/* <AppointmentModal
        isOpen={isAppointmentOpen}
        onClose={() => setIsAppointmentOpen(false)}
        storeInfo={storeInfo}
      /> */}

      <EditStoreInfoModal
        isOpen={isEditStoreInfoOpen}
        onClose={() => setIsEditStoreInfoOpen(false)}
        currentInfo={storeInfo}
        onSave={handleSaveStoreInfo}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div
          style={{
            position: "fixed",
            bottom: "32px",
            left: "50%",
            transform: "translateX(-50%)",
            background: "rgba(15, 23, 42, 0.95)",
            backdropFilter: "blur(14px)",
            border: "1px solid var(--accent-cyan)",
            color: "#ffffff",
            padding: "12px 24px",
            borderRadius: "var(--radius-full)",
            boxShadow: "0 10px 30px rgba(0,0,0,0.8)",
            zIndex: 2000,
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontSize: "0.9rem",
            fontWeight: 600,
            maxWidth: "92vw",
            textAlign: "center",
            animation: "slideUpFade 0.3s ease"
          }}
        >
          <Check size={16} color="var(--accent-emerald)" />
          <span>{toastMessage}</span>
        </div>
      )}

      <style>{`
        .app-root-container {
          overflow-x: hidden;
        }

        .floating-whatsapp-container {
          position: fixed;
          bottom: 24px;
          right: 22px;
          z-index: 95;
          display: flex;
          align-items: flex-end;
        }

        .floating-whatsapp-btn {
          padding: 11px 20px;
          box-shadow: 0 8px 25px rgba(16, 185, 129, 0.45);
          font-size: 0.88rem;
          backdrop-filter: blur(8px);
        }

        @media (max-width: 768px) {
          .app-root-container {
            padding-bottom: 60px;
          }
        }

        @media (max-width: 520px) {
          .floating-whatsapp-container {
            bottom: 20px;
            right: 16px;
          }
          .floating-whatsapp-btn span {
            display: none;
          }
          .floating-whatsapp-btn {
            width: 46px;
            height: 46px;
            padding: 0 !important;
            border-radius: 50% !important;
            justify-content: center;
            align-items: center;
            box-shadow: 0 6px 20px rgba(16, 185, 129, 0.55);
          }
        }
      `}</style>
    </div>
  );
}
