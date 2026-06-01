export const WHATSAPP_MESSAGE =
  "Hi, I am interested in your PG accommodation. Could you please share room availability, rent details, amenities, and move-in information?";

export const business = {
  name: "Sugathi HomeTel PG",
  fullName: "Sugathi HomeTel PG for Women",
  type: "Ladies Paying Guest Hostel",
  gender: "Women Only",
  tagline: "Premium PG Living Designed for Comfort, Convenience & Community.",
  description:
    "Sugathi HomeTel PG for Women is a premium paying guest accommodation located in TNGOs Colony, Financial District, Gachibowli, Hyderabad, near Q-City. We offer comfortable, secure, and well-maintained rooms for students and working professionals, with nutritious meals, high-speed WiFi, daily housekeeping, 24/7 security, and power backup included. Our PG offers a homely environment designed for hassle-free living in the heart of Hyderabad's IT hub.",
  address: {
    line1: "Plot No. 169, TNGOs Colony",
    line2: "Beside Apollo Pharmacy Lane, Near Q-City, Gachibowli",
    city: "Hyderabad",
    state: "Telangana",
    pincode: "500032",
    full: "Plot No. 169, TNGOs Colony, Beside Apollo Pharmacy Lane, Near Q-City, Gachibowli, Nanakramguda, Hyderabad, Telangana 500032",
  },
  phone: "+91 91219 12131",
  phoneRaw: "919121912131",
  whatsapp: "919121912131",
  website: "https://sugathihometel.in",
  rating: 4.2,
  reviewCount: 104,
  googleMapsUrl: "https://share.google/QEjODxSG8oW8s1Gpg",
  coordinates: { lat: 17.4186, lng: 78.3394 },
  mapPlaceQuery: "Sugathi HomeTel PG For Women, Plot 169, TNGOs Colony, Gachibowli, Hyderabad",
  hours: {
    label: "Always Open",
    detail: "24/7 access with professional management",
    schedule: "Open 24 hours, 7 days a week",
  },
  stats: {
    residents: 60,
    years: 4,
    rooms: 24,
    satisfaction: 96,
  },
  deposit: {
    amount: 7000,
    refund: 5000,
    noticePeriod: 30,
  },
  rules: [
    "Don't waste food",
    "Keep the rooms clean",
    "No smoking or drinking on premises",
  ],
};

export const whyChooseUs = [
  {
    title: "Prime Location",
    description: "TNGOs Colony, Gachibowli near Q-City with excellent connectivity to major IT Hubs.",
    icon: "MapPin",
  },
  {
    title: "High-Speed WiFi",
    description: "Complimentary high-speed internet for work, study, and entertainment.",
    icon: "Wifi",
  },
  {
    title: "Daily Housekeeping",
    description: "Regular cleaning and maintenance to keep your space fresh and hygienic.",
    icon: "Sparkles",
  },
  {
    title: "24/7 Security",
    description: "CC cameras, biometric access, and safety lockers for complete peace of mind.",
    icon: "Shield",
  },
  {
    title: "Healthy Meals",
    description: "Delicious and hygienic 3-times daily meals (Veg & Non-Veg) included in your stay.",
    icon: "UtensilsCrossed",
  },
  {
    title: "Power Backup",
    description: "Uninterrupted power supply so your routine never skips a beat.",
    icon: "Zap",
  },
  {
    title: "Laundry Access",
    description: "Washing machine available for convenient laundry on-site.",
    icon: "Shirt",
  },
  {
    title: "Fully Furnished",
    description: "Cot, mattress, wardrobe, study table, and ceiling fan in every room.",
    icon: "Sofa",
  },
];

export const roomVariants = {
  regular: {
    label: "Regular",
    description: "Comfortable, fully furnished rooms with all essential amenities.",
  },
  premium: {
    label: "Premium",
    description: "Spacious rooms with upgraded furnishings and enhanced comfort.",
  },
} as const;

