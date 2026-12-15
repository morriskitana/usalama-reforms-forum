"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ComponentType } from "react";
import {
  ChartIcon,
  ChevronDownIcon,
  ClockIcon,
  CloseIcon,
  DocumentIcon,
  EyeIcon,
  HeartIcon,
  HomeIcon,
  LayersIcon,
  MailIcon,
  MenuIcon,
  NewsIcon,
  PeopleIcon,
  PickIcon,
  ScaleIcon,
  ShieldIcon,
  SlashIcon,
  TargetIcon,
} from "./icons";

type NavIcon = ComponentType<{ className?: string }>;

type MenuId = "about" | "programmes" | "research" | null;

const aboutLinks = [
  { href: "/about/who-we-are", title: "Who we are", desc: "A Nairobi-based public policy and research organisation", Icon: PeopleIcon },
  { href: "/about/history", title: "Our history", desc: "From the 2008 coalition to today", Icon: ClockIcon },
  { href: "/about/vision-mission-values", title: "Vision, mission & values", desc: "What guides the Forum's work", Icon: TargetIcon },
  { href: "/about/leadership", title: "Leadership", desc: "National Coordinator and the team", Icon: ShieldIcon },
  { href: "/about/what-we-are-not", title: "What we are not", desc: "Clearing up common confusions", Icon: SlashIcon },
];

const programmeLinks = [
  { href: "/programmes/police-reform", title: "Police reform & accountability", desc: "Constitutional input, legislation and the 2012–2015 programme", Icon: ShieldIcon },
  { href: "/programmes/private-security", title: "Private security governance", desc: "Baseline Study 2019, the 2022 guide and the 2023 round table", Icon: ScaleIcon },
  { href: "/programmes/community-safety", title: "Community safety", desc: "The Community Safety Model and its forums", Icon: PeopleIcon },
  { href: "/programmes/countering-violent-extremism", title: "Countering violent extremism", desc: "The 2016 pilot in Eastleigh, Garissa and Kondele", Icon: EyeIcon },
  { href: "/programmes/extractive-sectors", title: "Human rights in extractive sectors", desc: "Voluntary Principles work in western Kenya, the coast and Migori", Icon: PickIcon },
  { href: "/programmes/crime-research", title: "Crime research & surveys", desc: "Police stations, reform and organised crime", Icon: ChartIcon },
];

const researchLinks = [
  { href: "/research", title: "Publications & research", desc: "Reports, studies and briefs, 2012–2026", Icon: DocumentIcon },
  { href: "/research#latest-reports", title: "Latest reports", desc: "The most recent publications", Icon: ClockIcon },
  { href: "/news", title: "News & insights", desc: "Dated public mentions of the Forum", Icon: NewsIcon },
];

