import { Geist, Geist_Mono, Newsreader } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  axes: ["opsz"],
  subsets: ["latin"],
});

// Same family name, so `italic` finds it. Apart because only a few articles use
// it: not preloaded, the browser fetches it when a page needs it.
const newsreaderItalic = Newsreader({
  variable: "--font-newsreader-italic",
  subsets: ["latin"],
  style: "italic",
  axes: ["opsz"],
  preload: false,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const fontVariables = `${geistSans.variable} ${newsreader.variable} ${newsreaderItalic.variable} ${geistMono.variable}`;