export const rooms = [
  {
    id: "single",
    name: "Single Sharing",
    occupancy: "1 Person",
    sharing: "Private Room",
    badge: "Limited",
    image: "1631049307264-da0ec9d70304",
    variants: [
      {
        type: "regular" as const,
        price: "₹14,500",
        priceNote: "per month",
        facilities: [
          "Private Room",
          "Attached Western Toilet",
          "Hot Water",
          "Wardrobe & Study Table",
          "Safety Locker",
        ],
        available: true,
      },
      {
        type: "premium" as const,
        price: "Enquire",
        priceNote: "premium private room",
        facilities: [
          "Spacious Private Room",
          "Attached Western Toilet",
          "Hot Water",
          "Premium Mattress & Bedding",
          "Extended Wardrobe & Study Zone",
          "Safety Locker",
        ],
        available: true,
      },
    ],
  },
  {
    id: "double",
    name: "Double Sharing",
    occupancy: "2 Persons",
    sharing: "2-Share Non-AC",
    badge: "",
    image: "1522708323590-d24dbb6b0267",
    variants: [
      {
        type: "regular" as const,
        price: "₹9,500",
        priceNote: "per month",
        facilities: [
          "Attached Western Toilet",
          "Hot Water",
          "Wardrobe & Cots",
          "Safety Locker",
          "Biometric Access",
        ],
        available: true,
      },
      {
        type: "premium" as const,
        price: "Enquire",
        priceNote: "per month",
        facilities: [
          "Larger Room Layout",
          "Attached Western Toilet",
          "Hot Water",
          "Premium Mattress & Bedding",
          "Extra Storage Space",
          "Safety Locker",
          "Biometric Access",
        ],
        available: true,
      },
    ],
  },
  {
    id: "triple",
    name: "Triple Sharing",
    occupancy: "3 Persons",
    sharing: "3-Share Non-AC",
    badge: "",
    image: "1560185127-6ed189bf02f4",
    variants: [
      {
        type: "regular" as const,
        price: "₹8,000",
        priceNote: "per month",
        facilities: [
          "Attached Western Toilet",
          "Hot Water",
          "Wardrobe & Cots",
          "Safety Locker",
          "Biometric Access",
        ],
        available: true,
      },
      {
        type: "premium" as const,
        price: "Enquire",
        priceNote: "per month",
        facilities: [
          "Spacious Room Layout",
          "Attached Western Toilet",
          "Hot Water",
          "Premium Mattress & Bedding",
          "Individual Study Space",
          "Safety Locker",
          "Biometric Access",
        ],
        available: true,
      },
    ],
  },
  {
    id: "quad",
    name: "Four Sharing",
    occupancy: "4 Persons",
    sharing: "4-Share Non-AC",
    badge: "Most Popular",
    image: "1560448204-e02f11c3d0e2",
    variants: [
      {
        type: "regular" as const,
        price: "₹7,000",
        priceNote: "per month — best value",
        facilities: [
          "Attached Western Toilet",
          "Hot Water",
          "Wardrobe & Cots",
          "Safety Locker",
          "Biometric Access",
        ],
        available: true,
      },
      {
        type: "premium" as const,
        price: "Enquire",
        priceNote: "per month",
        facilities: [
          "Roomier Layout",
          "Attached Western Toilet",
          "Hot Water",
          "Premium Mattress & Bedding",
          "Extra Ventilation & Light",
          "Safety Locker",
          "Biometric Access",
        ],
        available: true,
      },
    ],
  },
];

