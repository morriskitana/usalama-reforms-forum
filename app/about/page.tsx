import Link from "next/link";
import { ClockIcon, CompassIcon, EyeIcon, LayersIcon, PeopleIcon, SlashIcon } from "../../components/icons";

const aboutPages = [
  { href: "/about/who-we-are", image: "/images/kenya/nairobi-skyline.jpg", title: "Who we are", desc: "A Nairobi-based public policy and research organisation", Icon: CompassIcon },
  { href: "/about/history", image: "/images/kenya/uhuru-gardens.jpg", title: "Our history", desc: "From the 2008 coalition to today", Icon: ClockIcon },
  { href: "/about/vision-mission-values", image: "/images/programmes/countering-violent-extremism.webp", title: "Vision, mission & values", desc: "What guides the Forum's work", Icon: EyeIcon },
  { href: "/about/leadership", image: "/images/kenya/parliament.jpg", title: "Leadership", desc: "National Coordinator and the team", Icon: PeopleIcon },
  { href: "/about/what-we-are-not", image: "/images/kenya/kenyatta-avenue.jpg", title: "What we are not", desc: "Clearing up common confusions", Icon: SlashIcon },
];

export default function About() {
  return (
    <>
      <section className="page-hero">
        <span className="page-echo" aria-hidden="true">About</span>
        <div className="wrap page-hero-inner">
          <div className="section-kicker"><span>About</span></div>
          <h1>About Usalama</h1>
          <p>A Kenyan public policy and research organisation consolidating civil society engagement in security sector governance and reform.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <p className="section-intro">
            Usalama Reforms Forum is a Nairobi-based public policy and research
            organisation working on security sector governance and reform in
            Kenya and East Africa. Founded in 2008 as a coalition of civil
            society organisations, it consolidates civil society engagement in
            reform — bringing citizens, civil society and security institutions
            together so that security agencies serve the people and are
            accountable to them.
          </p>
          <div className="card-grid">
            {aboutPages.map((p, i) => (
              <Link key={p.href} href={p.href} className={`card card-link card-media tint-${(i % 4) + 1}`}>
                <span className="card-media-img"><img src={p.image} alt="" loading="lazy" /></span>
                <span className="card-body">
                  <span className="tint-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <span className="card-icon"><p.Icon className="card-icon-svg" /></span>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <span className="more">Read more →</span>
                </span>
              </Link>
            ))}
            <Link href="/programmes" className="card card-link card-media tint-2">
              <span className="card-media-img"><img src="/images/slide-1.jpg" alt="" loading="lazy" /></span>
              <span className="card-body">
                <span className="tint-num" aria-hidden="true">06</span>
                <span className="card-icon"><LayersIcon className="card-icon-svg" /></span>
                <h3>Our programmes</h3>
                <p>Six strands of work: police reform, private security, community safety, countering violent extremism, extractive sectors and crime research.</p>
                <span className="more">Explore programmes →</span>
              </span>
            </Link>
          </div>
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
