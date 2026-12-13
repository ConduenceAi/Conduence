import Script from "next/script";

export function GoogleTagManager() {
  // Skip in `next dev` so local browsing doesn't pollute analytics.
  if (process.env.NODE_ENV !== "production") return null;

  return (
    <>
      <Script
        async
        src="https://www.googletagmanager.com/gtm.js?id=GTM-W7F3NZTC"
        strategy="afterInteractive"
      />
      <Script id="google-tag-manager-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
        `}
      </Script>
    </>
  );
}