export const premiumSpaces = [
  {
    id: "premium-1bhk",
    name: "Premium 1BHK",
    occupancy: "1-2 Persons",
    sharing: "Private 1BHK with Kitchenette",
    badge: "Premium Space",
    image: "1493809842364-78817add7ffb",
    variants: [
      {
        type: "premium" as const,
        price: "Enquire",
        priceNote: "per month",
        facilities: [
          "Private bedroom and living area",
          "Compact kitchenette",
          "Attached bathroom",
          "Premium furnishings",
          "High-speed WiFi",
          "Daily housekeeping",
          "24/7 security",
        ],
        available: true,
      },
    ],
  },
  {
    id: "premium-2bhk",
    name: "Premium 2BHK",
    occupancy: "2-4 Persons",
    sharing: "2BHK with full kitchen",
    badge: "Premium Space",
    image: "1505693416386-d0b0b5c05d2d",
    variants: [
      {
        type: "premium" as const,
        price: "Enquire",
        priceNote: "per month",
        facilities: [
          "Two bedrooms with attached bathrooms",
          "Fully equipped kitchen",
          "Cozy living room",
          "Premium furnishings",
          "Spacious dining area",
          "Daily housekeeping",
          "24/7 security",
        ],
        available: true,
      },
    ],
  },
  {
    id: "premium-3bhk",
    name: "Premium 3BHK",
    occupancy: "4-6 Persons",
    sharing: "3BHK with kitchen & living room",
    badge: "Premium Space",
    image: "1540578477-f7e3bdddb0f4",
    variants: [
      {
        type: "premium" as const,
        price: "Enquire",
        priceNote: "per month",
        facilities: [
          "Three bedrooms with attached bathrooms",
          "Large kitchen",
          "Spacious living room",
          "Premium furnishings",
          "Dedicated study lounge",
          "Daily housekeeping",
          "24/7 security",
        ],
        available: true,
      },
    ],
  },
  {
    id: "premium-4bhk",
    name: "Premium 4BHK",
    occupancy: "6-8 Persons",
    sharing: "4BHK flat with large kitchen",
    badge: "Premium Space",
    image: "1522708323590-d24dbb6b0267",
    variants: [
      {
        type: "premium" as const,
        price: "Enquire",
        priceNote: "per month",
        facilities: [
          "Four bedrooms with attached bathrooms",
          "Large fully equipped kitchen",
          "Expansive living and dining area",
          "Premium furnishings",
          "Ample storage",
          "Daily housekeeping",
          "24/7 security",
        ],
        available: true,
      },
    ],
  },
];

export const amenities = [
  { name: "High-Speed WiFi", icon: "Wifi" },
  { name: "CC Cameras", icon: "Camera" },
  { name: "Biometric Access", icon: "Fingerprint" },
  { name: "Safety Lockers", icon: "Lock" },
  { name: "Hot Water (Geyser)", icon: "Droplets" },
  { name: "RO / Mineral Water", icon: "Droplet" },
  { name: "Attached Toilets", icon: "Bath" },
  { name: "3 Meals Daily", icon: "Utensils" },
  { name: "Laundry Service", icon: "WashingMachine" },
  { name: "Refrigerator", icon: "Refrigerator" },
  { name: "2-Wheeler Parking", icon: "Car" },
  { name: "Power Backup", icon: "Zap" },
  { name: "Wardrobes", icon: "Archive" },
  { name: "Common TV", icon: "Tv" },
  { name: "Elevator", icon: "Building2" },
  { name: "Warden on Premises", icon: "Shield" },
  { name: "Room Cleaning", icon: "Sparkles" },
  { name: "Water Cooler", icon: "Droplets" },
];

export const gallery = [
  {
    src: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
    alt: "Modern furnished PG room with natural light",
    category: "Rooms",
  },
  {
    src: "https://images.unsplash.com/photo-1555854877-dab678e58669?w=800&q=80",
    alt: "Clean and spacious shared living area",
    category: "Common Areas",
  },
  {
    src: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    alt: "Well-maintained bedroom with study setup",
    category: "Rooms",
  },
  {
    src: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
    alt: "Modern kitchen with self-cooking facilities",
    category: "Kitchen",
  },
  {
    src: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    alt: "Premium co-living lounge space",
    category: "Common Areas",
  },
  {
    src: "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800&q=80",
    alt: "Organized wardrobe and storage space",
    category: "Rooms",
  },
  {
    src: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80",
    alt: "Bright and airy living space",
    category: "Common Areas",
  },
  {
    src: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
    alt: "Comfortable dining and social area",
    category: "Dining",
  },
];

export const landmarks = [
  {
    name: "Q-City Tech Park",
    type: "IT & Tech Park",
    distance: "0.2 km",
    time: "3 min walk",
    icon: "Building2",
  },
  {
    name: "Wipro Circle (Financial District)",
    type: "IT Hub",
    distance: "2.0 km",
    time: "5 min",
    icon: "Building2",
  },
  {
    name: "Continental Hospitals",
    type: "Hospital",
    distance: "2.8 km",
    time: "8 min",
    icon: "Hospital",
  },
  {
    name: "Sarath City Capital Mall",
    type: "Shopping & Dining",
    distance: "3.5 km",
    time: "10 min",
    icon: "ShoppingBag",
  },
  {
    name: "Indian School of Business (ISB)",
    type: "Education",
    distance: "3.9 km",
    time: "8 min",
    icon: "GraduationCap",
  },
  {
    name: "Raidurg Metro Station",
    type: "Metro",
    distance: "6.5 km",
    time: "12 min",
    icon: "TrainFront",
  },
  {
    name: "Lingampalli Railway Station",
    type: "Railway",
    distance: "9.0 km",
    time: "18 min",
    icon: "TrainFront",
  },
  {
    name: "Rajiv Gandhi Intl Airport",
    type: "Airport",
    distance: "30.0 km",
    time: "35 min",
    icon: "Plane",
  },
];

