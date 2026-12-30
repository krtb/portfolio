import { SectionNav } from "@/components/section-nav";
import { type PageProps, localeOf, languageTag, localPath, detectLanguage } from "@/i18n/locale";
import { translator } from "@/i18n/translate";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/app/providers";
import { resume } from "@/data/resume";
import "@/app/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default async function RootLayout({ children, params }: PageProps & { children: React.ReactNode }) {
  const locale = localeOf(await params);
  const t = translator(locale);
  return (
    <html lang={languageTag(locale)} className="kb-opal" suppressHydrationWarning>
      <head>
        {locale === "default" && <script dangerouslySetInnerHTML={{ __html: detectLanguage }} />}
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
          <a className="skip" href="#content">{t("Skip to content")}</a>
          <SectionNav locale={locale} />
          <main id="content" className="wrap">{children}</main>
          <footer className="wrap flex flex-wrap gap-x-6 gap-y-3 py-8 text-sm">
            <a href={localPath(locale, "/card")} className="calling-link">{t("Calling Card")}</a>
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
