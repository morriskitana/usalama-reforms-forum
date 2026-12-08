import Link from "next/link";
import HeroSlider from "../components/HeroSlider";
import {
  ChartIcon,
  CompassIcon,
  DocumentIcon,
  EyeIcon,
  LayersIcon,
  NewsIcon,
  PeopleIcon,
  PickIcon,
  ScaleIcon,
  ShieldIcon,
} from "../components/icons";

const programmes = [
  { href: "/programmes/police-reform", image: "/images/programmes/police-reform.webp", title: "Police reform & accountability", body: "Constitutional input, submissions on policing legislation, and the 2012–2015 Saferworld programme — the Forum's founding work.", Icon: ShieldIcon },
  { href: "/programmes/private-security", image: "/images/real/guard-gate.jpg", title: "Private security governance", body: "From the 2019 Baseline Study to the 2022 civil society guide and the 2023 round table on international frameworks.", Icon: ScaleIcon },
  { href: "/programmes/community-safety", image: "/images/slide-1.jpg", title: "Community safety", body: "The Community Safety Model: people-centred policing through Community Safety Forums in counties across Kenya.", Icon: PeopleIcon },
  { href: "/programmes/countering-violent-extremism", image: "/images/programmes/countering-violent-extremism.webp", title: "Countering violent extremism", body: "A 2016 pilot in Eastleigh, Garissa town and Kondele, building community resilience and an early-warning platform.", Icon: EyeIcon },
  { href: "/programmes/extractive-sectors", image: "/images/slide-3.jpg", title: "Human rights in extractive sectors", body: "Voluntary Principles work with communities, security providers and companies in western Kenya, the coast and Migori.", Icon: PickIcon },
  { href: "/programmes/crime-research", image: "/images/programmes/crime-research.webp", title: "Crime research & surveys", body: "Studies of police stations, the state of police reform, organised crime, and community perceptions of safety.", Icon: ChartIcon },
];

const stats = [
  { value: "2008", label: "Founded as a coalition" },
  { value: "2016", label: "Registered as an organisation" },
  { value: "13", label: "Community Safety Forums established" },
  { value: "6", label: "Programme strands" },
  { value: "12", label: "Publications & reports listed" },
];

const featuredPartners = [
  { name: "Geneva Centre for Security Sector Governance (DCAF)", role: "Funder & technical partner", logo: "/images/partners/dcaf.png", dark: true },
  { name: "International Code of Conduct Association (ICoCA)", role: "CSO member since September 2016", logo: "/images/partners/icoca.png", dark: true },
  { name: "Saferworld", role: "Founding member & programme partner", logo: "/images/partners/saferworld.png" },
  { name: "National Police Service (NPS)", role: "Partner", logo: "/images/partners/nps-kenya.png" },
  { name: "Independent Policing Oversight Authority (IPOA)", role: "Partner", logo: "/images/partners/ipoa-kenya.png" },
  { name: "Kenya National Commission on Human Rights (KNCHR)", role: "Partner", logo: "/images/partners/knchr.png", dark: true },
  { name: "Kenya Private Sector Alliance (KEPSA)", role: "Partner", logo: "/images/partners/kepsa.png", tall: true },
  { name: "United Nations Development Programme (UNDP)", role: "Funder, ESAP", logo: "/images/partners/undp.svg", tall: true },
];

