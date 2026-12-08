import Link from "next/link";

export default function PrivateSecurity() {
  return (
    <>
      <section className="page-hero page-hero--media" style={{ backgroundImage: "linear-gradient(90deg, rgba(10,37,64,0.97) 0%, rgba(10,37,64,0.88) 60%, rgba(10,37,64,0.62) 100%), url(/images/real/guard-gate.jpg)" }}>
        <span className="page-echo" aria-hidden="true">Security</span>
        <div className="wrap page-hero-inner">
          <Link href="/programmes" className="back-link" style={{ color: "#8fe3bd" }}>← All programmes</Link>
          <div className="section-kicker"><span>Programmes · 02</span></div>
          <h1>Private security governance</h1>
          <p>Working for responsible private security in Kenya — and across East Africa — since 2010.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2>The law and the evidence base</h2>
          <p>
            Usalama has engaged on private security governance since 2010, after
            the new Constitution, as part of national security-sector reform. It
            mobilised public participation in the Private Security Regulation Act,
            adopted in 2016.
          </p>
          <p>
            The <strong>Baseline Study on the Private Security Industry in
            Kenya</strong> (2019) — <em>Challenges and Implementation of the New
            Regulatory Framework</em>, 76 pages — was published by Usalama with
            financial support and technical input from DCAF, and launched on 15
            May 2019 at Ngong Hills Hotel, Nairobi. Its chapter on private
            security and the extractive industry connects this strand to the
            Forum&apos;s human-rights work in mining areas.
          </p>
          <p>
            In 2019 Usalama also hosted the <strong>African Private Security
            Conference</strong> in Nairobi, with support from ICoCA and DCAF.
          </p>

          <h2 style={{ marginTop: 48 }}>Training, curriculum and regional mapping</h2>
          <p>
            Usalama engaged in developing the <strong>private security training
            curriculum</strong> for Kenya, and — according to ICoCA&apos;s 2023
            profile — was still working on harmonising the curriculum in 2023.
            It also led discussions on building a standard private security
            framework for Africa.
          </p>
          <p>
            In <strong>2020</strong>, with ICoCA, Usalama carried out a regional
            mapping of private security stakeholders in Kenya, Uganda, Tanzania,
            Rwanda and South Sudan.
          </p>
          <p>
            On <strong>10–11 March 2020</strong> it ran a two-day workshop in
            Nairobi on capacity building for civil society organisations and
            media on private security governance, and in April 2020 launched a
            community media awareness-raising campaign in Kenya.
          </p>

          <h2 style={{ marginTop: 48 }}>Civil society oversight, 2021–2022</h2>
          <p>
            “Strengthening Civil Society and Media Oversight of Private Security
            in Kenya” ran from January to March 2021 and again from September
            2021 to March 2022, funded by the UK Government through DCAF&apos;s
            Security and Human Rights Implementation Mechanism (SHRIM) and
            implemented jointly by DCAF and Usalama. In 2021 the Forum also held
            advocacy meetings and awareness sessions in Nairobi, Mombasa and
            Kisumu with ICoCA and DCAF, and carried out a rapid assessment survey
            on the impact of human-rights compliance on private security guards
            during Covid-19.
          </p>
          <p>
            In <strong>March 2022</strong> Usalama, DCAF and the Private Security
            Governance Observatory published a 76-page guide — <em>Private
            security governance challenges and the relevance of international
            norms and best practices: a guide for civil society and media,
            Kenya</em> — with an accompanying online course of the same name. It
            was launched on 1 April 2022 at an event for civil society, media,
            industry and KEPSA.
          </p>
          <p>
            In <strong>July 2022</strong> Usalama and DCAF published one-page
            resolutions for good private security governance during Kenya&apos;s
            2022 elections.
          </p>

          <h2 style={{ marginTop: 48 }}>Round table, February 2023</h2>
          <p>
            On <strong>28 February 2023</strong> Usalama and ICoCA held a round
            table in Nairobi on international frameworks for private security
            governance, with 20 participants — including the NPS Internal Affairs
            Unit, the Embassy of Switzerland, ICoCA, private security companies,
            associations, residents and civil society organisations. It aimed to
            raise awareness of the Montreux Document and the International Code
            of Conduct, and to kick-start advocacy for Kenya to become a signatory.
          </p>
          <div className="source-note">
            <strong>Sources:</strong> Private Security Governance Observatory member
            profile and news/events pages (2023); Baseline Study on the Private
            Security Industry in Kenya (2019); DCAF SHRIM Annual Report 2022; ICoCA
            CSO profile (2023); ICoCA Kenya Mission Report (6 March 2023). Full
            links are on the <Link href="/research">Publications page</Link>.
          </div>
        </div>
      </section>
    </>
  );
}