export function SiteHeader() {
  const [openMenu, setOpenMenu] = useState<MenuId>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MenuId>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const section =
    pathname === "/" ? "home"
    : pathname.startsWith("/about") ? "about"
    : pathname.startsWith("/programmes") || pathname === "/community-safety" || pathname === "/focus-areas" ? "programmes"
    : pathname.startsWith("/research") ? "research"
    : pathname.startsWith("/partners") ? "partners"
    : pathname.startsWith("/news") ? "news"
    : pathname.startsWith("/contact") ? "contact"
    : null;

  // Tighten the header (smaller logo, stronger shadow) once the page scrolls.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close on Escape and on clicks outside the nav.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        closeMenus();
        setMobileOpen(false);
      }
    }
    function onClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  // Close menus when the page scrolls (only while one is open).
  useEffect(() => {
    if (!openMenu) return;
    const onScrollClose = () => closeMenus();
    window.addEventListener("scroll", onScrollClose, { passive: true });
    return () => window.removeEventListener("scroll", onScrollClose);
  }, [openMenu]);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Hover opens a menu; the chevron click must not then immediately
  // toggle it shut again. The first click after a hover-open only
  // confirms it open; the next click closes it.
  const openedByHover = useRef(false);
  const hoverTimer = useRef<number | null>(null);
  const cancelHoverTimer = () => {
    if (hoverTimer.current !== null) {
      window.clearTimeout(hoverTimer.current);
      hoverTimer.current = null;
    }
  };
  const openByHover = (id: Exclude<MenuId, null>) => {
    if (openMenu === id) {
      cancelHoverTimer();
      openedByHover.current = true;
      return;
    }
    if (!openMenu) {
      // Nothing open: open instantly.
      cancelHoverTimer();
      setOpenMenu(id);
      openedByHover.current = true;
      return;
    }
    // A menu is already open: wait briefly before switching, so a
    // diagonal move across the nav row on the way to the open panel
    // doesn't kill it mid-flight.
    cancelHoverTimer();
    hoverTimer.current = window.setTimeout(() => {
      hoverTimer.current = null;
      setOpenMenu(id);
      openedByHover.current = true;
    }, 120);
  };
  const toggle = (id: Exclude<MenuId, null>) => {
    cancelHoverTimer();
    if (openMenu === id && openedByHover.current) {
      openedByHover.current = false;
      return;
    }
    openedByHover.current = false;
    setOpenMenu((cur) => (cur === id ? null : id));
  };
  const closeMenus = () => {
    cancelHoverTimer();
    openedByHover.current = false;
    setOpenMenu(null);
  };

  const onItemKeyDown = (e: React.KeyboardEvent, id: Exclude<MenuId, null>) => {
    if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setOpenMenu(id);
    }
  };

  const onPanelKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const first = (e.currentTarget as HTMLElement).querySelector("a");
      (first as HTMLElement | null)?.focus();
    }
  };

  const menuButton = (id: Exclude<MenuId, null>, label: string, href: string, active: boolean, Icon: NavIcon) => (
    <div
      className="nav-item"
      onMouseEnter={() => openByHover(id)}
    >
      <div className="nav-top">
        <Link href={href} className={`nav-top-link${active ? " active" : ""}`} onClick={() => setOpenMenu(null)}>
          <Icon className="nav-icon-svg" />
          {label}
        </Link>
        <button
          type="button"
          className="nav-caret"
          aria-haspopup="true"
          aria-expanded={openMenu === id}
          aria-label={`${openMenu === id ? "Collapse" : "Expand"} ${label} submenu`}
          onClick={() => toggle(id)}
          onKeyDown={(e) => onItemKeyDown(e, id)}
        >
          <ChevronDownIcon className={`nav-chevron${openMenu === id ? " open" : ""}`} />
        </button>
      </div>
      {openMenu === id && id !== "programmes" && (
        <div className="dropdown" onKeyDown={onPanelKeyDown} onMouseEnter={cancelHoverTimer}>
          {(id === "about" ? aboutLinks : researchLinks).map((l) => (
            <Link href={l.href} key={l.href} className="dropdown-link" onClick={() => setOpenMenu(null)}>
              <span className="menu-icon"><l.Icon className="menu-icon-svg" /></span>
              <span>
                <span className="dropdown-title">{l.title}</span>
                <span className="dropdown-desc">{l.desc}</span>
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`} onMouseLeave={closeMenus}>
      <div className="utility-bar">
        <div className="wrap utility-inner">
          <span><a href="mailto:info@usalamaforum.org">info@usalamaforum.org</a> · Nairobi, Kenya</span>
          <Link href="/contact">Get in touch →</Link>
        </div>
      </div>
      <div className="wrap header-inner">
        <Link href="/" className="brand" aria-label="Usalama Reforms Forum — home">
          <img src="/logo.webp" alt="The Usalama Reforms Forum" className="brand-logo" />
        </Link>

        <div className="nav-wrap" ref={navRef}>
          <nav className="nav" aria-label="Main navigation">
            <Link href="/" className={section === "home" ? "active" : ""}><HomeIcon className="nav-icon-svg" />Home</Link>
            {menuButton("about", "About", "/about", section === "about", PeopleIcon)}

            <div
              className="nav-item"
              onMouseEnter={() => openByHover("programmes")}
                    >
              <div className="nav-top">
                <Link href="/programmes" className={`nav-top-link${section === "programmes" ? " active" : ""}`} onClick={() => setOpenMenu(null)}>
                  <LayersIcon className="nav-icon-svg" />
                  Programmes
                </Link>
                <button
                  type="button"
                  className="nav-caret"
                  aria-haspopup="true"
                  aria-expanded={openMenu === "programmes"}
                  aria-label={`${openMenu === "programmes" ? "Collapse" : "Expand"} Programmes mega menu`}
                  onClick={() => toggle("programmes")}
                  onKeyDown={(e) => onItemKeyDown(e, "programmes")}
                >
                  <ChevronDownIcon className={`nav-chevron${openMenu === "programmes" ? " open" : ""}`} />
                </button>
              </div>

            </div>

            {menuButton("research", "Research", "/research", section === "research", DocumentIcon)}

            <Link href="/partners" className={section === "partners" ? "active" : ""}><HeartIcon className="nav-icon-svg" />Partners</Link>
            <Link href="/news" className={section === "news" ? "active" : ""}><NewsIcon className="nav-icon-svg" />News</Link>
            <Link href="/contact" className={section === "contact" ? "cta active" : "cta"}><MailIcon className="nav-icon-svg" />Contact us</Link>
          </nav>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <CloseIcon className="menu-toggle-icon" /> : <MenuIcon className="menu-toggle-icon" />}
          </button>
        </div>
      </div>

      {openMenu === "programmes" && (
        <div className="mega-menu" onKeyDown={onPanelKeyDown} onMouseEnter={cancelHoverTimer}>
          <div className="wrap mega-inner">
            <div className="mega-grid">
              {programmeLinks.map((l) => (
                <Link href={l.href} key={l.href} className="mega-link" onClick={() => setOpenMenu(null)}>
                  <span className="menu-icon"><l.Icon className="menu-icon-svg" /></span>
                  <span>
                    <span className="dropdown-title">{l.title}</span>
                    <span className="dropdown-desc">{l.desc}</span>
                  </span>
                </Link>
              ))}
            </div>
            <a
              className="mega-feature"
              href="https://www.voluntaryprinciples.org/wp-content/uploads/2026/07/Usalama-Reformsn-Forum-Annual-Report-2025.pdf"
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpenMenu(null)}
            >
              <span className="mega-feature-kicker">Featured report · 2025</span>
              <span className="mega-feature-title">Annual Report to the Voluntary Principles Initiative</span>
              <span className="mega-feature-desc">
                Human rights work in extractive-sector security in western Kenya, the coast and Migori County.
              </span>
              <span className="mega-feature-more">Read the report (PDF) →</span>
            </a>
          </div>
        </div>
      )}

      {mobileOpen && (
        <div className="mobile-menu" id="mobile-menu">
          <nav aria-label="Mobile navigation">
            <Link href="/" className={`mobile-link${section === "home" ? " active" : ""}`} onClick={() => setMobileOpen(false)}><HomeIcon className="nav-icon-svg" />Home</Link>
            <MobileSection
              id="about"
              label="About"
              href="/about"
              active={section === "about"}
              open={mobileSection === "about"}
              onToggle={() => setMobileSection((c) => (c === "about" ? null : "about"))}
              links={aboutLinks}
              icon={PeopleIcon}
              onNavigate={() => setMobileOpen(false)}
            />
            <MobileSection
              id="programmes"
              label="Programmes"
              href="/programmes"
              active={section === "programmes"}
              open={mobileSection === "programmes"}
              onToggle={() => setMobileSection((c) => (c === "programmes" ? null : "programmes"))}
              links={programmeLinks}
              icon={LayersIcon}
              onNavigate={() => setMobileOpen(false)}
            />
            <MobileSection
              id="research"
              label="Research"
              href="/research"
              active={section === "research"}
              open={mobileSection === "research"}
              onToggle={() => setMobileSection((c) => (c === "research" ? null : "research"))}
              links={researchLinks}
              icon={DocumentIcon}
              onNavigate={() => setMobileOpen(false)}
            />
            <Link href="/partners" className={`mobile-link${section === "partners" ? " active" : ""}`} onClick={() => setMobileOpen(false)}><HeartIcon className="nav-icon-svg" />Partners</Link>
            <Link href="/news" className={`mobile-link${section === "news" ? " active" : ""}`} onClick={() => setMobileOpen(false)}><NewsIcon className="nav-icon-svg" />News</Link>
            <Link href="/contact" className={`mobile-link mobile-cta${section === "contact" ? " active" : ""}`} onClick={() => setMobileOpen(false)}><MailIcon className="nav-icon-svg" />Contact us</Link>
          </nav>
        </div>
      )}
    </header>
  );
}

function MobileSection({
  label,
  href,
  active,
  open,
  onToggle,
  links,
  icon: Icon,
  onNavigate,
}: {
  id: string;
  label: string;
  href: string;
  active: boolean;
  open: boolean;
  onToggle: () => void;
  links: { href: string; title: string; desc: string; Icon: NavIcon }[];
  icon: NavIcon;
  onNavigate: () => void;
}) {
  return (
    <div className="mobile-section">
      <div className="mobile-section-head">
        <Link href={href} className={`mobile-link${active ? " active" : ""}`} onClick={onNavigate}><Icon className="nav-icon-svg" />{label}</Link>
        <button
          type="button"
          className="mobile-accordion-btn"
          aria-expanded={open}
          aria-label={`${open ? "Collapse" : "Expand"} ${label} submenu`}
          onClick={onToggle}
        >
          <ChevronDownIcon className={`nav-chevron${open ? " open" : ""}`} />
        </button>
      </div>
      {open && (
        <div className="mobile-submenu">
          {links.map((l) => (
            <Link href={l.href} key={l.href} className="mobile-sub-link" onClick={onNavigate}>
              <l.Icon className="nav-icon-svg" />
              {l.title}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div>
          <Link href="/"><img src="/logo-white.png" alt="Usalama Reforms Forum" className="footer-logo" /></Link>
          <h4>Usalama Reforms Forum</h4>
          <p>
            Democratic policing for Kenya: our security, our agenda.
            A Kenyan public policy and research organisation working on
            security sector governance and reform in Kenya and East Africa.
          </p>
          <p>Nairobi, Kenya · <a href="mailto:info@usalamaforum.org">info@usalamaforum.org</a></p>
          <p className="footer-social">
            <span>Follow us</span>
            <a href="https://www.facebook.com/usalamaReforms" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://x.com/usalamaforum" target="_blank" rel="noreferrer">X</a>
            <a href="https://www.youtube.com/@usalamaforum" target="_blank" rel="noreferrer">YouTube</a>
          </p>
        </div>
        <div>
          <h4>Explore</h4>
          <p><Link href="/about">About Usalama</Link></p>
          <p><Link href="/programmes">Programmes</Link></p>
          <p><Link href="/partners">Partners</Link></p>
          <p><Link href="/research">Publications &amp; research</Link></p>
          <p><Link href="/news">News &amp; insights</Link></p>
        </div>
        <div>
          <h4>Frameworks</h4>
          <p>UN Guiding Principles on Business and Human Rights</p>
          <p>Montreux Document</p>
          <p>International Code of Conduct for Private Security Providers</p>
          <p>Voluntary Principles on Security and Human Rights</p>
          <p>Private Security Regulation Act, 2016</p>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="wrap">
          <span>© {new Date().getFullYear()} Usalama Reforms Forum. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
