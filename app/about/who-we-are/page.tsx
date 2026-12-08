import Link from "next/link";
import { ChartIcon, EyeIcon, PeopleIcon, PickIcon, ScaleIcon, ShieldIcon } from "../../../components/icons";

export default function WhoWeAre() {
  return (
    <>
      <section className="page-hero page-hero--media" style={{ backgroundImage: "linear-gradient(90deg, rgba(10,37,64,0.97) 0%, rgba(10,37,64,0.88) 60%, rgba(10,37,64,0.62) 100%), url(/images/kenya/nairobi-skyline.jpg)" }}>
        <span className="page-echo" aria-hidden="true">People</span>
        <div className="wrap page-hero-inner">
          <div className="section-kicker"><span>About · Who we are</span></div>
          <h1>Who we are</h1>
          <p>A Nairobi-based public policy and research organisation working on security sector governance and reform.</p>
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
          <h2>What we do</h2>
          <p className="section-intro">
            Research, policy submissions, community safety forums and advocacy
            across six strands of work:
          </p>
          <div className="card-grid">
            {[
              { href: "/programmes/police-reform", image: "/images/programmes/police-reform.webp", title: "Police reform & accountability", body: "Constitutional input, submissions on policing legislation, and the 2012–2015 programme with Saferworld.", Icon: ShieldIcon },
              { href: "/programmes/private-security", image: "/images/real/guard-gate.jpg", title: "Private security governance", body: "Research and advocacy for a regulated private security industry, from the 2019 Baseline Study to the 2022 guide.", Icon: ScaleIcon },
              { href: "/programmes/community-safety", image: "/images/slide-1.jpg", title: "Community safety", body: "The Community Safety Model: people-centred policing through Community Safety Forums.", Icon: PeopleIcon },
              { href: "/programmes/countering-violent-extremism", image: "/images/programmes/countering-violent-extremism.webp", title: "Countering violent extremism", body: "The 2016 pilot in Eastleigh, Garissa town and Kondele, building community resilience.", Icon: EyeIcon },
              { href: "/programmes/extractive-sectors", image: "/images/slide-3.jpg", title: "Human rights in extractive sectors", body: "Voluntary Principles work with communities, security providers and companies.", Icon: PickIcon },
              { href: "/programmes/crime-research", image: "/images/programmes/crime-research.webp", title: "Crime research & surveys", body: "Studies of police stations, the state of police reform and organised crime.", Icon: ChartIcon },
            ].map((c, i) => (
              <Link href={c.href} className={`card card-link card-media tint-${(i % 4) + 1}`} key={c.href}>
                <span className="card-media-img"><img src={c.image} alt="" loading="lazy" /></span>
                <span className="card-body">
                  <span className="tint-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <span className="card-icon"><c.Icon className="card-icon-svg" /></span>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                  <span className="more">Read more →</span>
                </span>
              </Link>
            ))}
          </div>
          <p style={{ marginTop: 32 }}>
            <Link href="/about">← Back to About Usalama</Link> · <Link href="/about/history">Our history →</Link>
          </p>
          <div className="source-note">
            Sources: ICoCA profiles (2020, 2023); Private Security Governance Observatory member profile (2023); Baseline Study on the Private Security Industry in Kenya (2019).
          </div>
        </div>
      </section>
    </>
  );
}
