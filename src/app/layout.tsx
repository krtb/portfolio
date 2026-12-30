import { SectionNav } from "@/components/section-nav";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "./providers";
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
  description: "Kurt Bauer is a Senior Customer Engineer in Brooklyn. He helps customers evaluate churn models at Pendo and builds tools to check AI agents’ claims against business records.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="kb-opal" suppressHydrationWarning>
      <head>
        {/* Reserve space for the saved rail before the first paint. */}
        <script dangerouslySetInnerHTML={{ __html:
          "try{const n=localStorage.getItem('kb-nav');if(n==='rail'||n==='wide')document.documentElement.dataset.nav=n}catch{}",
        }} />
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
          <SectionNav />
          <main id="content" className="wrap">{children}</main>
          <footer className="wrap flex flex-wrap gap-x-6 gap-y-3 py-8 text-sm">
            <a href="/card" className="calling-link">Calling Card</a>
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
