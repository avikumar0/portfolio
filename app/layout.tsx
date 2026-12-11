import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://avinash-kumar.vercel.app"),
  title: "Avinash Kumar · Full-stack developer",
  description:
    "Full-stack developer in Kolkata. Next.js, TypeScript, FastAPI, PostgreSQL. Release notes of the work so far, with measured results, live demos and source.",
  openGraph: {
    title: "Avinash Kumar · Full-stack developer",
    description: "Release notes of the work so far: measured results, live demos and source.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#F7F7F4" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>{children}</body>
    </html>
  );
}
