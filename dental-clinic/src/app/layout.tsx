import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const display = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const sans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://agentic-4049fc79.vercel.app"),
  title: {
    default: "LuxeSmile Atelier — Премиальная стоматология",
    template: "%s | LuxeSmile Atelier",
  },
  description:
    "Цифровой клиентский интерфейс для стоматологии премиум-класса: персонализированное обслуживание, эстетика мирового уровня и безупречный UX.",
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icons/icon-192x192.png", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  category: "health",
  keywords: [
    "премиальная стоматология",
    "стоматология люкс",
    "цифровой клиентский опыт",
    "PWA клиника",
    "LuxeSmile Atelier",
  ],
  openGraph: {
    title: "LuxeSmile Atelier — Ваш эталон улыбки",
    description:
      "Персонализированный клиентский портал: записи, улыбки, эстетические программы и клубные привилегии мирового уровня.",
    url: "https://agentic-4049fc79.vercel.app",
    siteName: "LuxeSmile Atelier",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1400&q=80",
        width: 1400,
        height: 933,
        alt: "Премиальный интерьер стоматологии",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LuxeSmile Atelier — Премиальная стоматология",
    description:
      "Цифровой клиентский интерфейс для стоматологии премиум-класса с безупречным UX/UI.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0F1F3D",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${display.variable} ${sans.variable}`}>
      <body className="bg-slate-950 text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
