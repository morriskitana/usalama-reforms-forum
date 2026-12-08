type Org = {
  name: string;
  detail: string;
  logo?: string;
  dark?: boolean;
  tall?: boolean;
};

function LogoCard({ org }: { org: Org }) {
  return (
    <li className="logo-card">
      <div className={`logo-frame${org.dark ? " logo-dark" : ""}${org.tall ? " logo-tall" : ""}`}>
        {org.logo ? (
          <img src={org.logo} alt={`${org.name} logo`} loading="lazy" />
        ) : (
          <span className="logo-fallback-text">{org.name}</span>
        )}
      </div>
      <div>
        <div className="logo-name">{org.name}</div>
        <p className="logo-role">{org.detail}</p>
      </div>
    </li>
  );
}

const funders: Org[] = [
  {
    name: "Geneva Centre for Security Sector Governance (DCAF)",
    detail:
      "Financial support and technical input for the 2019 Baseline Study; co-implementer and funder of the 2021–22 civil-society and media oversight project and the March 2022 guide; support for the 2019 African Private Security Conference",
    logo: "/images/partners/dcaf.png",
    dark: true,
  },
  {
    name: "UK Government — Conflict, Stabilization and Security Fund (CSSF), via DAI Europe (BRICS programme)",
    detail:
      "Countering violent extremism pilot, January–August 2016 (Eastleigh, Garissa, Kondele)",
    logo: "/images/partners/uk-government.svg",
  },
  {
    name: "UK Government — via DCAF SHRIM (Security and Human Rights Implementation Mechanism)",
    detail:
      "“Strengthening Civil Society and Media Oversight of Private Security in Kenya”, January–March 2021 and September 2021–March 2022; guide and online course",
  },
  {
    name: "United Nations Development Programme (UNDP)",
    detail:
      "Support for the Election Security Arrangement Programme (ESAP) with the National Police Service, Usalama and Saferworld",
    logo: "/images/partners/undp.svg",
    tall: true,
  },
  {
    name: "Open Society Initiative for Eastern Africa (OSIEA) / Open Society Foundations — Crime and Violence Prevention Initiative",
    detail:
      "Partnering with Usalama in four communities (Kirinyaga, Mtwapa, Kisii, Eastleigh) — described as “partnering” and “supporting efforts”. Whether this was a grant to Usalama is not stated explicitly in the sources.",
    logo: "/images/partners/osiea.svg",
  },
  {
    name: "International Code of Conduct Association (ICoCA)",
    detail:
      "Support for the 2019 African Private Security Conference, the 2020 regional mapping, and the 2023 round table",
    logo: "/images/partners/icoca.png",
    dark: true,
  },
];

const partners: Org[] = [
  {
    name: "National Police Service (NPS)",
    detail:
      "Partner in the 2012 police-stations study; Election Security Arrangement Programme; Community Safety Forums",
    logo: "/images/partners/nps-kenya.png",
  },
  {
    name: "National Police Service Commission (NPSC)",
    detail: "Partner",
    logo: "/images/partners/npsc-kenya.png",
  },
  {
    name: "Independent Policing Oversight Authority (IPOA)",
    detail: "Partner",
    logo: "/images/partners/ipoa-kenya.png",
  },
  { name: "NPS Internal Affairs Unit (IAU)", detail: "Partner" },
  {
    name: "Kenya National Commission on Human Rights (KNCHR)",
    detail:
      "Partner; co-host of the 2011 Police Recruitment Watch Centre launch",
    logo: "/images/partners/knchr.png",
    dark: true,
  },
  {
    name: "Commission for the Implementation of the Constitution (CIC)",
    detail:
      "Partner for submissions and the Police Recruitment Watch Centre (2011)",
  },
  { name: "Kenya Private Sector Alliance (KEPSA)", detail: "Partner; attended the April 2022 guide launch" },
  { name: "Police Reforms Working Group–Kenya (PRWG-K)", detail: "Member and partner" },
  {
    name: "National Crime Research Centre (NCRC)",
    detail:
      "Close ally; participated in the CVE pilot report launch and 31 March 2016 round table",
    logo: "/images/partners/ncrc-kenya.png",
  },
  {
    name: "Fight for Peace International",
    detail: "Strategic partner",
    logo: "/images/partners/fight-for-peace.png",
  },
  {
    name: "Centre for Research and Innovations in East Africa (CRI-EA)",
    detail:
      "Monitoring, evaluation and learning technical partner, CVE pilot 2016",
  },
  {
    name: "Embassy of Switzerland in Nairobi",
    detail: "Collaborator on the 28 February 2023 round table",
    logo: "/images/partners/switzerland.svg",
  },
  {
    name: "Democracy Without Borders (Kenya / international)",
    detail: "Strategic partner named in the Voluntary Principles 2025 report",
    logo: "/images/partners/democracy-without-borders.svg",
  },
  {
    name: "Saferworld",
    detail: "Founding member of the Forum; programme partner 2012–2015 and earlier",
    logo: "/images/partners/saferworld.png",
  },
  {
    name: "Private security providers and industry associations in Kenya",
    detail: "Partners",
  },
];

