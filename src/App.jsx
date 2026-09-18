import { useState, useEffect } from "react";
import OpticalCanvas from "./components/OpticalCanvas";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import VirtualTryOn from "./components/VirtualTryOn";
import LensLab from "./components/LensLab";
import VisionScreener from "./components/VisionScreener";
import AppointmentModal from "./components/AppointmentModal";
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
    <div style={{ position: "relative", minHeight: "100vh" }}>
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

      {/* Floating Action Button: Quick WhatsApp Chat */}
      <div
        style={{
          position: "fixed",
          bottom: "28px",
          right: "24px",
          zIndex: 90,
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          alignItems: "flex-end"
        }}
      >
        <a
          href={`https://wa.me/${storeInfo.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent("Assalam o Alaikum! I am visiting Bismillah Optics online and would like to inquire about store timings, frames, and eye examinations.")}`}
          target="_blank"
          rel="noreferrer"
          className="btn-whatsapp"
          style={{
            padding: "12px 20px",
            boxShadow: "0 10px 30px rgba(16, 185, 129, 0.5)",
            fontSize: "0.9rem"
          }}
          title="Direct WhatsApp Support"
        >
          <MessageCircle size={20} />
          <span>Chat on WhatsApp</span>
        </a>
      </div>

      {/* Modals */}
      <AppointmentModal
        isOpen={isAppointmentOpen}
        onClose={() => setIsAppointmentOpen(false)}
        storeInfo={storeInfo}
      />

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
            animation: "slideUpFade 0.3s ease"
          }}
        >
          <Check size={16} color="var(--accent-emerald)" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
