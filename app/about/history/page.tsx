import Link from "next/link";

export default function History() {
  return (
    <>
      <section className="page-hero page-hero--media" style={{ backgroundImage: "linear-gradient(90deg, rgba(10,37,64,0.97) 0%, rgba(10,37,64,0.88) 60%, rgba(10,37,64,0.62) 100%), url(/images/kenya/uhuru-gardens.jpg)" }}>
        <span className="page-echo" aria-hidden="true">History</span>
        <div className="wrap page-hero-inner">
          <div className="section-kicker"><span>About · History</span></div>
          <h1>Our history</h1>
          <p>From the 2008 coalition to today.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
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
          <p style={{ marginTop: 32 }}>
            <Link href="/about">← Back to About Usalama</Link> · <Link href="/about/vision-mission-values">Vision, mission &amp; values →</Link>
          </p>
          <div className="source-note">
            Sources: ICoCA profiles (2020, 2023); Saferworld programme publications; Private Security Governance Observatory; Voluntary Principles Initiative Annual Report 2025.
          </div>
        </div>
      </section>
    </>
  );
}
