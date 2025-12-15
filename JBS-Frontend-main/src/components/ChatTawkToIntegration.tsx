"use client";
import { useEffect } from "react";

declare global {
  interface Window {
    Tawk_API?: {
      on?: (event: string, callback: () => void) => void;
      hideWidget?: () => void;
      showWidget?: () => void;
    };
  }
}

const TawkToScript = () => {
  useEffect(() => {
    (function () {
      const s1 = document.createElement("script");
      const s0 = document.getElementsByTagName("script")[0];

      s1.async = true;
      s1.src = "https://embed.tawk.to/67dbdfd95caa9e191b86a5b6/1impe4qm0";
      s1.charset = "UTF-8";
      s1.setAttribute("crossorigin", "*");

      if (s0?.parentNode) {
        s0.parentNode.insertBefore(s1, s0);
      }
    })();
  }, []);

  return null; // This component doesn't render anything
};

export default TawkToScript;
