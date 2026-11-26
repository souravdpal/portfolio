import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./components/context_theme";
import { AuroraBackground } from "./components/Aurorabackground";
import { Navbar } from "./components/nav";
import { Footer } from "./components/footer";
import { SiteStyles } from "./components/sitestyles";
import { MediaStyles } from "./components/mediastyles";
import { HinaStyles } from "./components/HinaStyles";
import { MotionEnhancer } from "./components/MotionEnhancer";
import { HinaAssistant } from "./components/HinaAssistant";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sourav | Full-Stack Developer and AI Integrations",
  description:
    "Sourav builds Next.js applications, e-commerce platforms, AI agents, API integrations, and workflow automation.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <AuroraBackground />
          <MotionEnhancer />
          <Navbar />
          {children}
          <Footer />
          <HinaAssistant />
          <SiteStyles />
          <MediaStyles />
          <HinaStyles />
        </ThemeProvider>
      </body>
    </html>
  );
}