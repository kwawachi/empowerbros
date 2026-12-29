// app/layout.tsx
import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";
import { SessionProvider } from "next-auth/react";

// Self-hosted at build time by next/font: no request to Google from visitors
const figtree = Figtree({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], display: "swap", variable: "--font-figtree" });

export const metadata: Metadata = {
  metadataBase: new URL("https://empowerbros-kappa.vercel.app"),
  title: {
    default: "EmpowerBros | Peer-led mental health support for youth in Malawi",
    template: "%s | EmpowerBros",
  },
  description:
    "EmpowerBros runs peer support circles, mental health workshops and Empower AI for young people in Lilongwe, Malawi. Talk. Support. Grow.",
  icons: { icon: "/brand/logo-mark.png" },
  openGraph: {
    title: "EmpowerBros",
    description: "Your mind matters. Your feelings are real. Peer-led mental health support for youth in Malawi.",
    images: ["/images/hero-group.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={figtree.variable}>
      <body>
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}