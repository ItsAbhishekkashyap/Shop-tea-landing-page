export const brand = {
  name: "Golden Chai Dhaba",
  tagline: "Chai bhi, pyaar bhi.",
  location: "Fuhara Chauraha, Basti",
  address: "Fuhara Chauraha, Malviya Road, Basti, Uttar Pradesh 272001",
  phone: "+917080666501",
  phoneDisplay: "+91 70806 66501",
  whatsapp: "+919208294050",
  whatsappDisplay: "+91 92082 94050",
  hours: "5:00 AM – 10:00 PM",
  openHour: 5,
  closeHour: 22,
  // Exact shop pin extracted from Google Maps:
  mapLat: 26.792492,
  mapLng: 82.72207,
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=26.792492,82.72207",
  mapEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=82.71757%2C26.78949%2C82.72657%2C26.79549&layer=mapnik&marker=26.792492%2C82.72207",
  serviceAreas: [
    "Basti City",
    "Civil Lines",
    "Gandhinagar",
    "Company Bagh",
    "Khalilabad",
    "Harraiya",
    "Siddharthnagar",
  ],
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${brand.whatsapp.slice(1)}?text=${encodeURIComponent(message)}`;

const photo = (name: string, w: number, h: number, alt: string) => ({
  src: `/images/${name}.webp`,
  full: `/images/${name}-full.webp`,
  w,
  h,
  alt,
});

export const photos = {
  twilight: photo("twilight", 2720, 1530, "Golden Chai Dhaba cart lit up at twilight with its maroon awning"),
  hearth: photo("hearth", 2336, 1752, "Steaming kettle on the gas stove over a stainless steel counter"),
  showcase: photo("showcase", 2336, 1752, "Lit glass shelves with cookie jars and bakery packs"),
  emblem: photo("emblem", 2336, 1752, "Glowing round emblem and Hindi menu board on the walnut cart"),
  evening: photo("evening", 2688, 1512, "The full cart set up as a live chai station in an evening courtyard"),
  daylight: photo("daylight", 1536, 1024, "Front view of the cart in daylight"),
  menucard: photo("menucard", 1024, 1536, "Printed Golden Chai Dhaba menu card with prices"),
};
export type PhotoKey = keyof typeof photos;

export const menuTabs = ["Chai & Brews", "Hot Tawa Snacks", "Jar Cookies & Bakery"] as const;
export type MenuTab = (typeof menuTabs)[number];

export type MenuItem = {
  id: string;
  tab: MenuTab;
  name: string;
  hindi?: string;
  unit: string;
  price: number | null;
  popular?: boolean;
};

export const menu: MenuItem[] = [
  { id: "chai", tab: "Chai & Brews", name: "Golden Special Chai", hindi: "कुल्हड़ चाय", unit: "cup", price: 15, popular: true },
  { id: "coffee", tab: "Chai & Brews", name: "Golden Special Coffee", hindi: "कॉफ़ी", unit: "cup", price: 25, popular: true },
  { id: "elaichi", tab: "Chai & Brews", name: "Golden Special Elaichi Chai", hindi: "इलायची चाय", unit: "cup", price: 15 },
  { id: "tulsi", tab: "Chai & Brews", name: "Golden Special Tulsi Chai", hindi: "तुलसी चाय", unit: "cup", price: 15 },
  { id: "gud", tab: "Chai & Brews", name: "Gud & Masala Special Chai", hindi: "गुड़ मसाला चाय", unit: "cup", price: 15 },
  { id: "green", tab: "Chai & Brews", name: "Green Tea", unit: "cup", price: 15 },
  { id: "lemon", tab: "Chai & Brews", name: "Lemon Tea", unit: "cup", price: 12 },
  { id: "black", tab: "Chai & Brews", name: "Black Tea", unit: "cup", price: 12 },
  { id: "paneer", tab: "Hot Tawa Snacks", name: "Paneer Pakoda", hindi: "पनीर पकौड़ा", unit: "100 g", price: 50, popular: true },
  { id: "bun", tab: "Hot Tawa Snacks", name: "Amul Bun Makkhan", hindi: "बन मक्खन", unit: "1 pc", price: 40, popular: true },
  { id: "samosi", tab: "Hot Tawa Snacks", name: "Masala Chhoti Samosi", hindi: "समोसी", unit: "2 pcs", price: 20 },
  { id: "grill", tab: "Hot Tawa Snacks", name: "Grilled Masala Toast", hindi: "टोस्ट", unit: "plate", price: null },
  { id: "toast", tab: "Jar Cookies & Bakery", name: "Chai Toast", hindi: "रस्क", unit: "2 pcs", price: 15 },
  { id: "biscuit", tab: "Jar Cookies & Bakery", name: "Biscuit", hindi: "बिस्कुट", unit: "2 pcs", price: 10 },
  { id: "namkeen", tab: "Jar Cookies & Bakery", name: "Namkeen", hindi: "नमकीन", unit: "50 g", price: 15 },
];

export const jars = [
  { name: "Jeera Cookies", line: "Halki namkeen, jeere ki khushboo. Chai ka sabse purana dost." },
  { name: "Peanut Cookies", line: "Moongphali ka crunch, har bite mein." },
  { name: "Butter Jeera", line: "Makkhan wali narmi, jeere wala twist." },
  { name: "Fresh Rusk", line: "Karara toast, garam chai mein dubao aur maza lo." },
];

export const signatures = [
  { id: "bun", name: "Bun Makkhan", hindi: "बन मक्खन", price: "₹40", line: "Naram bun aur dil khol ke makkhan. Subah ki pehli pasand.", crop: { x: 1685, y: 500, s: 300 } },
  { id: "paneer", name: "Paneer Pakoda", hindi: "पनीर पकौड़ा", price: "₹50 / 100 g", line: "Bahar se kurkura, andar se soft paneer, saath mein hari chutney.", crop: { x: 1975, y: 600, s: 237 } },
  { id: "grill", name: "Grilled Masala Toast", hindi: "टोस्ट", price: "Price on call", line: "Tawe par sika, grill ke nishaan wala garma-garam toast.", crop: { x: 1685, y: 990, s: 290 } },
];

export const eventTypes = ["Wedding", "Baraat", "Sangeet", "Birthday / Party", "Festival", "Corporate"];

export type EventPackage = {
  id: string;
  name: string;
  hindi: string;
  idealFor: string;
  itemIds: string[];
  featured?: boolean;
  badge?: string;
};

export const eventPackages: EventPackage[] = [
  {
    id: "baraat",
    name: "Baraat Welcome",
    hindi: "बारात स्वागत",
    idealFor: "Warm quick welcome for 100–1,000+ guests",
    itemIds: ["chai", "biscuit", "namkeen"],
  },
  {
    id: "royal",
    name: "Royal Shaadi Counter",
    hindi: "रॉयल शादी काउंटर",
    idealFor: "Full chai, coffee & hot tawa snacks experience",
    itemIds: ["chai", "elaichi", "coffee", "bun", "paneer"],
    featured: true,
    badge: "Most Popular",
  },
  {
    id: "express",
    name: "Party & Office Express",
    hindi: "पार्टी और ऑफिस",
    idealFor: "Birthdays, family get-togethers & corporate meets",
    itemIds: ["chai", "coffee", "samosi", "toast"],
  },
];

export const galleryShots: { key: PhotoKey; label: string; sub: string }[] = [
  { key: "evening", label: "Evening Event Setup", sub: "Warm lit live chai counter" },
  { key: "hearth", label: "Live Boiling Hearth", sub: "Stainless steel hygiene counter" },
  { key: "showcase", label: "Glass Cookie Showcase", sub: "Fresh jars & bakery snacks" },
  { key: "emblem", label: "Walnut Cart & Menu", sub: "Royal illuminated front panel" },
];

export const faqs = [
  {
    q: "Minimum kitne mehmaanon ke liye booking hoti hai?",
    a: "Hum 50 se 1,000+ mehmaanon tak ke weddings, baraat, birthdays aur corporate events ke liye live cart set up karte hain.",
  },
  {
    q: "Kya aap Basti city ke bahar bhi aate hain?",
    a: "Haan! Fuhara Chauraha, Basti ke saath Civil Lines, Khalilabad, Harraiya, Siddharthnagar aur aas-paas ke venues par bhi cart jaati hai. Transport charge distance ke hisaab se call par confirm hota hai.",
  },
  {
    q: "Venue par kitni jagah aur kya intezaam chahiye?",
    a: "Bas kareeb 8 × 6 ft ki samtal jagah aur lighting ke liye ek basic power point kaafi hai. Ketli, burner, steel counter aur saaf-safai ka poora intezaam humara hota hai.",
  },
  {
    q: "Kya shaadi se pehle chai taste kar sakte hain?",
    a: "Bilkul! Aap roz subah 5:00 baje se raat 10:00 baje tak Fuhara Chauraha wali hamari cart par aakar garma-garam chai aur snacks taste kar sakte hain.",
  },
  {
    q: "Date lock karne ka process kya hai?",
    a: "Neeche quote calculator se apna estimate WhatsApp par bhejiye. Call par final quote aur availability confirm hote hi chhote advance se aapki date book ho jaati hai.",
  },
];
