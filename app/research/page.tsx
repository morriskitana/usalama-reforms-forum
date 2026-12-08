const items: {
  year: string;
  title: string;
  body: string;
  link?: string;
  label?: string;
  noLinkNote?: string;
}[] = [
  {
    year: "2014",
    title: "“Communities and their Police Station”",
    body: "Study commissioned in 2012 with the National Police Service; report published in 2014, on the state of police stations and the criminal justice system in Kenya.",
    noLinkNote: "No public copy of the report was found.",
  },
  {
    year: "2014",
    title: "Status of police reforms in Kenya (report)",
    body: "At least 60 percent of proposed changes had been implemented in the National Police Service, but only 15 percent of reforms implemented so far had shown significant impact in communities; public confidence had dropped to 36 percent. No formal title for this report was found.",
    link: "https://capitalfm.africa/police-reforms-on-course-but-effects-not-felt/",
    label: "Read the Capital FM coverage (27 May 2014)",
  },
  {
    year: "December 2014",
    title: "Organised crime report",
    body: "Released in Nairobi on 18 December 2014. Around 800,000 Kenyans reported as victims of organised crime per year; 120 organised criminal groups and 7,000 criminals. The report's formal title was not found.",
    link: "https://www.standardmedia.co.ke/counties/article/2000145224/intelligence-failures-fuel-insecurity",
    label: "Read the Standard coverage (19 December 2014)",
  },
  {
    year: "10 February 2015",
    title: "Joint response to the Commission for the Implementation of the Constitution on the National Police Service Proposed Regulations",
    body: "Saferworld and Usalama Forum — a submission on 11 draft regulations, based on work with police and the public in 13 communities.",
    link: "https://www.saferworld-global.org/resources/publications/883-joint-response-to-the-commission-for-the-implementation-of-the-constitution-on-the-national-police-service-proposed-regulations",
    label: "Read on Saferworld",
  },
  {
    year: "9 June 2015",
    title: "“Institutionalising police reforms in Kenya: lessons from 2012–2015”",
    body: "Saferworld and Usalama briefing on the three-year programme. Authors: Esther Njuguna, James Ndung'u, Kathryn Achilles.",
    link: "https://www.saferworld-global.org/resources/publications/905-institutionalising-police-reforms-in-kenya-lessons-from-2012-2015",
    label: "Read on Saferworld",
  },
  {
    year: "18 June 2015",
    title: "“A decade of police reforms and the future of policing in Kenya”",
    body: "Saferworld and Usalama. Authors include Charles Otieno, Linda Omanya and Jacob Atiang.",
    link: "https://www.saferworld-global.org/resources/publications/908-a-decade-of-police-reforms-and-the-future-of-policing-in-kenya",
    label: "Read on Saferworld",
  },
  {
    year: "2016",
    title: "“Strengthening Institutional Engagement and Countering Violent Extremism in Kenya — Pilot Project” (report)",
    body: "Report on the January–August 2016 pilot in Eastleigh, Garissa town and Kondele. Its launch and a round table with development partners were noted by the National Crime Research Centre on 31 March 2016.",
    noLinkNote: "No public copy of the report was found.",
  },
  {
    year: "2019",
    title: "Baseline Study on the Private Security Industry in Kenya: Challenges and Implementation of the New Regulatory Framework",
    body: "Usalama Reforms Forum, 76 pages, with DCAF financial support and technical input. Launched 15 May 2019 at Ngong Hills Hotel, Nairobi.",
    link: "https://www.privatesecurityobservatory.org/media/legacy/Baseline%20Study_Kenya.pdf",
    label: "Read the study (PDF)",
  },
  {
    year: "March 2022",
    title: "“Private security governance challenges and the relevance of international norms and best practices: a guide for civil society and media, Kenya”",
    body: "Usalama Reforms Forum, DCAF and the Private Security Governance Observatory, 76 pages, with an accompanying online course. Launched 1 April 2022.",
    link: "https://www.privatesecurityobservatory.org/media/pdf/baseline-studies/2022-03-private-security-governance-challenges-kenya.pdf",
    label: "Read the guide (PDF)",
  },
  {
    year: "July 2022",
    title: "“Resolutions for Good Private Security Governance during 2022 elections in Kenya”",
    body: "Usalama Reforms Forum and DCAF, one page.",
    link: "https://www.privatesecurityobservatory.org/resources-and-publications/baseline-studies.html",
    label: "Via the Observatory baseline-studies index",
  },
  {
    year: "6 March 2023",
    title: "“Promoting the Private Security Industry International Standards in Kenya” — Kenya Mission Report",
    body: "Usalama and ICoCA — report of the round table on international frameworks on private security governance, Nairobi, 28 February 2023. Updated 4 April 2024.",
    link: "https://icoca.ch/2023/03/06/kenya-mission-report/",
    label: "Read on ICoCA",
  },
  {
    year: "Submitted 10 April 2026",
    title: "USALAMA REFORMS FORUM (URF) Annual Report to the Voluntary Principles on Security and Human Rights Initiative (VPI) — Reporting Period: 2025",
    body: "Submitted by Caleb Wanga. Community engagement in resource-rich regions, capacity building for security actors, and policy advocacy to align national frameworks with international human rights standards.",
    link: "https://www.voluntaryprinciples.org/wp-content/uploads/2026/07/Usalama-Reformsn-Forum-Annual-Report-2025.pdf",
    label: "Read the report (PDF)",
  },
];

