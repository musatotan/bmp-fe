import { Open_Sans, Anton } from "next/font/google";

export const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  display: "swap", // Font loading optimization
  preload: true, // Preload for better performance
  weight: ["300", "400", "600", "700"], // Common weights
});

export const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  display: "swap", // Font loading optimization
  preload: true, // Preload for better performance
  weight: "400", // Anton only has 400 weight
});
