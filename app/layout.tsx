import type { Metadata } from "next";
import { Be_Vietnam_Pro, Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { DemoNotice } from "@/components/DemoNotice";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StoreProvider } from "@/components/StoreProvider";
import { ToastStack } from "@/components/ToastStack";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin", "vietnamese"],
  weight: ["600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam-pro",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pc-vu-an.nklamweb.com"),
  title: {
    default: "PC Vũ An — Máy tính, PC Gaming, Laptop & Linh kiện chính hãng",
    template: "%s | PC Vũ An",
  },
  description:
    "Hệ thống bán lẻ PC Gaming, Workstation, Laptop chính hãng, linh kiện máy tính, màn hình 2K/4K & Gaming Gear. Trả góp 0%, giao nhanh 2H TP.HCM & Bình Dương.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "PC Vũ An",
    title: "PC Vũ An — Máy tính, PC Gaming, Laptop & Linh kiện chính hãng",
    description:
      "Hệ thống bán lẻ PC Gaming, Workstation, Laptop chính hãng, linh kiện máy tính & Gaming Gear tại TP.HCM & Bình Dương.",
    images: [
      {
        url: "/images/hero_banner_main_showroom_background.webp",
        width: 1200,
        height: 675,
        alt: "PC Vũ An Showroom",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PC Vũ An — PC Gaming, Laptop & Linh kiện chính hãng",
    description:
      "Trả góp 0%, bảo hành 36 tháng, giao nhanh nội thành 2H TP.HCM & Bình Dương.",
    images: ["/images/hero_banner_main_showroom_background.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${spaceGrotesk.variable} ${beVietnamPro.variable} ${inter.variable}`}
    >
      <body className="font-body antialiased bg-light-surface text-light-on-surface overflow-x-clip">
        <StoreProvider>
          <DemoNotice />
          <SiteHeader />
          <main className="min-h-[60vh]">{children}</main>
          <SiteFooter />
          <ToastStack />
        </StoreProvider>
      </body>
    </html>
  );
}
