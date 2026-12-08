import Link from "next/link";

const programmes = [
  { href: "/programmes/police-reform", title: "Police reform & accountability", body: "Constitutional input, submissions on policing legislation, and the 2012–2015 Saferworld programme — the Forum's founding work." },
  { href: "/programmes/private-security", title: "Private security governance", body: "From the 2019 Baseline Study to the 2022 civil society guide and the 2023 round table on international frameworks." },
  { href: "/programmes/community-safety", title: "Community safety", body: "The Community Safety Model: people-centred policing through Community Safety Forums in counties across Kenya." },
  { href: "/programmes/countering-violent-extremism", title: "Countering violent extremism", body: "A 2016 pilot in Eastleigh, Garissa town and Kondele, building community resilience and an early-warning platform." },
  { href: "/programmes/extractive-sectors", title: "Human rights in extractive sectors", body: "Voluntary Principles work with communities, security providers and companies in western Kenya, the coast and Migori." },
  { href: "/programmes/crime-research", title: "Crime research & surveys", body: "Studies of police stations, the state of police reform, organised crime, and community perceptions of safety." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <span className="eyebrow">Kenya · East Africa · Est. 2008</span>
          <h1>Democratic policing for Kenya: our security, our agenda.</h1>
          <p className="lede">
            Usalama Reforms Forum brings citizens, civil society and security
            institutions together so that security agencies serve the people —
            and are accountable to them.
          </p>
          <div className="btn-row">
            <Link href="/about" className="btn btn-primary">Who we are</Link>
            <Link href="/programmes" className="btn btn-ghost">What we work on</Link>
          </div>
          <div className="hero-meta">
            <div><strong>2008</strong>Founded as a coalition</div>
            <div><strong>2016</strong>Registered as an organisation</div>
            <div><strong>Nairobi</strong>Based in Kenya, working regionally</div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="quote">
            <p>“Reformed Kenyan security agencies serve the people and are accountable to them.”</p>
            <cite>— Vision of Usalama Reforms Forum</cite>
          </div>
        </div>
      </section>

      <section className="section section-alt" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2>Our programmes</h2>
          <p className="section-intro">
            Six strands of work, built over more than fifteen years — from
            constitutional submissions to community safety forums and research
            that feeds policy.
          </p>
          <div className="grid-3">
            {programmes.map((p) => (
              <Link href={p.href} className="card card-link" key={p.href}>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
                <span className="more">Read more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>How we work</h2>
          <p className="section-intro">
            Usalama is a coordination and campaigning space for Kenyan and
            international civil society actors interested in security sector
            and police reform — not a security provider itself.
          </p>
          <div className="grid-2">
            <div className="card">
              <h3>With communities</h3>
              <p>Community policing programmes, community safety forums and engagement with police stations, community organisations and special interest groups.</p>
            </div>
            <div className="card">
              <h3>With institutions</h3>
              <p>Engagement with the National Police Service, the National Police Service Commission, the Independent Policing Oversight Authority, the Internal Affairs Unit and other oversight and policy actors.</p>
            </div>
            <div className="card">
              <h3>With the private security sector</h3>
              <p>Training, awareness and monitoring around international standards, and harmonising the training curriculum for Kenya&apos;s private security industry.</p>
            </div>
            <div className="card">
              <h3>With evidence</h3>
              <p>Research that feeds policy — from submissions on policing legislation to studies on the capacity of police stations to provide services.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap">
          <h2>Latest publications</h2>
          <p className="section-intro">
            Reports and studies from the Forum&apos;s work, hosted by the
            organisations that published them.
          </p>
          <ul className="pub-list">
            <li>
              <div className="pub-meta">2025 · Voluntary Principles Initiative</div>
              <h3>Annual Report to the Voluntary Principles on Security and Human Rights Initiative — 2025</h3>
              <p>Community engagement in resource-rich regions, capacity building for security actors, and advocacy on violations from mining sites in western Kenya.</p>
              <p style={{ marginTop: 10 }}><a href="https://www.voluntaryprinciples.org/wp-content/uploads/2026/07/Usalama-Reformsn-Forum-Annual-Report-2025.pdf" target="_blank" rel="noreferrer">Read the report (PDF) →</a></p>
            </li>
            <li>
              <div className="pub-meta">March 2022 · Usalama, DCAF &amp; Private Security Governance Observatory</div>
              <h3>Private security governance challenges and the relevance of international norms and best practices: a guide for civil society and media, Kenya</h3>
              <p>A 76-page guide for civil society and media on private security governance, with an accompanying online course.</p>
              <p style={{ marginTop: 10 }}><a href="https://www.privatesecurityobservatory.org/media/pdf/baseline-studies/2022-03-private-security-governance-challenges-kenya.pdf" target="_blank" rel="noreferrer">Read the guide (PDF) →</a></p>
            </li>
            <li>
              <div className="pub-meta">2019 · Usalama Reforms Forum</div>
              <h3>Baseline Study on the Private Security Industry in Kenya</h3>
              <p>Challenges and implementation of the new regulatory framework — launched 15 May 2019 at Ngong Hills Hotel, Nairobi.</p>
              <p style={{ marginTop: 10 }}><a href="https://www.privatesecurityobservatory.org/media/legacy/Baseline%20Study_Kenya.pdf" target="_blank" rel="noreferrer">Read the study (PDF) →</a></p>
            </li>
          </ul>
          <div className="btn-row" style={{ marginTop: 28 }}>
            <Link href="/research" className="btn btn-primary">All publications</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Working with others</h2>
          <p className="section-intro">
            Usalama works through partnerships — with oversight bodies, government,
            the private sector and civil society across Kenya and East Africa.
          </p>
          <ul className="badge-list">
            <li>Geneva Centre for Security Sector Governance (DCAF)<span>Funder &amp; technical partner</span></li>
            <li>International Code of Conduct Association (ICoCA)<span>CSO member since September 2016</span></li>
            <li>Saferworld<span>Founding member &amp; programme partner</span></li>
            <li>National Police Service (NPS)<span>Partner</span></li>
            <li>Independent Policing Oversight Authority (IPOA)<span>Partner</span></li>
            <li>Kenya National Commission on Human Rights (KNCHR)<span>Partner</span></li>
            <li>Kenya Private Sector Alliance (KEPSA)<span>Partner</span></li>
            <li>United Nations Development Programme (UNDP)<span>Funder, ESAP</span></li>
          </ul>
          <div className="btn-row" style={{ marginTop: 28 }}>
            <Link href="/partners" className="btn" style={{ border: "1px solid var(--line)" }}>All partners, funders &amp; memberships</Link>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap">
          <h2>In the news</h2>
          <p className="section-intro">
            Public mentions of the Forum — press commentary and coalition
            statements, not the Forum&apos;s own blog.
          </p>
          <ul className="news-list">
            <li>
              <div className="news-meta">10 September 2026 · Police Reforms Working Group–Kenya</div>
              <h3>Statement on forced business shutdowns for non-Kenyans</h3>
              <p>Usalama Reforms Forum is listed among the member organisations of the Police Reforms Working Group–Kenya in this press statement.</p>
              <p style={{ marginTop: 10 }}><a href="https://defenderscoalition.org/press/enforcing-forced-business-shutdowns-for-non-kenyans-without-clear-statutory-backing-or-transitional-guidelines-poses-severe-risks/" target="_blank" rel="noreferrer">Read the statement →</a></p>
            </li>
            <li>
              <div className="news-meta">February 2025 · The Standard</div>
              <h3>Kenyan officer killed in Haiti as mission faces huge challenges</h3>
              <p>Caleb Wanga of Usalama Reforms Forum is quoted on the challenges of the Haiti mission, beyond legal and logistical issues.</p>
            </li>
            <li>
              <div className="news-meta">13 September 2024 · The Standard</div>
              <h3>LSK vows to explore legal options if Masengeli defies court&apos;s jail order</h3>
              <p>Usalama Executive Director Caleb Wanga is quoted in coverage of the Masengeli court-order case.</p>
              <p style={{ marginTop: 10 }}><a href="https://www.standardmedia.co.ke/national/article/2001502724/lsk-vows-to-explore-legal-options-if-masengeli-defies-courts-jail-order" target="_blank" rel="noreferrer">Read the article →</a></p>
            </li>
          </ul>
          <div className="btn-row" style={{ marginTop: 28 }}>
            <Link href="/news" className="btn btn-primary">All news &amp; insights</Link>
            <Link href="/contact" className="btn" style={{ border: "1px solid var(--line)" }}>Get in touch</Link>
          </div>
          <div className="source-note">
            This site is a draft rebuild, built from public sources. The Forum
            should confirm its current leadership, programmes and contact details
            before a public launch. See the About page for sources.
          </div>
        </div>
      </section>
    </>
  );
}
