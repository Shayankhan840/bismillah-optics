// import { useState } from "react";
// import {
//   X,
//   Calendar,
//   Clock,
//   User,
//   Phone,
//   CheckCircle2,
//   Sparkles,
//   MessageCircle
// } from "lucide-react";
// import confetti from "canvas-confetti";

// export default function AppointmentModal({ isOpen, onClose, storeInfo }) {
//   if (!isOpen) return null;

//   const [formData, setFormData] = useState({
//     name: "",
//     phone: "",
//     service: "Comprehensive Computerized Eye Exam",
//     date: new Date().toISOString().split("T")[0],
//     timeSlot: "12:00 PM - 01:00 PM",
//     notes: ""
//   });

//   const [submitted, setSubmitted] = useState(false);

//   const services = [
//     "Comprehensive Computerized Eye Exam",
//     "Contact Lens Consultation & Fitting",
//     "Prescription Eyewear Styling & Adjustment",
//     "Kids & Pediatric Vision Screening",
//     "Emergency Frame Repair & Ultrasonic Cleaning"
//   ];

//   const timeSlots = [
//     "11:00 AM - 12:00 PM",
//     "12:00 PM - 01:00 PM",
//     "02:30 PM - 03:30 PM",
//     "04:00 PM - 05:00 PM",
//     "06:00 PM - 07:00 PM",
//     "08:00 PM - 09:00 PM"
//   ];

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!formData.name || !formData.phone) return;

//     // Save to local storage
//     try {
//       const existing = JSON.parse(localStorage.getItem("bismillah_appointments") || "[]");
//       existing.push({ ...formData, createdAt: new Date().toISOString() });
//       localStorage.setItem("bismillah_appointments", JSON.stringify(existing));
//     } catch (err) {
//       console.error(err);
//     }

//     // Confetti burst
//     try {
//       confetti({
//         particleCount: 80,
//         spread: 70,
//         origin: { y: 0.6 }
//       });
//     } catch (e) {}

//     setSubmitted(true);
//   };

//   const handleSendWhatsAppConfirmation = () => {
//     const text = encodeURIComponent(
//       `Assalam o Alaikum! I would like to confirm an appointment at *Bismillah Optics*.\n\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Service:* ${formData.service}\n*Date:* ${formData.date}\n*Slot:* ${formData.timeSlot}\n*Notes:* ${formData.notes || "None"}\n\nPlease confirm my slot!`
//     );
//     window.open(`https://wa.me/${storeInfo?.whatsapp?.replace(/[^0-9]/g, "") || "923001234567"}?text=${text}`, "_blank");
//   };

//   return (
//     <div className="modal-backdrop" onClick={onClose}>
//       <div
//         className="modal-content glass-card appointment-modal"
//         onClick={(e) => e.stopPropagation()}
//         style={{ maxWidth: "560px" }}
//       >
//         {/* Header */}
//         <div
//           style={{
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//             marginBottom: "24px"
//           }}
//         >
//           <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
//             <div
//               style={{
//                 width: "36px",
//                 height: "36px",
//                 borderRadius: "10px",
//                 background: "rgba(16, 185, 129, 0.15)",
//                 color: "var(--accent-emerald)",
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center"
//               }}
//             >
//               <Calendar size={20} />
//             </div>
//             <div>
//               <h3 style={{ fontSize: "1.25rem", fontWeight: 800 }}>Book In-Store Eye Exam</h3>
//               <p style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>
//                 Zero Examination Fee • Japanese Auto-Refractometer
//               </p>
//             </div>
//           </div>

//           <button
//             onClick={onClose}
//             style={{
//               width: "34px",
//               height: "34px",
//               borderRadius: "50%",
//               background: "rgba(255,255,255,0.06)",
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               color: "var(--text-primary)"
//             }}
//           >
//             <X size={18} />
//           </button>
//         </div>

//         {!submitted ? (
//           <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
//             {/* Full Name */}
//             <div>
//               <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, marginBottom: "6px" }}>
//                 Full Name *
//               </label>
//               <input
//                 type="text"
//                 required
//                 placeholder="e.g. Muhammad Ali"
//                 value={formData.name}
//                 onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//                 className="glass-input"
//               />
//             </div>

