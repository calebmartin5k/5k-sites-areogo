import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AeroGo",
  description: "Innovative Load Moving Solutions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
