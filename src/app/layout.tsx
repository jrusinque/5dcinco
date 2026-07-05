import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "5dcinco.com",
  description: "Tienda online 5dcinco.com — productos físicos y digitales.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
