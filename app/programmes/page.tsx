import Link from "next/link";
import { ChartIcon, EyeIcon, PeopleIcon, PickIcon, ScaleIcon, ShieldIcon } from "../../components/icons";

const strands = [
  { href: "/programmes/police-reform", image: "/images/programmes/police-reform.webp", title: "Police reform & accountability", body: "The Forum's founding work: constitutional input, submissions on policing legislation, the 2012–2015 Saferworld programme, and monitoring of police recruitment and police stations.", Icon: ShieldIcon },
  { href: "/programmes/private-security", image: "/images/real/guard-gate.jpg", title: "Private security governance", body: "Engagement since 2010, the Private Security Regulation Act 2016, the 2019 Baseline Study, training, regional mapping and the 2022 civil society guide.", Icon: ScaleIcon },
  { href: "/programmes/community-safety", image: "/images/slide-1.jpg", title: "Community safety", body: "The Community Safety Model — people-centred policing through Community Safety Forums, safety audits and a Crime Observatory.", Icon: PeopleIcon },
  { href: "/programmes/countering-violent-extremism", image: "/images/programmes/countering-violent-extremism.webp", title: "Countering violent extremism", body: "A 2016 pilot in Eastleigh, Garissa town and Kondele, building community resilience and an early-warning platform.", Icon: EyeIcon },
  { href: "/programmes/extractive-sectors", image: "/images/slide-3.jpg", title: "Human rights in extractive sectors", body: "Voluntary Principles work with communities, security providers and companies in western Kenya, the coast and Migori County.", Icon: PickIcon },
  { href: "/programmes/crime-research", image: "/images/programmes/crime-research.webp", title: "Crime research & surveys", body: "Studies of police stations, the state of police reform, organised crime, and community perceptions of safety.", Icon: ChartIcon },
];

export default function Programmes() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap page-hero-inner">
          <div className="section-kicker"><span>Programmes</span></div>
          <h1>Programmes</h1>
          <p>Six strands of work, built over more than fifteen years — from constitutional submissions to community safety forums.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="feature-row">
            <img src={strands[0].image} alt="" loading="lazy" />
            <div>
              <span className="card-icon"><ShieldIcon className="card-icon-svg" /></span>
              <h3><Link href={strands[0].href}>{strands[0].title}</Link></h3>
              <p>{strands[0].body}</p>
              <p style={{ marginTop: 12 }}>
                <Link href={strands[0].href} className="more">Read more →</Link>
              </p>
            </div>
          </div>
          <div>
            {strands.slice(1).map((s, i) => (
              <div className="num-row" key={s.href}>
                <span className="num-row-num">0{i + 1}</span>
                <img className="num-row-thumb" src={s.image} alt="" loading="lazy" />
                <div>
                  <span className="card-icon"><s.Icon className="card-icon-svg" /></span>
                  <h3><Link href={s.href}>{s.title}</Link></h3>
                  <p>{s.body}</p>
                  <Link href={s.href} className="more">Read more →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
