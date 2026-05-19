import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quantitative Macro & Pattern Analyzer",
  description:
    "Cross-asset macro decoupling and algorithmic candlestick pattern analytics — S&P 500 vs. crude oil.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-terminal-bg text-zinc-100 antialiased">
        <div className="relative isolate min-h-screen overflow-x-hidden">
          <div
            aria-hidden
            className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(59,130,246,0.18),transparent),radial-gradient(ellipse_60%_40%_at_100%_0%,rgba(239,68,68,0.08),transparent)]"
          />
          {children}
        </div>
      </body>
    </html>
  );
}
