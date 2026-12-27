"use client";

import { usePathname } from "next/navigation";
import SocialSideRail from "./SocialSideRail";

export default function SocialEveryPage({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/") return <>{children}</>;

  return (
    <div className="page-shell">
      <div className="page-shell-main">{children}</div>
      <div className="page-shell-rail">
        <SocialSideRail />
      </div>
    </div>
  );
}