const memberships: Org[] = [
  {
    name: "International Code of Conduct Association (ICoCA)",
    detail: "CSO member since September 2016",
    logo: "/images/partners/icoca.png",
    dark: true,
  },
  {
    name: "African Private Security Governance Observatory",
    detail: "Member; also on the Anglophone Steering Committee",
    logo: "/images/partners/psg-observatory.png",
  },
  {
    name: "Africa Coalition for Corporate Accountability (ACCA)",
    detail: "Member",
    logo: "/images/partners/acca.png",
  },
  {
    name: "Outstanding Police Service Awards (OPSA) Steering Committee",
    detail:
      "Member — the older police awards scheme, not the 2026 “Usalama Awards”",
  },
  {
    name: "Voluntary Principles Initiative (VPI)",
    detail:
      "NGO participant — full membership recommended in 2024; exact current status unconfirmed",
    logo: "/images/partners/vpi.png",
  },
  {
    name: "Grassroots Justice Network",
    detail: "Member since August 2020",
    logo: "/images/partners/grassroots-justice-network.png",
  },
  {
    name: "Ethical Trading Initiative (ETI)",
    detail: "Member",
    logo: "/images/partners/eti.svg",
  },
];

export default function Partners() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap page-hero-inner">
          <h1>Partners, funders &amp; memberships</h1>
          <p>Usalama works through partnerships — but a partner is not automatically a donor. Only the funders below are explicitly described as providing financial support.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="note-box">
            <p><strong>About logos:</strong> the logos below are the
            organisations&apos; own official marks, taken from their official
            websites or Wikimedia Commons (sources listed in the site README).
            A few organisations have no standalone logo — those are shown as
            text badges with their full name. Logos remain the property of
            their owners.</p>
          </div>

          <h2>Funders — financial support stated explicitly</h2>
          <ul className="logo-grid">
            {funders.map((org) => (
              <LogoCard key={org.name} org={org} />
            ))}
          </ul>

          <h2 style={{ marginTop: 48 }}>Partners</h2>
          <p className="section-intro">
            Organisations named as partners in public profiles, reports and
            project pages. They are not presented here as donors.
          </p>
          <ul className="logo-grid">
            {partners.map((org) => (
              <LogoCard key={org.name} org={org} />
            ))}
          </ul>

          <h2 style={{ marginTop: 48 }}>Memberships &amp; networks</h2>
          <p className="section-intro">
            Memberships are not the same as donor relationships.
          </p>
          <ul className="logo-grid">
            {memberships.map((org) => (
              <LogoCard key={org.name} org={org} />
            ))}
          </ul>
          <div className="source-note">
            <strong>Sources:</strong> ICoCA CSO profile (2023); Private Security
            Governance Observatory member profile (2023); Baseline Study on the
            Private Security Industry in Kenya (2019); DCAF SHRIM Annual Report
            2022; CRI-EA portfolio page; Green Advocates 2024 Annual Report.
            No grant amounts, no donor list for 2023–2026, and no audited
            accounts were found in public sources.
          </div>
        </div>
      </section>
    </>
  );
}
