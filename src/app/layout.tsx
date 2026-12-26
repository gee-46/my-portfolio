import type { Metadata } from "next";
import "@fontsource/anton/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource-variable/inter/wght.css";
import "lenis/dist/lenis.css";
import "./globals.css";

const title = "Gautam N Chipkar | AI Engineer & Software Developer";
const description = "Explore Gautam’s work in computer vision, retrieval-augmented generation, agentic AI and backend engineering.";
export const metadata: Metadata = {
  metadataBase: new URL("https://gautamnc-portfolio.vercel.app"),
  title, description,
  openGraph: {title, description, type: "website", images: ["/share.png"]},
  twitter: {card:"summary_large_image", title, description, images:["/share.png"]},
};
export default function RootLayout({children}: {children: React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}