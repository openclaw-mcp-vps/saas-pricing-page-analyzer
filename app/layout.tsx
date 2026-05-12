import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SaaS Pricing Page Analyzer – Monitor Competitor Pricing",
  description: "Track and compare SaaS pricing pages, get alerts on competitor price changes, and analyze pricing psychology tactics."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="249bb04a-8763-4a01-8c07-8e28c33cf553"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
