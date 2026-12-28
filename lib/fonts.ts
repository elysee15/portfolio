import { Geist_Mono, Google_Sans_Flex } from "next/font/google";

// Weight axis only: adding `opsz` and `slnt` takes the preload from 50 to 230 KB.
// Next has no metrics for this family, so its fallback face is in globals.css.
const googleSansFlex = Google_Sans_Flex({
  variable: "--font-google-sans-flex",
  subsets: ["latin"],
  adjustFontFallback: false,
  fallback: ["Google Sans Flex Fallback", "sans-serif"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const fontVariables = `${googleSansFlex.variable} ${geistMono.variable}`;
