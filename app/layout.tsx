// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import { SessionProvider } from "next-auth/react";

export const metadata: Metadata = {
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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Figtree:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}