import type { Metadata, Viewport } from "next";
import { Toaster } from "sonner";
import "./globals.css";
import { PilotPopup } from "@/components/pilot-popup";

export const metadata: Metadata = {
  title: "PCEA Nanyuki Town Church Youth Fellowship",
  description:
    "Register, take our survey, and journey with us in serving God through the youth ministry of PCEA Nanyuki Town Church.",
};

export const viewport: Viewport = {
  themeColor: "#0F2340",
  width: "device-width",
  initialScale: 1,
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
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body>
        {children}
        <PilotPopup />
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              fontFamily: "var(--font-sans)",
              borderRadius: "10px",
              border: "1px solid var(--color-cream-300)",
            },
          }}
        />
      </body>
    </html>
  );
}
