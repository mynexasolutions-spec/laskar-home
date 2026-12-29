import { Manrope } from "next/font/google";
import Effects from "@/components/Effects";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Sprite from "@/components/Sprite";
import { KEYWORDS } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font" });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  keywords: KEYWORDS,
  title: "Laskar | Full Home Deep Cleaning in Hyderabad",
  description: "Professional full home deep cleaning in Narsingi, Manikonda and Kokapet, Hyderabad. Book on call or WhatsApp.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={manrope.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        {/* Enables scroll-reveal only when JavaScript is running */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <Sprite />
        <Effects />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
