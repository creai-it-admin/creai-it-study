import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { shareTitle, shareDescription, shareImage } from "@/lib/yeoul-share";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://study.creai-it.com"),
  title: shareTitle,
  description: shareDescription,
  openGraph: { type: "website", siteName: "CREAI+IT EDU", locale: "ko_KR", title: shareTitle, description: shareDescription, images: [shareImage] },
  twitter: { card: "summary_large_image", title: shareTitle, description: shareDescription, images: [shareImage] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={outfit.variable}>
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
