import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = 'https://mashtakov.vercel.app';
const OG_IMAGE_URL = `${SITE_URL}/og-image.jpg?v=2`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Приглашение на 70-летие В.А. Маштакова",
  description: "Валерий Александрович Маштаков приглашает вас разделить особенный вечер — празднование 70-летнего юбилея. 14 февраля 2026, Villa dei Fiori, Алматы",
  keywords: ["юбилей", "приглашение", "70 лет", "Маштаков", "Алматы"],
  authors: [{ name: "Валерий Александрович Маштаков" }],
  
  // Open Graph - для красивого превью в WhatsApp, Telegram, Facebook
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: SITE_URL,
    siteName: "Приглашение на юбилей",
    title: "Приглашение на 70-летие В.А. Маштакова",
    description: "14 февраля 2026 • Villa dei Fiori • Алматы",
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "Приглашение на 70-летие Валерия Александровича Маштакова",
      },
    ],
  },
  
  // Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "Приглашение на 70-летие В.А. Маштакова",
    description: "14 февраля 2026 • Villa dei Fiori • Алматы",
    images: [OG_IMAGE_URL],
  },
  
  // Дополнительные мета-теги
  other: {
    "og:image:type": "image/jpeg",
    "og:image:width": "1200",
    "og:image:height": "630",
  },
  
  // Иконки
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <head>
        {/* Preconnect to Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* WhatsApp specific */}
        <meta property="og:image:secure_url" content={OG_IMAGE_URL} />
      </head>
      <body className="antialiased">
        {/* Noise Texture Overlay */}
        <div className="noise-overlay" aria-hidden="true" />
        
        {children}
      </body>
    </html>
  );
}
