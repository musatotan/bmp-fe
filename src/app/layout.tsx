import "./globals.css";
import { bebasNeue, openSans } from "@/lib/fonts";
import { ClientProviders } from "./providers";

export const metadata = {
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
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
