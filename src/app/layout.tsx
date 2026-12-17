import type { Metadata } from "next";
import { Anton, Caveat, Chewy, Poppins } from "next/font/google";

import { CartSheet, Footer, Header, WhatsAppButton } from "@/components";
import { Toaster } from "@/components/ui/sonner";
import { CartProvider } from "@/lib/cart";
import { SITE_DESCRIPTION } from "@/lib/site";

import "./globals.css";

// next/font downloads these at build time and serves them from this site,
// so visitors' browsers never contact Google Fonts.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});
const chewy = Chewy({ subsets: ["latin"], weight: "400", variable: "--font-chewy", display: "swap" });
const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton", display: "swap" });
const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-caveat",
  display: "swap",
});

const DEFAULT_TITLE = "Cookiora | Cookies, brownies and savouries in Mount Lavinia";

// No og:image here: every page without its own would inherit it.
export const metadata: Metadata = {
  title: { default: DEFAULT_TITLE, template: "%s | Cookiora" },
  description: SITE_DESCRIPTION,
  authors: [{ name: "Cookiora" }],
  openGraph: { title: DEFAULT_TITLE, description: SITE_DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${chewy.variable} ${anton.variable} ${caveat.variable} antialiased`}
    >
      <body>
        <CartProvider>
          <Header />
          <main className="overflow-x-clip">{children}</main>
          <Footer />
          <CartSheet />
          <WhatsAppButton />
          <Toaster position="top-center" />
        </CartProvider>
      </body>
    </html>
  );
}
