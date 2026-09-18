export const defaultStoreInfo = {
  name: "Bismillah Optics",
  tagline: "Precision Vision & Artisanal Eyewear",
  description: "Your premier vision boutique providing state-of-the-art computerized eye examinations, designer frames, luxury sunglasses, and advanced optical lenses tailored for supreme optical clarity.",

  // Contact details specifically requested
  address: "vehari chowk Street of Kips Acadmey Burewala",
  mapUrl: "https://maps.app.goo.gl/zgtzTh6wikg6J9qD8?g_st=aw",
  directionsHint: "near kips Acadmey, vehari chowk",

  phone: "+923458967148",
  phoneRaw: "+923458967148",
  whatsapp: "+923458967148",

  gmail: "[sarib665@gmail.com]",

  // Working Hours & Schedule
  hours: {
    weekdays: "09:00 AM - 09:00 PM",
    friday: "05:00 PM - 09:00 PM",
    DoctorVisit: "Full week  except saturday from -05:00 PM - 07:00 PM",
    openHour: 9,
    closeHour: 21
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
