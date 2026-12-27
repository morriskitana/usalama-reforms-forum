"use client";

import { usePathname } from "next/navigation";
import SocialSideRail from "./SocialSideRail";

export default function SocialEveryPage() {
  const pathname = usePathname();
  if (pathname === "/") return null;

  return (
    <section className="section section-alt social-every-page">
      <div className="wrap social-layout">
        <div className="social-main social-every-copy">
          <div className="section-kicker"><span>Stay connected</span></div>
          <h2>Follow Usalama Reforms Forum</h2>
          <p className="section-intro">
            Updates, statements and conversations on democratic policing,
            community safety and accountable security institutions in Kenya.
          </p>
          <div className="btn-row">
            <a className="btn btn-primary" href="https://www.facebook.com/usalamaReforms" target="_blank" rel="noreferrer">Facebook</a>
            <a className="btn" style={{ border: "1px solid var(--line)" }} href="https://x.com/usalamaforum" target="_blank" rel="noreferrer">X · @usalamaforum</a>
            <a className="btn" style={{ border: "1px solid var(--line)" }} href="https://www.youtube.com/@usalamaforum" target="_blank" rel="noreferrer">YouTube</a>
          </div>
        </div>
        <SocialSideRail />
      </div>
    </section>
  );
}
