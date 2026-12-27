"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    twttr?: { widgets?: { load?: (el?: HTMLElement) => void } };
  }
}

export default function SocialSideRail() {
  const xRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadX = () => { window.twttr?.widgets?.load?.(); window.twttr?.widgets?.load?.(xRef.current ?? undefined); };
    if (window.twttr?.widgets) {
      loadX();
      return;
    }
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://platform.x.com/widgets.js"]'
    );
    if (existing) {
      existing.addEventListener("load", loadX, { once: true });
      return () => existing.removeEventListener("load", loadX);
    }
    const timers = [500, 1500, 3000].map((ms) => window.setTimeout(loadX, ms));
    const script = document.createElement("script");
    script.src = "https://platform.x.com/widgets.js";
    script.async = true;
    script.charset = "utf-8";
    script.addEventListener("load", loadX, { once: true });
    document.body.appendChild(script);
    return () => { timers.forEach((t) => window.clearTimeout(t)); script.removeEventListener("load", loadX); };
  }, []);

  return (
    <aside className="social-rail" aria-label="Usalama Reforms Forum on social media">
      <div className="social-rail-head">
        <span>From our socials</span>
        <h3>Latest posts</h3>
      </div>

      <section className="social-embed" aria-label="Facebook posts">
        <div className="social-embed-head">
          <strong>Facebook</strong>
          <a href="https://www.facebook.com/usalamaReforms" target="_blank" rel="noreferrer">
            Open page →
          </a>
        </div>
        <div className="social-frame-wrap">
          <div className="social-frame-fallback">
            <img src="/logo.webp" alt="" />
            <strong>Usalama Reforms Forum</strong>
            <span>Facebook posts load here when Facebook allows the embed.</span>
          </div>
        <iframe
          title="Usalama Reforms Forum Facebook timeline"
          src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2FusalamaReforms&tabs=timeline&width=340&height=520&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false"
          width="340"
          height="520"
          loading="lazy"
          scrolling="no"
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
        />
        </div>
        <p className="social-fallback">
          If Facebook does not load here,{" "}
          <a href="https://www.facebook.com/usalamaReforms" target="_blank" rel="noreferrer">
            open the page directly
          </a>
          .
        </p>
      </section>

      <section className="social-embed" aria-label="X posts">
        <div className="social-embed-head">
          <strong>X</strong>
          <a href="https://x.com/usalamaforum" target="_blank" rel="noreferrer">
            Open profile →
          </a>
        </div>
        <div ref={xRef} className="social-x-wrap">
          <a
            className="twitter-timeline social-x-fallback"
            data-height="520"
            data-theme="light"
            data-chrome="noheader nofooter noborders transparent"
            data-dnt="true"
            data-tweet-limit="5"
            href="https://x.com/usalamaforum?ref_src=twsrc%5Etfw"
          >
            Posts by @usalamaforum
          </a>
        </div>
        <p className="social-fallback">
          If X does not load here,{" "}
          <a href="https://x.com/usalamaforum" target="_blank" rel="noreferrer">
            open the profile directly
          </a>
          .
        </p>
      </section>
    </aside>
  );
}
