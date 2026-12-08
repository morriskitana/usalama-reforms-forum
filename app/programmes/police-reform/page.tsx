import Link from "next/link";

export default function PoliceReform() {
  return (
    <>
      <section className="page-hero page-hero--media" style={{ backgroundImage: "linear-gradient(90deg, rgba(10,37,64,0.97) 0%, rgba(10,37,64,0.88) 60%, rgba(10,37,64,0.62) 100%), url(/images/programmes/police-reform.webp)" }}>
        <span className="page-echo" aria-hidden="true">Reform</span>
        <div className="wrap page-hero-inner">
          <Link href="/programmes" className="back-link" style={{ color: "#8fe3bd" }}>← All programmes</Link>
          <div className="section-kicker"><span>Programmes · 01</span></div>
          <h1>Police reform &amp; accountability</h1>
          <p>The Forum&apos;s founding programme — from constitutional input in 2008 to community monitoring of policing today.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2>Constitutional input and policing legislation</h2>
          <p>
            Usalama was formed to consolidate public views into Kenya&apos;s new
            constitution, enacted in 2010. It then worked closely with the
            government to steer reforms in both the public and private security
            sectors, and mobilised public participation in developing the Private
            Security Regulation Act, adopted in 2016.
          </p>
          <p>
            The Forum made submissions to the Commission for the Implementation
            of the Constitution (CIC) on four pieces of legislation: the National
            Police Service Act, the National Police Service Commission Act, the
            Independent Policing Oversight Authority Act, and the Private Security
            Regulation Act. On 10 February 2015, jointly with Saferworld, it
            submitted a response to the CIC on the National Police Service
            Proposed Regulations — covering 11 draft regulations, based on work
            with police and the public in 13 communities.
          </p>
          <p>
            A review of the Service Standing Orders of the police is listed
            among the Forum&apos;s achievements in its member profile. No date was
            given for that review, so none is stated here.
          </p>

          <h2 style={{ marginTop: 48 }}>Institutionalising police reforms, 2012–2015</h2>
          <p>
            “Institutionalising Comprehensive Police Reforms in Kenya: Towards
            Equitable Responsive and Accountable Policing” was a three-year
            programme run by Saferworld and Usalama from February 2012 to
            January 2015, with five objectives: a legal and policy framework for
            policing; empowered, sustainable institutional structures;
            professionalism, integrity and accountability; operational
            preparedness and logistics; and strengthening Usalama&apos;s own capacity.
          </p>
          <p>
            A lessons-learned summary records that 13 Community Safety Forums
            were established across the country under the programme, each with
            around 30 members — women&apos;s and youth groups, chiefs and elders,
            religious leaders, health representatives and police. Usalama and the
            National Police Service also developed a police-station “workflow
            chart” for citizens.
          </p>

          <h2 style={{ marginTop: 48 }}>Monitoring recruitment and police stations</h2>
          <p>
            <strong>Police Recruitment Watch Centre, 2011.</strong> With the
            CIC and other NGOs, the Forum helped run a national centre to
            monitor the national police recruitment exercise across 286 centres,
            scrutinising integrity, credibility and gender equity, with an SMS
            reporting line (0726 777 677). It was launched on 26 April 2011 in
            Nairobi.
          </p>
          <p>
            <strong>Police Station Visitors Week.</strong> Usalama organised
            Police Station Visitors Week in Kenya from 2010, assessing 12 police
            stations in the 2012 edition and promoting community participation
            in crime prevention.
          </p>
          <p>
            <strong>Election Security Arrangement Programme (ESAP).</strong> ESAP
            was established jointly by the National Police Service, Usalama Forum
            and Saferworld, with support from UNDP. The launch date was not
            established from the sources found, so none is given here.
          </p>

          <h2 style={{ marginTop: 48 }}>Advocacy in the press</h2>
          <p>
            The Forum&apos;s monitoring and advocacy also appears in press
            commentary — by Caleb Wanga on banditry deployments (2022), on the
            Haiti mission (February 2025), and on the Masengeli court-order
            case (September 2024). Those are media commentary, not programmes;
            they are listed on the <Link href="/news">News page</Link>.
          </p>
          <div className="source-note">
            <strong>Sources:</strong> ICoCA profiles (2020, 2023); Private Security
            Governance Observatory member profile (2023); Saferworld, “Institutionalising
            police reforms in Kenya: lessons from 2012–2015”; Saferworld &amp; Usalama
            Forum, joint response to the CIC (10 February 2015); <em>Daily Nation</em>,
            26 April 2011; IEBC ESAP launch document.
          </div>
        </div>
      </section>
    </>
  );
}
