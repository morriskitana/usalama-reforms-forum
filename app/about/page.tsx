import Link from "next/link";

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap page-hero-inner">
          <h1>About Usalama</h1>
          <p>A Kenyan public policy and research organisation consolidating civil society engagement in security sector governance and reform.</p>
        </div>
      </section>
      <section className="section" id="who-we-are">
        <div className="wrap">
          <h2>Who we are</h2>
          <p className="section-intro">
            Usalama Reforms Forum is a Nairobi-based public policy and research
            organisation working on security sector governance and reform in
            Kenya and East Africa. Founded in 2008 as a coalition of civil
            society organisations, it consolidates civil society engagement in
            reform — bringing citizens, civil society and security institutions
            together so that security agencies serve the people and are
            accountable to them.
          </p>
          <h2>What we do</h2>
          <p className="section-intro">
            Research, policy submissions, community safety forums and advocacy
            across six strands of work:
          </p>
          <div className="grid-3">
            <Link href="/programmes/police-reform" className="card card-link"><h3>Police reform &amp; accountability</h3><p>Constitutional input, submissions on policing legislation, and the 2012–2015 programme with Saferworld.</p><span className="more">Read more →</span></Link>
            <Link href="/programmes/private-security" className="card card-link"><h3>Private security governance</h3><p>Research and advocacy for a regulated private security industry, from the 2019 Baseline Study to the 2022 guide.</p><span className="more">Read more →</span></Link>
            <Link href="/programmes/community-safety" className="card card-link"><h3>Community safety</h3><p>The Community Safety Model: people-centred policing through Community Safety Forums.</p><span className="more">Read more →</span></Link>
            <Link href="/programmes/countering-violent-extremism" className="card card-link"><h3>Countering violent extremism</h3><p>The 2016 pilot in Eastleigh, Garissa town and Kondele, building community resilience.</p><span className="more">Read more →</span></Link>
            <Link href="/programmes/extractive-sectors" className="card card-link"><h3>Human rights in extractive sectors</h3><p>Voluntary Principles work with communities, security providers and companies.</p><span className="more">Read more →</span></Link>
            <Link href="/programmes/crime-research" className="card card-link"><h3>Crime research &amp; surveys</h3><p>Studies of police stations, the state of police reform and organised crime.</p><span className="more">Read more →</span></Link>
          </div>
        </div>
      </section>
      <section className="section section-alt" id="our-history">
        <div className="wrap">
          <h2>Our story</h2>
          <p className="section-intro">
            Usalama Reforms Forum was founded in 2008 as a coalition of civil
            society organisations working together to provide input into
            Kenya&apos;s new constitution, enacted in 2010 — consolidating public
            views to be included in it. It was later registered as an
            organisation in 2016. Saferworld is a founding member of the Forum,
            and the Open Society Foundations described it in 2014 as a coalition
            of fourteen Kenyan non-governmental groups.
          </p>
          <ul className="timeline">
            <li><strong>2008 — Founded as a coalition</strong><p>Local, national and international organisations come together around security sector reform and the constitutional process.</p></li>
            <li><strong>2010 — A new constitution</strong><p>Public views consolidated by the coalition feed into the constitution enacted in 2010, reshaping the basis for security sector reform. Usalama begins engaging on private security governance the same year.</p></li>
            <li><strong>2012–2015 — Saferworld programme</strong><p>“Institutionalising Comprehensive Police Reforms in Kenya”, a three-year programme with Saferworld, establishes 13 Community Safety Forums across the country.</p></li>
            <li><strong>2016 — Registered, and a new private security law</strong><p>Usalama is registered as an organisation. The Private Security Regulation Act is adopted the same year, after Usalama mobilised public participation in developing the legislation. Usalama becomes a civil society member of ICoCA in September 2016.</p></li>
            <li><strong>2019 — Baseline Study</strong><p>The Baseline Study on the Private Security Industry in Kenya is published with DCAF support and launched on 15 May 2019 at Ngong Hills Hotel, Nairobi.</p></li>
            <li><strong>2022 — Civil society guide</strong><p>“Private security governance challenges and the relevance of international norms and best practices: a guide for civil society and media, Kenya” is published in March 2022 with DCAF and the Private Security Governance Observatory.</p></li>
            <li><strong>2023 — Round table</strong><p>On 28 February 2023 Usalama and ICoCA hold a round table in Nairobi on international frameworks for private security governance, with 20 participants.</p></li>
            <li><strong>2025 — Voluntary Principles report</strong><p>Usalama submits its annual report to the Voluntary Principles Initiative for 2025, covering human rights work in extractive-sector security in western Kenya, the coast and Migori County.</p></li>
            <li><strong>Today — Kenya and East Africa</strong><p>Based in Nairobi, Usalama works nationally and in counties, with communities as key pillars of engagement, and across the East African region.</p></li>
          </ul>

          <h2 style={{ marginTop: 48 }} id="vision-mission-values">Vision, mission and values</h2>
          <p>
            The vision, mission and values below are from the Forum&apos;s profile
            on the Grassroots Justice Network, which it joined in August 2020 —
            the only public source found stating them verbatim. The wording may
            date from the early coalition era.
          </p>
          <div className="grid-3">
            <div className="card"><h3>Vision</h3><p>Reformed Kenyan security agencies serve the people and are accountable to them.</p></div>
            <div className="card"><h3>Mission</h3><p>Ensure citizens&apos; participation in security sector reform and its implementation.</p></div>
            <div className="card"><h3>Values</h3><p>A citizen-centred approach is at the heart of democratic policing; civil society must have a role in security sector reform; human security is a human right.</p></div>
          </div>
          <p style={{ marginTop: 20 }}>
            The full values list also includes: community engagement and
            participation in policing; open dialogue and information on security
            agencies; building partnerships with all stakeholders; and mutual
            accountability and transparency in governance in public and private
            security.
          </p>

          <h2 style={{ marginTop: 48 }} id="leadership">Leadership</h2>
          <p>
            <strong>Caleb Wanga — National Coordinator.</strong> That is the
            title the organisation itself uses: ICoCA profiles in 2020 and 2023
            name him National Coordinator, and he signed the Forum&apos;s most
            recent public report, the Voluntary Principles annual report for
            2025, submitted on 10 April 2026. He was also listed as National
            Coordinator for a speaker event on 11 April 2026.
          </p>
          <div className="note-box">
            <p><strong>A note on titles:</strong> Kenyan press also calls Caleb
            Wanga Executive Director — for example <em>The Standard</em> in 2023
            and on 13 September 2024 — and in 2023 called him the Forum&apos;s
            founder. This site uses “National Coordinator”, the title used in the
            organisation&apos;s own documents; the Forum should confirm its
            current formal title.</p>
          </div>
          <p>
            Wanga is also founder and Secretary of Democracy Without Borders–Kenya.
            According to his Democracy Without Borders profile, he holds a BA in
            International Relations, has 24 years of experience with peace and
            security programmes in Kenya and the Eastern Africa region, and is a
            World Bank-trained security analyst and community mobiliser.
          </p>
          <p>
            <strong>Size:</strong> ICoCA&apos;s 2023 profile describes “a dedicated
            team of four officers and collaborations with various partners and
            volunteers across different communities”. That is a 2023 figure and
            is not presented here as current.
          </p>
          <p>
            <strong>Earlier leadership (historical, not current):</strong> in
            2011 the Forum&apos;s chair was Peter Kariuki, with Jacob Atiang on the
            secretariat and Philip Onguje as coordinator — the surname is spelled
            “Ochieng” in a Saferworld source, a spelling difference that has not
            been resolved. In 2015 Linda Omanya was Coordinator of the Usalama
            Forum.
          </p>
          <p>
            No board members, deputy, programme staff or secretariat list was
            found for 2024–2026, and no registration number or legal form for the
            organisation was found in any public source. Those details need
            confirmation from the Forum.
          </p>

          <h2 style={{ marginTop: 48 }} id="what-we-are-not">What the Forum is not</h2>
          <p>
            The name <em>Usalama</em> is Swahili for safety or security, and
            several unrelated initiatives share the word. Usalama Reforms Forum
            is none of these:
          </p>
          <ul>
            <li><strong>Not “Operation Usalama Watch” (2014)</strong> — a police counter-terrorism operation in Eastleigh, Nairobi. The Forum is a civil-society reform advocate; it did not run the operation. (Capital FM in 2014 also called the Forum “Usalama Watch Forum” — that appears to be press error, not a real name.)</li>
            <li><strong>Not “Jukwaa la Usalama”</strong> — the government&apos;s nationwide town-hall security forums run by the Ministry of Interior and National Administration in 2025. That is a state programme, not the NGO.</li>
            <li><strong>Not the “Usalama Awards” (2026)</strong> — an awards scheme run by ICSSPK. No connection to the Forum was found. The Forum&apos;s own awards link is the older Outstanding Police Service Awards (OPSA) steering committee.</li>
            <li><strong>Not a private security company, and not a government agency.</strong> The Forum works with the National Police Service, the National Police Service Commission, IPOA and private security providers, and monitors and advocates on them. It does not provide guarding services and is not part of the police or the Private Security Regulatory Authority.</li>
            <li><strong>“Usalama Foundation” — unresolved.</strong> <em>The Standard</em> (2023–24) and the Altus Global Report (2012) use the name “Usalama Foundation” for what appears to be the same work, but no source states explicitly that it is the same organisation as Usalama Reforms Forum. The two names are not merged on this site.</li>
          </ul>

          <h2 style={{ marginTop: 48 }}>Sources</h2>
          <ul>
            <li><a href="https://icoca.ch/2020/01/07/pillar-profile-usalama-reforms-forum-kenya/" target="_blank" rel="noreferrer">ICoCA — “USALAMA REFORMS FORUM, KENYA” (7 January 2020)</a></li>
            <li><a href="https://icoca.ch/2023/06/01/usalama-reforms-forum-cso-profile/" target="_blank" rel="noreferrer">ICoCA — “USALAMA REFORMS FORUM – CSO PROFILE” (1 June 2023)</a></li>
            <li><a href="https://grassrootsjusticenetwork.org/connect/organization/usalama-reforms-forum/" target="_blank" rel="noreferrer">Grassroots Justice Network — Usalama Reforms Forum profile (vision, mission, values; joined August 2020)</a></li>
            <li><a href="https://www.privatesecurityobservatory.org/about/members/usalama-reforms-forum.html" target="_blank" rel="noreferrer">Private Security Governance Observatory — member profile (8 November 2023)</a></li>
            <li><a href="https://www.voluntaryprinciples.org/wp-content/uploads/2026/07/Usalama-Reformsn-Forum-Annual-Report-2025.pdf" target="_blank" rel="noreferrer">Voluntary Principles Initiative — Usalama Reforms Forum Annual Report 2025 (PDF, submitted 10 April 2026)</a></li>
            <li><a href="https://www.democracywithoutborders.org/team_member/caleb-wanga/" target="_blank" rel="noreferrer">Democracy Without Borders — Caleb Wanga profile</a></li>
            <li><a href="https://rsr.akvo.org/organisation/2441/" target="_blank" rel="noreferrer">Akvo RSR — Usalama organisation listing</a></li>
          </ul>
          <div className="source-note">
            This site is a draft rebuild: the Forum should confirm current
            leadership, programmes and contact details before a public launch.
            Leadership, address and phone details differ between older and newer
            sources; where they conflict, this site dates the claim or leaves it out.
          </div>
        </div>
      </section>
    </>
  );
}
