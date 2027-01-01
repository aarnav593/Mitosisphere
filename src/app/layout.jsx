import Script from "next/script";
import "@fontsource-variable/figtree";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { SITE_URL } from "@/data/site";
import { defaultDescription } from "@/data/metadata";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Mitosisphere",
  description: defaultDescription,
  icons: { icon: "/favicon.png" },
};

export const viewport = { themeColor: "#f7f7f4" };

const GA_ID = "G-MTGS0M0Q0Q";

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="ga" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
        </Script>
      </body>
    </html>
  );
}
