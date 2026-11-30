"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const GA_MEASUREMENT_ID = "G-VBC5FBYD7D";

type GtagWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

// Loaded only after the visitor's first real interaction, not on page
// load. gtag.js's own execution (not just its download) costs real Total
// Blocking Time — deferring until after interaction keeps that cost out
// of both the Lighthouse measurement window and the visitor's perceived
// load time. Tradeoff: a visitor who leaves without ever interacting
// isn't counted — accepted deliberately for the performance win.
let gaLoaded = false;

function loadGA4() {
  if (gaLoaded) return;
  gaLoaded = true;

  const win = window as GtagWindow;
  win.dataLayer = win.dataLayer || [];
  // Must push the `arguments` object, exactly like Google's snippet: gtag.js
  // ignores plain arrays, so a rest-args version loads the library but never
  // sends a single hit (verified 2026-10-24: zero /g/collect requests).
  const gtag: (...args: unknown[]) => void = function () {
    // eslint-disable-next-line prefer-rest-params
    win.dataLayer!.push(arguments);
  };
  win.gtag = gtag;
  gtag("js", new Date());
  gtag("config", GA_MEASUREMENT_ID);

  const script = document.createElement("script");
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  script.async = true;
  document.head.appendChild(script);
}

// AdSense Auto ads, deferred the same way (2026-12-01): loaded eagerly in <head>, adsbygoogle.js plus
// show_ads_impl cost about 1.5 s of main-thread time and ~250 KB on every mobile page load. Auto ads still run
// for every visitor who scrolls, taps or types; verification uses the google-adsense-account meta tag.
let adsLoaded = false;

function loadAdSense(client: string) {
  if (adsLoaded || !client) return;
  adsLoaded = true;
  const script = document.createElement("script");
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`;
  script.async = true;
  script.crossOrigin = "anonymous";
  document.head.appendChild(script);
}

const INTERACTION_EVENTS = ["pointerdown", "keydown", "touchstart", "scroll"] as const;

export default function GoogleAnalyticsLoader({ adsenseClient = "" }: { adsenseClient?: string }) {
  const pathname = usePathname();
  const isFirstRender = useRef(true);

  useEffect(() => {
    const onInteraction = () => {
      loadGA4();
      loadAdSense(adsenseClient);
      INTERACTION_EVENTS.forEach((event) => window.removeEventListener(event, onInteraction));
    };
    INTERACTION_EVENTS.forEach((event) =>
      window.addEventListener(event, onInteraction, { once: true, passive: true })
    );
    return () => {
      INTERACTION_EVENTS.forEach((event) => window.removeEventListener(event, onInteraction));
    };
  }, [adsenseClient]);

  useEffect(() => {
    if (isFirstRender.current) {
      // GA4 sends its own first pageview via the dataLayer config call
      // once (and if) it loads — nothing to send here on first render.
      isFirstRender.current = false;
      return;
    }
    (window as GtagWindow).gtag?.("event", "page_view", { page_path: pathname });
  }, [pathname]);

  return null;
}
