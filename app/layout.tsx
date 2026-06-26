import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  title: "Where Light Ends — A Journey Into the Deep Ocean",
  description:
    "An immersive, interactive descent through every layer of Earth's oceans, from sunlit shallows to the deepest trenches. Explore marine life, ocean science, and the mysteries of the abyss.",
  keywords: [
    "ocean",
    "deep sea",
    "marine biology",
    "interactive",
    "ocean zones",
    "Mariana Trench",
    "marine life",
    "bioluminescence",
    "educational",
  ],
  authors: [{ name: "Where Light Ends" }],
  openGraph: {
    title: "Where Light Ends — A Journey Into the Deep Ocean",
    description:
      "Descend from the sunlit surface to 11,000 meters below. An interactive deep-ocean exploration.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cormorant.variable} antialiased`}
    >
      <body className="min-h-screen bg-deep-950 text-deep-200">
        {children}
      </body>
    </html>
  );
}
