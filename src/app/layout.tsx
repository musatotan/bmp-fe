import type { Metadata } from "next";
import "./globals.css";
import { bebasNeue, openSans } from "@/lib/fonts";
import { NavHeader } from "@/components/features/NavHeader";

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
      <body
        className={`${openSans.variable} ${bebasNeue.variable} antialiased overflow-x-hidden`}
      >
        <NavHeader />
        <main className="pt-40 relative z-10">{children}</main>
      </body>
    </html>
  );
}
