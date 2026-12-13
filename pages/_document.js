import { Html, Head, Main, NextScript } from "next/document";

export default function Document(props) {
  // The shared site base (styles/globals.css, `html.site ...`) applies to every page
  // except the built-in 404 / error pages, which keep their default look.
  const page = props.__NEXT_DATA__?.page;
  const isSite = page !== "/404" && page !== "/_error";

  return (
    <Html lang="en" className={isSite ? "site" : undefined}>
      <Head>
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-KFP7VWB6');`,
          }}
        />
      </Head>
      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KFP7VWB6"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
