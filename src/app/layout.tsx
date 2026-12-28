import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "./providers";
import { ThemeToggle } from "@/components/theme-toggle";
import { resume } from "@/data/resume";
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
  description: "Kurt Bauer’s projects, experience and work with predictive models at Pendo.",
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
          <a className="skip" href="#content">Skip to content</a>
          <nav aria-label="Main">
            <div className="wrap flex items-center justify-between py-5">
              <a
                href="/"
                aria-label="Kurt Bauer, home"
                className="brand flex items-center gap-2 sm:gap-3 whitespace-nowrap text-sm sm:text-base text-zinc-900 dark:text-zinc-100"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-7 h-7 rounded-[20%] bg-black text-white dark:bg-white dark:text-black text-[15px] leading-none tracking-[0.02em]"
                >
                  KB
                </span>
                <span className="brand-name max-[479px]:hidden">Kurt Bauer</span>
              </a>
              <div className="flex items-center sm:gap-1">
                <a
                  href="/projects"
                  className="px-1.5 sm:px-3 py-2 text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  Projects
                </a>
                <a
                  href="/resume"
                  className="px-1.5 sm:px-3 py-2 text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  Resume
                </a>
                <a
                  href="/about"
                  className="px-1.5 sm:px-3 py-2 text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  About
                </a>
                <ThemeToggle />
              </div>
            </div>
          </nav>
          <main id="content" className="wrap">{children}</main>
          <footer className="wrap flex flex-wrap gap-x-6 gap-y-3 py-8 text-sm">
            <a href={`mailto:${resume.email}`}>{resume.email}</a>
            <a href={`https://${resume.github}`}>GitHub</a>
            <a href={`https://${resume.linkedin}`}>LinkedIn</a>
            <span className="sm:ml-auto">© {new Date().getFullYear()} Kurt Bauer</span>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
