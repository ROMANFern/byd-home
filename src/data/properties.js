export const properties = [
  {
    id: "prop_001",
    title: "Stunning Harbour View Family Home",
    address: { street: "42 Military Road", suburb: "Mosman", state: "NSW", postcode: "2088" },
    price: 2850000, priceDisplay: "exact", propertyType: "House",
    bedrooms: 4, bathrooms: 3, parking: 2, landSize: 680, buildingSize: 280, yearBuilt: 2005,
    features: ["Pool", "Air Conditioning", "Heating", "Dishwasher", "Balcony", "Garage", "Solar Panels"],
    description: "This magnificent family home offers breathtaking harbour views from multiple living areas. Featuring a recently renovated gourmet kitchen, four generous bedrooms including a luxurious master suite, and seamless indoor-outdoor living. The sparkling pool and entertainment terrace are perfect for family gatherings.",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
    ],
    seller: { id: "s1", name: "James Mitchell", verified: true, responseRate: 98, averageResponseTime: "1 hour" },
    status: "active", views: 542, saves: 38, contactRequests: 22, listedDate: "2026-04-15",
    inspectionTimes: [{ date: "2026-05-24", time: "10:00 AM - 11:00 AM" }],
  },
  {
    id: "prop_002",
    title: "Modern Penthouse in Heart of CBD",
    address: { street: "Level 42, 200 Spencer St", suburb: "Melbourne", state: "VIC", postcode: "3000" },
    price: 1950000, priceDisplay: "exact", propertyType: "Apartment",
    bedrooms: 3, bathrooms: 2, parking: 2, landSize: 0, buildingSize: 175, yearBuilt: 2020,
    features: ["Air Conditioning", "Heating", "Dishwasher", "Balcony", "Gym", "Concierge"],
    description: "Luxurious penthouse apartment with panoramic city views. This stunning three-bedroom residence features floor-to-ceiling windows, a state-of-the-art kitchen with premium European appliances, and a private rooftop terrace. Building amenities include 24-hour concierge, gym, pool, and resident lounge.",
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
    ],
    seller: { id: "s2", name: "Sarah Chen", verified: true, responseRate: 95, averageResponseTime: "2 hours" },
    status: "active", views: 421, saves: 52, contactRequests: 18, listedDate: "2026-04-20",
    inspectionTimes: [{ date: "2026-05-22", time: "11:00 AM - 12:00 PM" }],
  },
  {
    id: "prop_003",
    title: "Charming Queenslander with Pool",
    address: { street: "15 Latrobe Terrace", suburb: "Paddington", state: "QLD", postcode: "4064" },
    price: 1350000, priceDisplay: "exact", propertyType: "House",
    bedrooms: 3, bathrooms: 2, parking: 1, landSize: 405, buildingSize: 165, yearBuilt: 1920,
    features: ["Pool", "Air Conditioning", "Polished Floors", "Veranda", "Outdoor Entertainment"],
    description: "Beautifully restored Queenslander home combining heritage charm with modern luxury. The wide verandas, VJ walls, and polished timber floors are complemented by a stunning contemporary kitchen and bathrooms. The resort-style pool and tropical gardens create a private oasis.",
    images: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800&h=600&fit=crop",
    ],
    seller: { id: "s3", name: "David Thompson", verified: true, responseRate: 92, averageResponseTime: "3 hours" },
    status: "active", views: 289, saves: 31, contactRequests: 12, listedDate: "2026-04-25",
    inspectionTimes: [{ date: "2026-05-23", time: "9:00 AM - 10:00 AM" }],
  },
  {
    id: "prop_004",
    title: "Beachside Apartment with Ocean Views",
    address: { street: "Unit 8, 55 The Esplanade", suburb: "Burleigh Heads", state: "QLD", postcode: "4220" },
    price: 895000, priceDisplay: "exact", propertyType: "Apartment",
    bedrooms: 2, bathrooms: 2, parking: 1, landSize: 0, buildingSize: 95, yearBuilt: 2018,
    features: ["Air Conditioning", "Balcony", "Ocean Views", "Pool", "BBQ Area"],
    description: "Wake up to stunning ocean views in this modern beachside apartment. Open-plan living flows to a generous balcony overlooking the Pacific Ocean. Resort-style amenities include pool, BBQ terrace, and direct beach access.",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
    ],
    seller: { id: "s4", name: "Emma Wilson", verified: true, responseRate: 100, averageResponseTime: "30 min" },
    status: "active", views: 678, saves: 65, contactRequests: 28, listedDate: "2026-04-10",
    inspectionTimes: [{ date: "2026-05-21", time: "10:00 AM - 11:00 AM" }],
  },
  {
    id: "prop_005",
    title: "Executive Townhouse in Prestigious Estate",
    address: { street: "12 Parkview Circuit", suburb: "Bella Vista", state: "NSW", postcode: "2153" },
    price: 1180000, priceDisplay: "exact", propertyType: "Townhouse",
    bedrooms: 4, bathrooms: 3, parking: 2, landSize: 280, buildingSize: 210, yearBuilt: 2019,
    features: ["Air Conditioning", "Heating", "Dishwasher", "Garage", "Ensuite", "Study"],
    description: "This impressive double-storey townhouse offers the space of a home with low-maintenance living. Four bedrooms all with built-ins, master with walk-in robe and ensuite. Open-plan living and dining opens to a private courtyard garden.",
    images: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800&h=600&fit=crop",
    ],
    seller: { id: "s5", name: "Michael Patel", verified: true, responseRate: 88, averageResponseTime: "4 hours" },
    status: "active", views: 312, saves: 27, contactRequests: 9, listedDate: "2026-05-01",
    inspectionTimes: [{ date: "2026-05-24", time: "1:00 PM - 2:00 PM" }],
  },
  {
    id: "prop_006",
    title: "Luxury Waterfront Estate",
    address: { street: "8 Harbourside Drive", suburb: "Brighton", state: "VIC", postcode: "3186" },
    price: 4200000, priceDisplay: "exact", propertyType: "House",
    bedrooms: 5, bathrooms: 4, parking: 3, landSize: 850, buildingSize: 420, yearBuilt: 2015,
    features: ["Pool", "Air Conditioning", "Heating", "Home Theatre", "Wine Cellar", "Garage", "Smart Home"],
    description: "An exceptional waterfront residence that defines luxury living. Five bedrooms, four bathrooms, a home theatre, wine cellar, and resort-style pool with cabana. Smart home automation throughout.",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&h=600&fit=crop",
    ],
    seller: { id: "s6", name: "Alexandra Hughes", verified: true, responseRate: 96, averageResponseTime: "1 hour" },
    status: "active", views: 892, saves: 74, contactRequests: 35, listedDate: "2026-04-05",
    inspectionTimes: [{ date: "2026-05-25", time: "11:00 AM - 12:00 PM" }],
  },
  {
    id: "prop_007",
    title: "Renovated Unit — First Home Buyer Special",
    address: { street: "Unit 3, 28 Railway Parade", suburb: "Westmead", state: "NSW", postcode: "2145" },
    price: 485000, priceDisplay: "exact", propertyType: "Apartment",
    bedrooms: 2, bathrooms: 1, parking: 1, landSize: 0, buildingSize: 72, yearBuilt: 2001,
    features: ["Air Conditioning", "Built-in Wardrobes", "Internal Laundry", "Balcony"],
    description: "Perfectly positioned freshly renovated apartment ideal for first home buyers or investors. New kitchen with stone benchtops, updated bathroom, fresh paint and new flooring throughout.",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop",
    ],
    seller: { id: "s7", name: "Lisa Nguyen", verified: true, responseRate: 90, averageResponseTime: "2 hours" },
    status: "active", views: 445, saves: 42, contactRequests: 16, listedDate: "2026-05-05",
    inspectionTimes: [{ date: "2026-05-21", time: "9:30 AM - 10:00 AM" }],
  },
  {
    id: "prop_008",
    title: "Spacious Family Home on Quiet Street",
    address: { street: "67 Banksia Avenue", suburb: "Ashgrove", state: "QLD", postcode: "4060" },
    price: 1050000, priceDisplay: "exact", propertyType: "House",
    bedrooms: 4, bathrooms: 2, parking: 2, landSize: 607, buildingSize: 195, yearBuilt: 1985,
    features: ["Air Conditioning", "Dishwasher", "Shed", "Garden", "Outdoor Entertainment", "Deck"],
    description: "Set on a generous 607sqm block in a quiet, family-friendly cul-de-sac. Four bedrooms, two modern bathrooms, and multiple living areas. The covered deck overlooks a lush tropical garden.",
    images: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop",
    ],
    seller: { id: "s8", name: "Robert Clarke", verified: true, responseRate: 85, averageResponseTime: "5 hours" },
    status: "active", views: 198, saves: 15, contactRequests: 7, listedDate: "2026-05-10",
    inspectionTimes: [{ date: "2026-05-24", time: "10:00 AM - 10:30 AM" }],
  },
  {
    id: "prop_009",
    title: "Designer Apartment in Trendy Inner West",
    address: { street: "Unit 12, 88 Illawarra Rd", suburb: "Marrickville", state: "NSW", postcode: "2204" },
    price: 720000, priceDisplay: "exact", propertyType: "Apartment",
    bedrooms: 2, bathrooms: 1, parking: 1, landSize: 0, buildingSize: 82, yearBuilt: 2022,
    features: ["Air Conditioning", "Balcony", "Built-in Wardrobes", "Dishwasher", "Intercom"],
    description: "Stylish near-new apartment in the heart of Marrickville's thriving cultural precinct. Premium finishes including timber flooring, stone benchtops, and matte-black tapware.",
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
    ],
    seller: { id: "s9", name: "Tom Anderson", verified: true, responseRate: 93, averageResponseTime: "1 hour" },
    status: "active", views: 367, saves: 34, contactRequests: 14, listedDate: "2026-05-03",
    inspectionTimes: [{ date: "2026-05-22", time: "2:00 PM - 2:30 PM" }],
  },
  {
    id: "prop_010",
    title: "Rural Retreat on 5 Acres",
    address: { street: "Lot 12 Glenbrook Road", suburb: "Daylesford", state: "VIC", postcode: "3460" },
    price: 980000, priceDisplay: "exact", propertyType: "Rural",
    bedrooms: 3, bathrooms: 2, parking: 4, landSize: 20234, buildingSize: 180, yearBuilt: 2010,
    features: ["Fireplace", "Heating", "Shed", "Dam", "Solar Panels", "Vegetable Garden"],
    description: "Escape to this stunning country retreat set on five picturesque acres. Contemporary home features three spacious bedrooms, a cosy fireplace, and expansive windows framing serene garden views.",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop",
    ],
    seller: { id: "s10", name: "Karen & Peter Wright", verified: true, responseRate: 87, averageResponseTime: "6 hours" },
    status: "active", views: 256, saves: 41, contactRequests: 11, listedDate: "2026-04-28",
    inspectionTimes: [{ date: "2026-05-25", time: "10:00 AM - 11:30 AM" }],
  },
  {
    id: "prop_011",
    title: "Prime Development Site — DA Approved",
    address: { street: "145 Victoria Road", suburb: "Parramatta", state: "NSW", postcode: "2150" },
    price: 3500000, priceDisplay: "exact", propertyType: "Land",
    bedrooms: 0, bathrooms: 0, parking: 0, landSize: 1200, buildingSize: 0, yearBuilt: 0,
    features: ["DA Approved", "Corner Block", "R4 Zoning", "Close to Transport"],
    description: "Exceptional development opportunity with DA approval for a 24-unit residential complex. 1,200sqm corner block zoned R4 High Density Residential, 800m from Parramatta CBD.",
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=800&h=600&fit=crop",
    ],
    seller: { id: "s11", name: "Parramatta Developments", verified: true, responseRate: 100, averageResponseTime: "30 min" },
    status: "active", views: 534, saves: 23, contactRequests: 19, listedDate: "2026-04-18",
    inspectionTimes: [],
  },
  {
    id: "prop_012",
    title: "Elegant Victorian Terrace",
    address: { street: "18 Liverpool Street", suburb: "Paddington", state: "NSW", postcode: "2021" },
    price: 2100000, priceDisplay: "exact", propertyType: "Townhouse",
    bedrooms: 3, bathrooms: 2, parking: 0, landSize: 155, buildingSize: 140, yearBuilt: 1890,
    features: ["Fireplace", "Polished Floors", "Courtyard", "Skylight", "Original Features"],
    description: "Meticulously renovated Victorian terrace on one of Paddington's most coveted streets. Original ironwork façade and tessellated tile entry open to soaring ceilings, ornate fireplaces, and polished floorboards.",
    images: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&h=600&fit=crop",
    ],
    seller: { id: "s12", name: "Catherine Blake", verified: true, responseRate: 94, averageResponseTime: "2 hours" },
    status: "active", views: 478, saves: 56, contactRequests: 21, listedDate: "2026-05-08",
    inspectionTimes: [{ date: "2026-05-24", time: "11:00 AM - 11:45 AM" }],
  },
];

export const formatPrice = (price) => {
  if (price >= 1000000) return `$${(price / 1000000).toFixed(price % 1000000 === 0 ? 0 : 1)}M`;
  return `$${price.toLocaleString()}`;
};

export const formatPriceFull = (price) => `$${price.toLocaleString()}`;

export const getPropertyById = (id) => properties.find((p) => p.id === id);

export const getRelatedProperties = (id, count = 4) => {
  const prop = getPropertyById(id);
  if (!prop) return [];
  return properties
    .filter((p) => p.id !== id)
    .sort((a, b) => {
      let sA = 0, sB = 0;
      if (a.address.state === prop.address.state) sA += 2;
      if (b.address.state === prop.address.state) sB += 2;
      if (a.propertyType === prop.propertyType) sA += 2;
      if (b.propertyType === prop.propertyType) sB += 2;
      if (Math.abs(a.price - prop.price) / prop.price < 0.3) sA += 1;
      if (Math.abs(b.price - prop.price) / prop.price < 0.3) sB += 1;
      return sB - sA;
    })
    .slice(0, count);
};
