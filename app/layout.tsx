
import type { Metadata } from "next";
import localFont from "next/font/local";
import AdminNavigationLoader from "@/components/admin/AdminNavigationLoader";
import "./globals.css";

const ethnocentric = localFont({
  src: "../public/fonts/Ethnocentric-Regular.otf",
  variable: "--font-ethnocentric",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Akivsoft",
  description:
    "Websites, unity games, applications, graphics, videos, and digital art built with code and creativity.",
  icons: {
    icon: "/images/a-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={ethnocentric.variable}>
      <body>
        <AdminNavigationLoader />
        {children}
      </body>
    </html>
  );
}
