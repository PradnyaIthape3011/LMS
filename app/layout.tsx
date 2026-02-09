import "./globals.css";
import { Poppins } from "next/font/google";
import React from "react";
import QueryProvider from "./providers/QueryProvider";
import type { Metadata } from "next";
// import "antd/dist/reset.css";
// import { Analytics } from "@vercel/analytics/next";
const poppins = Poppins({ subsets: ["latin"], weight: ["400","600","700"], variable: "--font-poppins" });
// import logo from "@/public/images/lms_logo.png";
export const metadata: Metadata = {
  metadataBase: new URL("https://your-lms-domain.com"), // Update with actual production URL
  title: "Smart Learning — One Powerful LMS",
  description:
    "Deliver training, courses, and knowledge online with a secure, scalable, and easy-to-use Learning Management System designed for institutes, corporates, and trainers.",

  generator: "Soulsoft Infotek Pvt. Ltd.",
  keywords: [
    "Learning Management System",
    "LMS",
    "online courses",
    "corporate training",
    "course management",
    "student dashboard",
    "progress tracking",
    "certificate generator",
    "live classes",
    "mobile learning",
    "payment integration",
  ],

  alternates: {
    canonical: "https://your-lms-domain.com",
    languages: {
      "en-US": "https://your-lms-domain.com/en",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Smart Learning — One Powerful LMS",
    description:
      "Secure, scalable LMS platform for institutes, corporates, and trainers.",
    url: "https://your-lms-domain.com/",
    siteName: "Smart Learning LMS",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://soulsoft.in/wp-content/uploads/2021/10/Untitled-design-1-1.png",
        width: 800,
        height: 600,
        alt: "SoulSoft Infotech Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Smart Learning — One Powerful LMS",
    description:
      "Deliver courses and training with ease and scale.",
  },
  icons: {
    icon: "/Favicon.png",
    shortcut: "/images/soulsoft_logo.svg",
    apple: "/images/soulsoft_logo.svg",
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} overflow-x-hidden`}> 
      <body className="overflow-x-hidden max-w-full">
        <QueryProvider>{children}</QueryProvider>
        {/* <Analytics /> */}
      </body>
    </html>
  );
}

// import type { Metadata } from "next";
// import { GeistSans } from "geist/font/sans";
// import { GeistMono } from "geist/font/mono";
// import { Analytics } from "@vercel/analytics/next";
// import "./globals.css";

// export const metadata: Metadata = {
//   title:
//     "SoulConnect ERP – Modern Inventory, Billing & Hardware Management Software",
//   description:
//     "Transform your hardware business with SoulConnect ERP. Manage inventory, purchasing, sales, billing, suppliers, and reports with precision. Built for hardware retailers, wholesalers & distributors. Fast, modern & intuitive ERP.",
//   generator: "Soulsoft Infotek Pvt. Ltd.",
//   keywords: [
//     "SoulConnect ERP",
//     "hardware shop software",
//     "hardware billing software",
//     "inventory management software",
//     "purchase and sales ERP",
//     "hardware store ERP",
//     "wholesale hardware ERP",
//     "stock management system",
//     "GST billing software",
//     "retail POS for hardware",
//     "hardware business management software",
//     "Soulsoft Infotek",
//     "ERP for hardware distributors",
//     "purchase order management",
//     "supplier management ERP",
//     "warehouse inventory software",
//     "small business ERP",
//   ],
//   alternates: {
//     canonical: "https://soulagronexus.com",
//     languages: {
//       "en-US": "https://soulagronexus.com/en",
//       "mr-IN": "https://soulagronexus.com/mr",
//     },
//   },
//   robots: {
//     index: true,
//     follow: true,
//     googleBot: {
//       index: true,
//       follow: true,
//       "max-image-preview": "large",
//       "max-snippet": -1,
//       "max-video-preview": -1,
//     },
//   },
//   openGraph: {
//     title: "SoulConnect ERP – Hardware Inventory & Billing Software",
//     description:
//       "Powerful ERP software designed for stores, wholesalers and distributors. Manage stock, sales, purchase orders, suppliers and GST billing with accuracy and speed.",
//     url: "https://soulagronexus.com/",
//     siteName: "SoulConnect ERP",
//     locale: "en_US",
//     type: "website",
//     images: [
//       {
//         url: "/images/logo.png",
//         width: 800,
//         height: 600,
//         alt: "SoulConnect ERP Logo",
//       },
//     ],
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: "SoulConnect ERP – Inventory & Hardware Billing Software",
//     description:
//       "Manage stock, billing, purchases & distribution with precision. Powered by Soulsoft Infotek Pvt. Ltd.",
//     site: "@SoulsoftInfotek",
//     creator: "@SoulsoftInfotek",
//   },
//   icons: {
//     icon: "/images/Favicon.png",
//     shortcut: "/images/soulconnect.png",
//     apple: "/images/soulconnect.png",
//   },
// };

// export default function RootLayout({
//   children,
// }: Readonly<{ children: React.ReactNode }>) {
//   return (
//     <html lang="en">
//       <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
//         {children}
//         <Analytics />
//       </body>
//     </html>
//   );
// }
