import Link from "next/link";

export default function WhoWeAre() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap page-hero-inner">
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
          <div className="grid-3">
            <Link href="/programmes/police-reform" className="card card-link"><h3>Police reform &amp; accountability</h3><p>Constitutional input, submissions on policing legislation, and the 2012–2015 programme with Saferworld.</p><span className="more">Read more →</span></Link>
            <Link href="/programmes/private-security" className="card card-link"><h3>Private security governance</h3><p>Research and advocacy for a regulated private security industry, from the 2019 Baseline Study to the 2022 guide.</p><span className="more">Read more →</span></Link>
            <Link href="/programmes/community-safety" className="card card-link"><h3>Community safety</h3><p>The Community Safety Model: people-centred policing through Community Safety Forums.</p><span className="more">Read more →</span></Link>
            <Link href="/programmes/countering-violent-extremism" className="card card-link"><h3>Countering violent extremism</h3><p>The 2016 pilot in Eastleigh, Garissa town and Kondele, building community resilience.</p><span className="more">Read more →</span></Link>
            <Link href="/programmes/extractive-sectors" className="card card-link"><h3>Human rights in extractive sectors</h3><p>Voluntary Principles work with communities, security providers and companies.</p><span className="more">Read more →</span></Link>
            <Link href="/programmes/crime-research" className="card card-link"><h3>Crime research &amp; surveys</h3><p>Studies of police stations, the state of police reform and organised crime.</p><span className="more">Read more →</span></Link>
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
