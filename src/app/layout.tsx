import type { Metadata, Viewport } from "next";
import "./fonts/pretendard/pretendardvariable-dynamic-subset.css";
import "@fontsource-variable/noto-serif-kr";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Deck from "@/components/Deck";
import TabBar from "@/components/TabBar";
import { site } from "@/data/site";

const title = `${site.choirName} | ${site.churchName}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title,
  description: site.description,
  openGraph: {
    title,
    description: site.description,
    url: "/",
    siteName: site.choirName,
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#fbfcfc",
  // Lets env(safe-area-inset-*) report the iPhone home indicator, which the
  // mobile tab bar pads for.
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="flex min-h-screen flex-col antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-canvas"
        >
          본문으로 건너뛰기
        </a>
        <Header />
        <main id="main" className="flex-1 pb-16 sm:pb-28">
          {children}
        </main>
        <Footer />
        <TabBar />
        <Deck />
      </body>
    </html>
  );
}