const profiles = [
  { label: "ICoCA — Usalama Reforms Forum, Kenya (7 January 2020)", href: "https://icoca.ch/2020/01/07/pillar-profile-usalama-reforms-forum-kenya/" },
  { label: "ICoCA — Usalama Reforms Forum CSO Profile (1 June 2023)", href: "https://icoca.ch/2023/06/01/usalama-reforms-forum-cso-profile/" },
  { label: "Grassroots Justice Network — Usalama Reforms Forum profile (joined August 2020)", href: "https://grassrootsjusticenetwork.org/connect/organization/usalama-reforms-forum/" },
  { label: "Private Security Governance Observatory — member profile (8 November 2023)", href: "https://www.privatesecurityobservatory.org/about/members/usalama-reforms-forum.html" },
  { label: "Akvo RSR — Usalama organisation listing", href: "http://rsr.akvo.org/en/organisation/2441/" },
  { label: "DCAF SHRIM Annual Report 2022 (PDF)", href: "https://dev.dcaf.ch/sites/default/files/publications/documents/2022-SHRIM-annual-report.pdf" },
];

export default function Research() {
  return (
    <>
      <section className="page-hero">
        <span className="page-echo" aria-hidden="true">Research</span>
        <div className="wrap page-hero-inner">
          <div className="section-kicker"><span>Research & evidence</span></div>
          <h1>Publications &amp; research</h1>
          <p>Evidence that feeds policy — reports, studies and briefs, in chronological order.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <ul className="pub-list" id="latest-reports">
            {items.map((i) => (
              <li key={i.title}>
                <div className="pub-meta">{i.year}</div>
                <h3>{i.title}</h3>
                <p>{i.body}</p>
                {i.link ? (
                  <p style={{ marginTop: 10 }}><a href={i.link} target="_blank" rel="noreferrer">{i.label} →</a></p>
                ) : (
                  <p style={{ marginTop: 10 }}>{i.noLinkNote}</p>
                )}
              </li>
            ))}
          </ul>

          <h2 style={{ marginTop: 48 }}>Profiles &amp; explainers about the organisation</h2>
          <p className="section-intro">Third-party profiles used as source material for this site.</p>
          <ul>
            {profiles.map((s) => (
              <li key={s.href}><a href={s.href} target="_blank" rel="noreferrer">{s.label}</a></li>
            ))}
          </ul>
          <div className="source-note">
            Note: where no link is given, no public copy of the publication was
            found in the sources consulted — the item is listed so the record is
            complete, not as a working download. No organisational annual report
            of the Forum&apos;s own (2015–2025) was found; the closest recent
            document is its 2025 VPI annual report above. The Forum should
            confirm or replace this list with its own publications before launch.
          </div>
        </div>
      </section>
    </>
  );
}