export const reviews = [
  {
    name: "Ananya S.",
    role: "Resident",
    rating: 5,
    text: "One of the best PG in Gachibowli — very well maintained and secure.",
    date: "Dec 2024",
  },
  {
    name: "Divya R.",
    role: "Software Engineer, Hyderabad",
    rating: 5,
    text: "Clean rooms, great kitchen access, and a very safe area. I feel at home here.",
    date: "Verified Resident",
  },
  {
    name: "Lakshmi N.",
    role: "Student, Hyderabad",
    rating: 5,
    text: "Budget-friendly and neat! The self-cooking kitchen makes it perfect for someone like me.",
    date: "Verified Resident",
  },
];

export const howItWorks = [
  {
    step: 1,
    title: "Send WhatsApp Enquiry",
    description: "Reach out with your preferred room type and move-in date.",
  },
  {
    step: 2,
    title: "Receive Details",
    description: "Get complete information on rent, deposit, amenities, and rules.",
  },
  {
    step: 3,
    title: "Schedule Property Visit",
    description: "Book a convenient time to tour the property in person.",
  },
  {
    step: 4,
    title: "Confirm Availability",
    description: "Secure your room with deposit and complete documentation.",
  },
  {
    step: 5,
    title: "Move In",
    description: "Settle into your new home with full support from our team.",
  },
];

export const faqs = [
  {
    question: "What is the monthly rent for different room types?",
    answer:
      "Each sharing type is available in Regular and Premium variants. Regular pricing: 1-sharing (single) ₹14,500/month, 2-sharing (double) ₹9,500/month, 3-sharing (triple) ₹8,000/month, and 4-sharing ₹7,000/month. Premium rooms offer upgraded furnishings and extra space — contact us on WhatsApp for premium pricing and availability.",
  },
  {
    question: "What is the security deposit and refund policy?",
    answer:
      "Security deposit is ₹7,000 (fixed). Upon vacating with proper notice, ₹5,000 is refunded. A 30-day notice period is required before moving out.",
  },
  {
    question: "Is food included in the rent?",
    answer:
      "Yes! Delicious and hygienic 3 times meals (Veg & Non-Veg) are provided daily as part of our premium co-living services.",
  },
  {
    question: "What is the visitor policy?",
    answer:
      "Visitor entry is allowed with prior intimation. Opposite gender visitors are not permitted inside the premises to maintain privacy and security for all residents.",
  },
  {
    question: "Is WiFi available and included?",
    answer:
      "Yes! High-speed WiFi is complimentary and included in your monthly rent — ideal for remote work and online studies.",
  },
  {
    question: "How secure is the property?",
    answer:
      "We have CC cameras, biometric smart access, individual safety lockers, and professional 24/7 oversight for complete peace of mind.",
  },
  {
    question: "What is the move-in process?",
    answer:
      "Send a WhatsApp enquiry, schedule a visit, confirm room availability, pay the deposit (₹7,000), submit ID proof, and you're ready to move in!",
  },
  {
    question: "What is the notice period for vacating?",
    answer:
      "A 30-day notice period is required before vacating. This allows us to manage room availability for incoming residents smoothly.",
  },
];

export function getWhatsAppUrl(message = WHATSAPP_MESSAGE) {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function getPhoneUrl() {
  return `tel:${business.phoneRaw.replace(/^91/, "+91-")}`;
}

export function getMapEmbedUrl() {
  const { lat, lng } = business.coordinates;
  const label = encodeURIComponent(business.fullName);
  return `https://maps.google.com/maps?q=${lat},${lng}+(${label})&hl=en&z=17&output=embed`;
}

export function getGoogleMapsUrl() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.mapPlaceQuery)}`;
}
