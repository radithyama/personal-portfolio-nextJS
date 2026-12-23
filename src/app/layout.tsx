import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Inter } from "next/font/google";
import Providers from "@/components/providers";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import ImageZoom from "@/components/image-zoom";
import { siteUrl } from "@/data/profile";
import "./globals.css";

const inter = Inter({subsets: ["latin"]});

const description =
  "Backend engineer at Bank Negara Indonesia building Wondr's payment systems, with a Master of Cybersecurity from Monash University.";
const title = "Radithya Mirza: backend engineer in payments and application security";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s · Radithya Mirza",
  },
  description,
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Radithya Mirza",
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
  other: { "page-type": "service", "site-kind": "other" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Set per request by src/middleware.ts; an inline script without it is blocked
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <html lang="en" data-type="service" suppressHydrationWarning>
      <head>
        {/* The hero's entrance runs only when scripts do, so the page never waits on it */}
        <script nonce={nonce} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('m-enter','mo-js');setTimeout(function(){document.documentElement.classList.add('mo-safe')},2500)" }} />
      </head>
      <body className={`${inter.className} antialiased`}>
        <Providers nonce={nonce}>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <ImageZoom />
        </Providers>
      </body>
    </html>
  );
}
