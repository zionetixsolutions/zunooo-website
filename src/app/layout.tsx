import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/700.css";
import "@fontsource/playfair-display/600-italic.css";
import "./globals.css";
import { FloatingDemoButton } from "@/components/layout/FloatingDemoButton";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WelcomeSplash } from "@/components/layout/WelcomeSplash";
export const metadata: Metadata = {
  title: {
    default: "ZUNOOO | Music Education Academy — Piano, Guitar, Drums, Keyboard & Carnatic Vocal",
    template: "%s | ZUNOOO Music Education",
  },
  description:
    "ZUNOOO offers structured music education for children, teenagers, and adults across Piano, Guitar, Drums, Keyboard, and Carnatic Vocal, including international exam preparation.",
  openGraph: {
    title: "ZUNOOO Music Education Academy",
    description:
      "Structured Piano, Guitar, Drums, Keyboard, and Carnatic Vocal programs with international exam preparation. Book a free demo class.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-[#F4F6FF] text-[#1A3B7A] antialiased">
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-gradient-to-r focus:from-[#087BFF] focus:to-[#922BFF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
             <WelcomeSplash />
            {children}
          </main>
          <Footer />
        </MotionProvider>
        <FloatingDemoButton />
      </body>
    </html>
  );
}
