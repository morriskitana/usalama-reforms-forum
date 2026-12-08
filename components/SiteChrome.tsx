import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="brand" aria-label="Usalama Reforms Forum — home">
          <img src="/logo.webp" alt="The Usalama Reforms Forum" className="brand-logo" />
        </Link>
        <nav className="nav" aria-label="Main navigation">
          <Link href="/about">About</Link>
          <Link href="/programmes">Programmes</Link>
          <Link href="/partners">Partners</Link>
          <Link href="/research">Publications</Link>
          <Link href="/news">News</Link>
          <Link href="/contact" className="cta">Contact us</Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div>
          <h4>Usalama Reforms Forum</h4>
          <p>
            Democratic policing for Kenya: our security, our agenda.
            A Kenyan public policy and research organisation working on
            security sector governance and reform in Kenya and East Africa.
          </p>
          <p>Nairobi, Kenya · <a href="mailto:info@usalamaforum.org">info@usalamaforum.org</a></p>
        </div>
        <div>
          <h4>Explore</h4>
          <p><Link href="/about">About Usalama</Link></p>
          <p><Link href="/programmes">Programmes</Link></p>
          <p><Link href="/partners">Partners, funders &amp; memberships</Link></p>
          <p><Link href="/research">Publications &amp; research</Link></p>
          <p><Link href="/news">News &amp; insights</Link></p>
          <p><Link href="/contact">Contact us</Link></p>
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
          <span>Draft rebuild — see About page sources.</span>
        </div>
      </div>
    </footer>
  );
}
