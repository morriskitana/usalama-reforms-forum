import Link from "next/link";

const strands = [
  { href: "/programmes/police-reform", title: "Police reform & accountability", body: "The Forum's founding work: constitutional input, submissions on policing legislation, the 2012–2015 Saferworld programme, and monitoring of police recruitment and police stations." },
  { href: "/programmes/private-security", title: "Private security governance", body: "Engagement since 2010, the Private Security Regulation Act 2016, the 2019 Baseline Study, training, regional mapping and the 2022 civil society guide." },
  { href: "/programmes/community-safety", title: "Community safety", body: "The Community Safety Model — people-centred policing through Community Safety Forums, safety audits and a Crime Observatory." },
  { href: "/programmes/countering-violent-extremism", title: "Countering violent extremism", body: "A 2016 pilot in Eastleigh, Garissa town and Kondele, building community resilience and an early-warning platform." },
  { href: "/programmes/extractive-sectors", title: "Human rights in extractive sectors", body: "Voluntary Principles work with communities, security providers and companies in western Kenya, the coast and Migori County." },
  { href: "/programmes/crime-research", title: "Crime research & surveys", body: "Studies of police stations, the state of police reform, organised crime, and community perceptions of safety." },
];

export default function Programmes() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap page-hero-inner">
          <h1>Programmes</h1>
          <p>Six strands of work, built over more than fifteen years — from constitutional submissions to community safety forums.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="grid-2">
            {strands.map((s) => (
              <Link href={s.href} className="card card-link" key={s.href}>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <span className="more">Read more →</span>
              </Link>
            ))}
          </div>
          <div className="note-box">
            <p><strong>How this page was built:</strong> programme details come
            from public profiles and the Forum&apos;s own reports hosted by
            ICoCA, DCAF, Saferworld and the Voluntary Principles Initiative. The
            Forum should confirm which strands are current before a public launch.</p>
          </div>
        </div>
      </section>
    </>
  );
}
