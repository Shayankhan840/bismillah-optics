export const lensCoatings = [
  {
    id: "standard-ar",
    name: "Classic Anti-Reflective (AR)",
    badge: "Essential",
    description: "Eliminates distracting surface glares from computer screens and ambient lamps, improving cosmetic look and night driving.",
    clarityScore: 85,
    blueBlock: 20,
    scratchResistance: 80,
    uvProtection: "UV380 (95%)",
    idealFor: "Standard everyday optical vision"
  },
  {
    id: "blue-defense",
    name: "Blue-Defense 420nm Digital Shield",
    badge: "Most Popular",
    description: "Filters harmful high-energy blue-violet light emitted by laptops, smartphones, and LED office lighting, reducing headache & eye strain.",
    clarityScore: 92,
    blueBlock: 90,
    scratchResistance: 90,
    uvProtection: "UV400 (100%)",
    idealFor: "Software developers, gamers, office workers"
  },
  {
    id: "photochromic",
    name: "Transitions Photochromic Auto-Darkening",
    badge: "2-in-1 Smart",
    description: "Seamlessly clears indoors and rapidly darkens into rich sunglasses outdoors within 30 seconds when exposed to natural sunlight UV.",
    clarityScore: 94,
    blueBlock: 85,
    scratchResistance: 92,
    uvProtection: "UV400 (100%)",
    idealFor: "People who switch between outdoors and office"
  },
  {
    id: "drivesafe",
    name: "DriveSafe Night Clarity Polarized",
    badge: "Specialized",
    description: "Specialized yellow-amber contrast filter with anti-halo coatings that suppress oncoming high-beam LED headlight blinding glare.",
    clarityScore: 96,
    blueBlock: 75,
    scratchResistance: 95,
    uvProtection: "UV400 (100%)",
    idealFor: "Night driving, commuters, rainy weather"
  }
];

export const lensIndexes = [
  {
    index: "1.56",
    name: "Standard Thin",
    recommendedRange: "0.00 to -3.00",
    thicknessPct: 100,
    notes: "Best for low power prescriptions"
  },
  {
    index: "1.61",
    name: "High Index Slim (20% Thinner)",
    recommendedRange: "-3.00 to -5.00",
    thicknessPct: 80,
    notes: "High impact resistance, very light"
  },
  {
    index: "1.67",
    name: "Super High Index (35% Thinner)",
    recommendedRange: "-4.50 to -8.00",
    thicknessPct: 65,
    notes: "Flattest profile, no 'coke-bottle' look"
  },
  {
    index: "1.74",
    name: "Ultra Featherweight (50% Thinner)",
    recommendedRange: "-6.00 to -14.00+",
    thicknessPct: 50,
    notes: "The thinnest organic lens on earth"
  }
];
