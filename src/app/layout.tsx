import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, JetBrains_Mono, Plus_Jakarta_Sans, Tiro_Devanagari_Hindi } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display" });
const body = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });
const hindi = Tiro_Devanagari_Hindi({ subsets: ["devanagari"], weight: "400", variable: "--font-hindi" });

const title = "Golden Chai Dhaba | Live Chai Cart for Weddings & Events in Basti";
const description = "Kulhad chai, bun makkhan aur paneer pakoda. Book our live cart for weddings, baraat, parties and corporate events. Fuhara Chauraha, Basti.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.URL ?? "http://localhost:3000"),
  title,
  description,
  keywords: [
    "Golden Chai Dhaba",
    "wedding chai cart Basti",
    "live chai counter Basti",
    "baraat chai stall Basti",
    "Fuhara Chauraha tea shop",
    "kulhad chai catering Basti",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
  },
  openGraph: { title, description, images: ["/images/share.jpg"], type: "website" },
};

export const viewport: Viewport = { themeColor: "#43111C", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable} ${mono.variable} ${hindi.variable}`}>
      <body>{children}</body>
    </html>
  );
}
