export const defaultStoreInfo = {
  name: "Bismillah Optics",
  tagline: "Precision Vision & Artisanal Eyewear",
  description: "Your premier vision boutique providing state-of-the-art computerized eye examinations, designer frames, luxury sunglasses, and advanced optical lenses tailored for supreme optical clarity.",
  
  // Contact details specifically requested
  address: "Shop #14, Optical Plaza, Main Commercial Market, City Center",
  mapUrl: "https://maps.google.com/?q=Bismillah+Optics",
  directionsHint: "Opposite Grand Mall, Near Central Metro Station",
  
  phone: "+92 300 1234567",
  phoneRaw: "+923001234567",
  whatsapp: "+923001234567",
  
  gmail: "bismillahoptics.pk@gmail.com",
  
  // Working Hours & Schedule
  hours: {
    weekdays: "10:00 AM - 10:00 PM",
    friday: "02:30 PM - 10:00 PM",
    sunday: "03:00 PM - 09:30 PM",
    openHour: 10,
    closeHour: 22
  },

  features: [
    { title: "Computerized Eye Testing", desc: "Japanese auto-refractometer precision" },
    { title: "Same-Day Lens Dispensing", desc: "Fast robotic lens edging in 30 mins" },
    { title: "100% UV400 & Blue Defense", desc: "Certified ophthalmic protection" },
    { title: "1-Year Frame Warranty", desc: "Hassle-free guarantee & free servicing" }
  ]
};

export const getStoredStoreInfo = () => {
  try {
    const saved = localStorage.getItem("bismillah_optics_info");
    if (saved) {
      return { ...defaultStoreInfo, ...JSON.parse(saved) };
    }
  } catch (e) {
    console.error("Failed to parse stored store info", e);
  }
  return defaultStoreInfo;
};

export const saveStoreInfo = (info) => {
  try {
    localStorage.setItem("bismillah_optics_info", JSON.stringify(info));
  } catch (e) {
    console.error("Failed to save store info", e);
  }
};
