export const brand = {
  name: "Golden Chai Dhaba",
  location: "Fuhara Chauraha, Basti",
  phone: "+917080666501",
  phoneDisplay: "+91 70806 66501",
  hours: "5:00 AM – 10:00 PM",
  openHour: 5,
  closeHour: 22,
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${brand.phone.slice(1)}?text=${encodeURIComponent(message)}`;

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

export type MenuItem = { id: string; tab: MenuTab; name: string; hindi?: string; unit: string; price: number | null };

export const menu: MenuItem[] = [
  { id: "chai", tab: "Chai & Brews", name: "Golden Special Chai", hindi: "कुल्हड़ चाय", unit: "cup", price: 15 },
  { id: "coffee", tab: "Chai & Brews", name: "Golden Special Coffee", hindi: "कॉफ़ी", unit: "cup", price: 25 },
  { id: "elaichi", tab: "Chai & Brews", name: "Golden Special Elaichi Chai", hindi: "इलायची चाय", unit: "cup", price: 15 },
  { id: "tulsi", tab: "Chai & Brews", name: "Golden Special Tulsi Chai", hindi: "तुलसी चाय", unit: "cup", price: 15 },
  { id: "gud", tab: "Chai & Brews", name: "Gud & Masala Special Chai", hindi: "गुड़ मसाला चाय", unit: "cup", price: 15 },
  { id: "green", tab: "Chai & Brews", name: "Green Tea", unit: "cup", price: 15 },
  { id: "lemon", tab: "Chai & Brews", name: "Lemon Tea", unit: "cup", price: 12 },
  { id: "black", tab: "Chai & Brews", name: "Black Tea", unit: "cup", price: 12 },
  { id: "paneer", tab: "Hot Tawa Snacks", name: "Paneer Pakoda", hindi: "पनीर पकौड़ा", unit: "100 g", price: 50 },
  { id: "bun", tab: "Hot Tawa Snacks", name: "Amul Bun Makkhan", hindi: "बन मक्खन", unit: "1 pc", price: 40 },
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
