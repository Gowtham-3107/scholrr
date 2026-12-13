import type { Metadata } from "next";
import Script from "next/script";
import "./webflow-inline.css";

export const metadata: Metadata = {
  title: "Medical School Admissions Consulting | Scholr",
  description:
    "Scholr is a medical school admissions consulting firm founded by physicians and admissions committee insiders.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-wf-domain="scholrr.webflow.io"
      data-wf-page="6a32c114fb1215b953deb67b"
      data-wf-site="6a32c113fb1215b953deb5dc"
      suppressHydrationWarning
    >
      <head>
        <link rel="stylesheet" href="/css/scholrr.css" />
        <link rel="stylesheet" href="/vendor/lenis.css" />
        <link rel="stylesheet" href="/vendor/swiper-bundle.min.css" />
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(o,c){var n=c.documentElement,t=" w-mod-";n.className+=t+"js",("ontouchstart"in o||o.DocumentTouch&&c instanceof DocumentTouch)&&(n.className+=t+"touch")}(window,document);`,
          }}
        />
      </head>
      <body suppressHydrationWarning>
        {children}

        <Script src="/vendor/jquery-3.5.1.min.js" strategy="beforeInteractive" />
        <Script src="/vendor/webflow.schunk.f2efb3c5440a81cf.js" strategy="afterInteractive" />
        <Script src="/vendor/webflow.schunk.3cf465fd0d6a0a56.js" strategy="afterInteractive" />
        <Script src="/vendor/webflow.ccb679e2.b2320680dd163ee5.js" strategy="afterInteractive" />
        <Script src="/vendor/gsap.min.js" strategy="afterInteractive" />
        <Script src="/vendor/lenis.min.js" strategy="afterInteractive" />
        <Script src="/vendor/swiper-bundle.min.js" strategy="afterInteractive" />
        <Script src="/js/custom-animations.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
