import type { Metadata } from "next";
import { Newsreader, Quicksand } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
});

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-quicksand",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NewsReach — Guaranteed Media Coverage for Indian Businesses",
  description:
    "Get featured across India's top news publications to boost credibility, backlinks, and brand trust. PR distribution for startups and established brands.",
  keywords: [
    "press release distribution",
    "PR agency India",
    "media coverage",
    "NewsReach",
    "public relations",
    "startup PR",
    "corporate PR",
  ],
  openGraph: {
    title: "NewsReach — India's Premier PR Distribution Platform",
    description:
      "Guaranteed media coverage that builds authority and search visibility across 300+ publications.",
    url: "https://newsreach.in",
    siteName: "NewsReach",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NewsReach — Guaranteed Media Coverage",
    description:
      "Get featured across India's top news publications. Boost credibility, backlinks, and brand trust.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${quicksand.variable}`}
      suppressHydrationWarning
    >
      <body className="editorial-texture antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
