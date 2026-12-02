import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "./providers";
import { ThemeToggle } from "@/components/theme-toggle";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kurt Bauer, Senior Customer Engineer",
  description: "Forward deployed engineer for applied machine learning in Brooklyn, New York. I take churn and expansion models from training data SQL to the executive readout.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Clash Grotesk from Fontshare, used for the logo lockup */}
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=clash-grotesk@500&display=swap"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          <nav className="fixed top-0 w-full bg-white/80 dark:bg-zinc-950/80 backdrop-blur-sm border-b border-zinc-200 dark:border-zinc-800 z-50">
            <div className="max-w-2xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
              <a
                href="/"
                aria-label="Kurt Bauer, home"
                className="flex items-center gap-2 sm:gap-3 whitespace-nowrap text-sm sm:text-base text-zinc-900 dark:text-zinc-100"
                style={{ fontFamily: '"Clash Grotesk", sans-serif', fontWeight: 500 }}
              >
                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-7 h-7 rounded-[20%] bg-black text-white dark:bg-white dark:text-black text-[15px] leading-none tracking-[0.02em]"
                >
                  KB
                </span>
                <span className="max-[359px]:hidden">Kurt Bauer</span>
              </a>
              <div className="flex items-center gap-1">
                <a
                  href="/projects"
                  className="px-2 sm:px-3 py-2 text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  Projects
                </a>
                <a
                  href="/resume"
                  className="px-2 sm:px-3 py-2 text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  Resume
                </a>
                <a
                  href="/about"
                  className="px-2 sm:px-3 py-2 text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  About
                </a>
                <ThemeToggle />
              </div>
            </div>
          </nav>
          <div className="pt-14">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}