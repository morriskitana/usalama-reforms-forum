import Link from "next/link";
import { ChartIcon, DocumentIcon, EyeIcon, MegaphoneIcon, PeopleIcon, PickIcon, ScaleIcon, ShieldIcon } from "../../components/icons";

const areas = [
  { href: "/programmes/police-reform", title: "Police reform & accountability", image: "/images/programmes/police-reform.webp", Icon: ShieldIcon, body: "Advocating for police reforms, professionalism and accountability, and for oversight mechanisms that make reform stick." },
  { href: "/programmes/police-reform", title: "Oversight mechanisms", image: "/images/kenya/supreme-court.jpg", Icon: EyeIcon, body: "Working with and alongside oversight institutions — including IPOA, the National Police Service Commission and the Internal Affairs Unit." },
  { href: "/programmes/private-security", title: "Private security governance", image: "/images/real/guard-gate.jpg", Icon: ScaleIcon, body: "Promoting responsible private security: the ICoCA Code, the Montreux Document and effective implementation of the Private Security Regulation Act, 2016, including a harmonised training curriculum." },
  { href: "/programmes/community-safety", title: "Community safety", image: "/images/slide-1.jpg", Icon: PeopleIcon, body: "The Community Safety Model: people-centred policing, community policing policies and stronger police–public trust." },
  { href: "/programmes/crime-research", title: "Crime & violence prevention", image: "/images/programmes/crime-research.webp", Icon: ChartIcon, body: "Evidence-based research on crime and violence prevention, and on strengthening community safety models and access to justice." },
  { href: "/programmes/extractive-sectors", title: "Human rights & responsible security", image: "/images/slide-3.jpg", Icon: PickIcon, body: "The UN Guiding Principles on Business and Human Rights and the Voluntary Principles on Security and Human Rights — including training and engagement in extractive and high-risk sectors." },
  { href: "/programmes/police-reform", title: "Policy development", image: "/images/kenya/parliament.jpg", Icon: DocumentIcon, body: "Submissions and advocacy on policing legislation, and policy work to align national frameworks with international human rights standards." },
  { href: "/programmes/countering-violent-extremism", title: "Countering violent extremism", image: "/images/programmes/countering-violent-extremism.webp", Icon: MegaphoneIcon, body: "Community resilience work — including the 2016 pilot in Eastleigh (Nairobi), Garissa town and Kondele (Kisumu) on reducing radicalisation and strengthening institutional engagement." },
];

export default function FocusAreas() {
  return (
    <>
      <section className="page-hero">
        <span className="page-echo" aria-hidden="true">Focus</span>
        <div className="wrap page-hero-inner">
          <div className="section-kicker"><span>Focus areas</span></div>
          <h1>Focus areas</h1>
          <p>Security sector governance and reform, pursued from the community level to national policy.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="grid-2">
            {areas.map((a, i) => (
              <Link href={a.href} className={`card card-link card-media tint-${(i % 4) + 1}`} key={a.title}>
                <span className="card-media-img"><img src={a.image} alt="" loading="lazy" /></span>
                <span className="card-body">
                  <span className="tint-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <span className="card-icon"><a.Icon className="card-icon-svg" /></span>
                  <h3>{a.title}</h3>
                  <p>{a.body}</p>
                  <span className="more">Read more →</span>
                </span>
              </Link>
            ))}
          </div>
          <h2 style={{ marginTop: 48 }}>International frameworks we work with</h2>
          <ul className="pill-list">
            <li>UN Guiding Principles on Business and Human Rights (UNGPs)</li>
            <li>Montreux Document on Private Military and Security Companies</li>
            <li>International Code of Conduct for Private Security Service Providers (ICoCA Code)</li>
            <li>Voluntary Principles on Security and Human Rights (VPs)</li>
            <li>Private Security Regulation Act, 2016 (Kenya)</li>
          </ul>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/programmes" className="btn btn-primary">All programmes</Link>
          </div>
        </div>
      </section>
    </>
  );
}
