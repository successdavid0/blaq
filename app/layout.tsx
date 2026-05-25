import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://blaq.xyz"),
  title: "BLAQ — Growth Strategist & Creator",
  description:
    "Blaq is a Web3 growth strategist and creator helping founders and brands build audiences, communities, and momentum that lasts.",
  keywords: ["Web3 growth", "community building", "content strategy", "growth marketing", "creator"],
  openGraph: {
    title: "BLAQ — Growth Strategist & Creator",
    description:
      "Web3 growth strategy, community building, and creative marketing. Let's build something that lasts.",
    type: "website",
    images: [{ url: "/pfp.jpg", width: 400, height: 400, alt: "BLAQ" }],
  },
  twitter: {
    card: "summary",
    site: "@0xblaqq",
    creator: "@0xblaqq",
    title: "BLAQ — Growth Strategist & Creator",
    description: "Web3 growth strategy, community building, and creative marketing.",
    images: ["/pfp.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col site-body">
        {children}
      </body>
    </html>
  );
}
