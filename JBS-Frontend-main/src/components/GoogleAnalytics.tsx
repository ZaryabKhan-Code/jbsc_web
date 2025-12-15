"use client";
import { useEffect } from "react";
import Script from "next/script";

// Extend the Window interface to declare dataLayer
declare global {
  interface Window {
    dataLayer: unknown[]; // Use 'unknown' instead of 'any' for better type safety
  }
}

const GoogleAnalytics = () => {
  useEffect(() => {
    window.dataLayer = window.dataLayer || [];

    function gtag(...args: unknown[]) {
      window.dataLayer.push(args);
    }

    gtag("js", new Date());
    gtag("config", "G-48E3Q2P9HX");
  }, []);

  return (
    <>
      {/* Load Google Analytics script */}
      <Script
        strategy="afterInteractive"
        src="https://www.googletagmanager.com/gtag/js?id=G-48E3Q2P9HX"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-48E3Q2P9HX');
        `}
      </Script>
    </>
  );
};

export default GoogleAnalytics;
