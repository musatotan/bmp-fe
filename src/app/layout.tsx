import type { Metadata } from "next";
import "./globals.css";
import { anton, openSans } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "Bumper Partner Registration",
  description: "Register to become a Bumper partner",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${openSans.variable} ${anton.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