//             {/* Phone Number */}
//             <div>
//               <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, marginBottom: "6px" }}>
//                 Phone Number / WhatsApp *
//               </label>
//               <input
//                 type="tel"
//                 required
//                 placeholder="e.g. 0300 1234567"
//                 value={formData.phone}
//                 onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
//                 className="glass-input"
//               />
//             </div>

//             {/* Service Type */}
//             <div>
//               <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, marginBottom: "6px" }}>
//                 Select Clinical Service
//               </label>
//               <select
//                 value={formData.service}
//                 onChange={(e) => setFormData({ ...formData, service: e.target.value })}
//                 className="glass-input"
//                 style={{ background: "var(--bg-surface-elevated)" }}
//               >
//                 {services.map((s) => (
//                   <option key={s} value={s}>
//                     {s}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             {/* Date & Time Slot Grid */}
//             <div className="appointment-datetime-grid">
//               <div>
//                 <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, marginBottom: "6px" }}>
//                   Preferred Date
//                 </label>
//                 <input
//                   type="date"
//                   value={formData.date}
//                   onChange={(e) => setFormData({ ...formData, date: e.target.value })}
//                   className="glass-input"
//                 />
//               </div>

//               <div>
//                 <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, marginBottom: "6px" }}>
//                   Time Slot
//                 </label>
//                 <select
//                   value={formData.timeSlot}
//                   onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
//                   className="glass-input"
//                   style={{ background: "var(--bg-surface-elevated)" }}
//                 >
//                   {timeSlots.map((slot) => (
//                     <option key={slot} value={slot}>
//                       {slot}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>

//             {/* Optional Notes */}
//             <div>
//               <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, marginBottom: "6px" }}>
//                 Additional Notes or Symptoms (Optional)
//               </label>
//               <textarea
//                 rows="2"
//                 placeholder="e.g. Blurry vision while driving at night, head pain from screen..."
//                 value={formData.notes}
//                 onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
//                 className="glass-input"
//               />
//             </div>

//             <button type="submit" className="btn-primary" style={{ padding: "14px", marginTop: "8px" }}>
//               <Calendar size={18} />
//               <span>Confirm Free Appointment</span>
//             </button>
//           </form>
//         ) : (
//           <div style={{ textAlign: "center", padding: "20px 0" }}>
//             <div
//               style={{
//                 width: "64px",
//                 height: "64px",
//                 borderRadius: "50%",
//                 background: "rgba(16, 185, 129, 0.15)",
//                 color: "var(--accent-emerald)",
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 margin: "0 auto 16px auto"
//               }}
//             >
//               <CheckCircle2 size={36} />
//             </div>

//             <h4 style={{ fontSize: "1.4rem", fontWeight: 800, marginBottom: "8px" }}>
//               Appointment Reserved!
//             </h4>
//             <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginBottom: "24px", lineHeight: "1.6" }}>
//               Thank you, <strong>{formData.name}</strong>. Your slot on{" "}
//               <strong>{formData.date}</strong> ({formData.timeSlot}) has been registered at{" "}
//               <strong>{storeInfo?.name || "Bismillah Optics"}</strong>.
//             </p>

//             <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
//               <button onClick={handleSendWhatsAppConfirmation} className="btn-whatsapp" style={{ padding: "13px" }}>
//                 <MessageCircle size={18} />
//                 <span>Notify Optometrist on WhatsApp</span>
//               </button>
//               <button onClick={onClose} className="btn-secondary" style={{ padding: "12px" }}>
//                 Done
//               </button>
//             </div>
//           </div>
//         )}
//       </div>

//       <style>{`
//         .appointment-datetime-grid {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 12px;
//         }

//         @media (max-width: 440px) {
//           .appointment-datetime-grid {
//             grid-template-columns: 1fr;
//             gap: 10px;
//           }
//         }
//       `}</style>
//     </div>
//   );
// }
