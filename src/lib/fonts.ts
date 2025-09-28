import { Open_Sans, Bebas_Neue } from "next/font/google";

export const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  display: "swap", // Font loading optimization
  preload: true, // Preload for better performance
  weight: ["300", "400", "600", "700"], // Common weights
});

export const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  subsets: ["latin"],
  display: "swap", // Font loading optimization
  preload: true, // Preload for better performance
  weight: "400", // Bebas Neue only has 400 weight
});
