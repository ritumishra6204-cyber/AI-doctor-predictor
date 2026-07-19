import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Doctor Assistant — Built. Tested. Proven.",
  description:
    "The Intelligent Clinical Copilot for Modern Healthcare — a 10-phase, 7-app healthcare platform, built and verified end-to-end, not just pitched.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700;800&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body">{children}</body>
    </html>
  );
}
