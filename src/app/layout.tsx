import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fiori Rosa",
  description: "Flowers by the bunch, in the middle of town.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-look="garden" style={{ "--accent": "#b5446e" } as React.CSSProperties}>
      <body>{children}</body>
    </html>
  );
}