export default function Home() {
  return (
    <>
      <HeroSlider />

      <section className="stats-strip" aria-label="Usalama Reforms Forum at a glance">
        <div className="wrap stats-inner">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="grid-2">
            <div className="card card-feature card-media">
              <span className="card-media-img"><img src="/images/kenya/nairobi-skyline.jpg" alt="" loading="lazy" /></span>
              <span className="card-body">
              <span className="card-icon"><CompassIcon className="card-icon-svg" /></span>
              <h2>Who we are</h2>
              <p>
                Usalama Reforms Forum is a Nairobi-based public policy and
                research organisation working on security sector governance
                and reform in Kenya and East Africa. Founded in 2008 as a
                coalition of civil society organisations, it consolidates
                civil society engagement in reform — and is not a security
                provider or a government agency.
              </p>
              <p style={{ marginTop: 12 }}>
                <Link href="/about" className="more">More about us →</Link>
              </p>
              </span>
            </div>
            <div className="card card-feature card-media">
              <span className="card-media-img"><img src="/images/kenya/parliament.jpg" alt="" loading="lazy" /></span>
              <span className="card-body">
              <span className="card-icon"><LayersIcon className="card-icon-svg" /></span>
              <h2>What we do</h2>
              <p>
                Research, policy submissions, community safety forums and
                advocacy — across police reform, private security governance,
                community safety, countering violent extremism, human rights
                in extractive sectors, and crime research.
              </p>
              <p style={{ marginTop: 12 }}>
                <Link href="/programmes" className="more">See our programmes →</Link>
              </p>
              </span>
            </div>
          </div>
          <div className="quote" style={{ marginTop: 20 }}>
            <p>“Reformed Kenyan security agencies serve the people and are accountable to them.”</p>
            <cite>— Vision of Usalama Reforms Forum</cite>
          </div>
        </div>
      </section>

      <section className="section section-alt" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-kicker"><span>01 · Our programmes</span></div>
          <h2>Six strands of work</h2>
          <p className="section-intro">
            Built over more than fifteen years — from constitutional
            submissions to community safety forums and research that feeds
            policy. The founding strand leads; the rest follow in number.
          </p>
          <div className="feature-row">
            <img src={programmes[0].image} alt="" loading="lazy" />
            <div>
              <span className="card-icon"><ShieldIcon className="card-icon-svg" /></span>
              <h3><Link href={programmes[0].href}>{programmes[0].title}</Link></h3>
              <p>{programmes[0].body}</p>
              <p style={{ marginTop: 12 }}>
                <Link href={programmes[0].href} className="more">Read more →</Link>
              </p>
            </div>
          </div>
          <div>
            {programmes.slice(1).map((p, i) => (
              <div className="num-row" key={p.href}>
                <span className="num-row-num">0{i + 1}</span>
                <img className="num-row-thumb" src={p.image} alt="" loading="lazy" />
                <div>
                  <span className="card-icon"><p.Icon className="card-icon-svg" /></span>
                  <h3><Link href={p.href}>{p.title}</Link></h3>
                  <p>{p.body}</p>
                  <Link href={p.href} className="more">Read more →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-kicker"><span>02 · How we work</span></div>
          <h2>Four ways in</h2>
          <p className="section-intro">
            Usalama is a coordination and campaigning space for Kenyan and
            international civil society actors interested in security sector
            and police reform — not a security provider itself.
          </p>
          <div>
            {[
              { n: "01", img: "/images/slide-1.jpg", Icon: PeopleIcon, title: "With communities", body: "Community policing programmes, community safety forums and engagement with police stations, community organisations and special interest groups." },
              { n: "02", img: "/images/kenya/kicc.jpg", Icon: ShieldIcon, title: "With institutions", body: "Engagement with the National Police Service, the National Police Service Commission, the Independent Policing Oversight Authority, the Internal Affairs Unit and other oversight and policy actors." },
              { n: "03", img: "/images/real/guard-gate.jpg", Icon: ScaleIcon, title: "With the private security sector", body: "Training, awareness and monitoring around international standards, and harmonising the training curriculum for Kenya's private security industry." },
              { n: "04", img: "/images/programmes/crime-research.webp", Icon: ChartIcon, title: "With evidence", body: "Research that feeds policy — from submissions on policing legislation to studies on the capacity of police stations to provide services." },
            ].map((r) => (
              <div className="num-row" key={r.n}>
                <span className="num-row-num">{r.n}</span>
                <img className="num-row-thumb" src={r.img} alt="" loading="lazy" />
                <div>
                  <span className="card-icon"><r.Icon className="card-icon-svg" /></span>
                  <h3>{r.title}</h3>
                  <p>{r.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt" id="research-hub">
        <div className="wrap">
          <div className="section-kicker"><span>03 · Research &amp; evidence</span></div>
          <h2>Research, Surveys &amp; Legislative Submissions</h2>
          <p className="section-intro">
            Evidence that feeds policy — reports, studies and briefs from the
            Forum&apos;s work. <Link href="/research">Browse the full library →</Link>
          </p>
          <div className="spotlight-grid">
            <div className="spotlight-card">
              <span className="spotlight-badge">Annual Report · VPI</span>
              <h3>Usalama Reforms Forum Annual Report to the Voluntary Principles Initiative</h3>
              <p>
                Key insights on community dialogues, digital human rights
                reporting, and responsible security practices across extractive
                zones in Kenya and East Africa. Submitted 10 April 2026,
                reporting period 2025.
              </p>
              <div className="btn-row">
                <a className="btn btn-primary" href="https://www.voluntaryprinciples.org/wp-content/uploads/2026/07/Usalama-Reformsn-Forum-Annual-Report-2025.pdf" target="_blank" rel="noreferrer">Download PDF</a>
                <Link href="/research" className="btn btn-ghost">Read summary</Link>
              </div>
            </div>
            <ul className="pub-list spotlight-list">
              <li>
                <span className="list-icon"><DocumentIcon className="card-icon-svg" /></span>
                <div>
                  <div className="pub-meta">March 2022 · Guide</div>
                  <h3>Private security governance challenges and the relevance of international norms and best practices: a guide for civil society and media, Kenya</h3>
                  <p><a href="https://www.privatesecurityobservatory.org/media/pdf/baseline-studies/2022-03-private-security-governance-challenges-kenya.pdf" target="_blank" rel="noreferrer">Download PDF →</a></p>
                </div>
              </li>
              <li>
                <span className="list-icon"><DocumentIcon className="card-icon-svg" /></span>
                <div>
                  <div className="pub-meta">2019 · Baseline study</div>
                  <h3>Baseline Study on the Private Security Industry in Kenya</h3>
                  <p>Challenges and implementation of the new regulatory framework — launched 15 May 2019 at Ngong Hills Hotel, Nairobi.</p>
                  <p style={{ marginTop: 10 }}><a href="https://www.privatesecurityobservatory.org/media/legacy/Baseline%20Study_Kenya.pdf" target="_blank" rel="noreferrer">Download PDF →</a></p>
                </div>
              </li>
              <li>
                <span className="list-icon"><DocumentIcon className="card-icon-svg" /></span>
                <div>
                  <div className="pub-meta">2014 · Research report</div>
                  <h3>“Communities and their Police Station”</h3>
                  <p>Study commissioned in 2012 with the National Police Service, on the state of police stations and the criminal justice system in Kenya. No public copy of the report was found.</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="btn-row" style={{ marginTop: 28 }}>
            <Link href="/research" className="btn btn-primary">All publications</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-kicker"><span>04 · Partners</span></div>
          <h2>Working with others</h2>
          <p className="section-intro">
            Usalama works through partnerships — with oversight bodies, government,
            the private sector and civil society across Kenya and East Africa.
          </p>
          <ul className="logo-grid">
            {featuredPartners.map((p) => (
              <li className="logo-card" key={p.name}>
                <div className={`logo-frame${p.dark ? " logo-dark" : ""}${p.tall ? " logo-tall" : ""}`}>
                  {p.logo ? (
                    <img src={p.logo} alt={`${p.name} logo`} loading="lazy" />
                  ) : (
                    <span className="logo-fallback-text">{p.name}</span>
                  )}
                </div>
                <div>
                  <div className="logo-name">{p.name}</div>
                  <p className="logo-role">{p.role}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="btn-row" style={{ marginTop: 28 }}>
            <Link href="/partners" className="btn" style={{ border: "1px solid var(--line)" }}>All partners, funders &amp; memberships</Link>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap">
          <div className="section-kicker"><span>05 · Newsroom</span></div>
          <h2>Latest Advocacy, Dialogues &amp; Statements</h2>
          <p className="section-intro">
            Public mentions of the Forum — press commentary and coalition
            statements, not the Forum&apos;s own blog. <Link href="/news">All updates →</Link>
          </p>
          <ul className="news-list">
            <li>
              <span className="list-icon"><NewsIcon className="card-icon-svg" /></span>
              <div>
              <div className="news-meta">10 September 2026 · Police Reforms Working Group–Kenya</div>
              <h3>Statement on forced business shutdowns for non-Kenyans</h3>
              <p>Usalama Reforms Forum is listed among the member organisations of the Police Reforms Working Group–Kenya in this press statement.</p>
              <p style={{ marginTop: 10 }}><a href="https://defenderscoalition.org/press/enforcing-forced-business-shutdowns-for-non-kenyans-without-clear-statutory-backing-or-transitional-guidelines-poses-severe-risks/" target="_blank" rel="noreferrer">Read the statement →</a></p>
              </div>
            </li>
            <li>
              <span className="list-icon"><NewsIcon className="card-icon-svg" /></span>
              <div>
              <div className="news-meta">February 2025 · The Standard</div>
              <h3>Kenyan officer killed in Haiti as mission faces huge challenges</h3>
              <p>Caleb Wanga of Usalama Reforms Forum is quoted on the challenges of the Haiti mission, beyond legal and logistical issues.</p>
              </div>
            </li>
            <li>
              <span className="list-icon"><NewsIcon className="card-icon-svg" /></span>
              <div>
              <div className="news-meta">13 September 2024 · The Standard</div>
              <h3>LSK vows to explore legal options if Masengeli defies court&apos;s jail order</h3>
              <p>Usalama Executive Director Caleb Wanga is quoted in coverage of the Masengeli court-order case.</p>
              <p style={{ marginTop: 10 }}><a href="https://www.standardmedia.co.ke/national/article/2001502724/lsk-vows-to-explore-legal-options-if-masengeli-defies-courts-jail-order" target="_blank" rel="noreferrer">Read the article →</a></p>
              </div>
            </li>
          </ul>
          <div className="btn-row" style={{ marginTop: 28 }}>
            <Link href="/news" className="btn btn-primary">All updates</Link>
            <Link href="/contact" className="btn" style={{ border: "1px solid var(--line)" }}>Get in touch</Link>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap cta-inner">
          <h2>Security reform works when citizens are part of it.</h2>
          <p>Explore the Forum&apos;s programmes and publications, or get in touch about working together.</p>
          <div className="btn-row">
            <Link href="/programmes" className="btn btn-primary">Explore programmes</Link>
            <Link href="/contact" className="btn btn-ghost">Get in touch</Link>
          </div>
        </div>
      </section>

      <div className="wrap">
        <div className="source-note">
          This site is a draft rebuild, built from public sources. The Forum
          should confirm its current leadership, programmes and contact details
          before a public launch. See the About page for sources.
        </div>
      </div>
    </>
  );
}
