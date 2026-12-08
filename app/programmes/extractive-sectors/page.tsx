import Link from "next/link";

export default function ExtractiveSectors() {
  return (
    <>
      <section className="page-hero page-hero--media" style={{ backgroundImage: "linear-gradient(90deg, rgba(10,37,64,0.97) 0%, rgba(10,37,64,0.88) 60%, rgba(10,37,64,0.62) 100%), url(/images/slide-3.jpg)" }}>
        <span className="page-echo" aria-hidden="true">Extractive</span>
        <div className="wrap page-hero-inner">
          <Link href="/programmes" className="back-link" style={{ color: "#8fe3bd" }}>← All programmes</Link>
          <div className="section-kicker"><span>Programmes · 05</span></div>
          <h1>Human rights in extractive sectors</h1>
          <p>Responsible security in mining and other high-risk sectors, under the Voluntary Principles on Security and Human Rights.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2>The most recent strand</h2>
          <p>
            The Forum&apos;s most recent programme strand, documented in its
            Voluntary Principles annual report for 2025, works on human rights
            in extractive and high-risk sectors in Kenya and East Africa:
            community forums and dialogues in affected regions, risk assessments,
            and training for community leaders and civil society organisations,
            public-security personnel, private-security providers and company
            representatives.
          </p>
          <p>
            Training topics included human rights and the rule of law, conflict
            sensitivity in the extractive sector — in western Kenya and on the
            coast — and responsible security management. The Forum also carried
            out advocacy on violations from gold-mining sites in western Kenya,
            and worked in Lambwe Valley, Migori County, where access was
            constrained.
          </p>
          <p>
            Partners named in the 2025 report for this work include ICoCA and
            Democracy Without Borders.
          </p>
          <div className="note-box">
            <p><strong>A note on numbers:</strong> the 2025 report is
            self-reported to the Voluntary Principles Initiative, and its
            figures and outputs are qualitative — no numbers of people trained
            or sites are given. This site does not invent metrics for this work.</p>
          </div>
          <h2 style={{ marginTop: 48 }}>Membership status</h2>
          <p>
            Usalama is a participant in the Voluntary Principles Initiative.
            Green Advocates&apos; 2024 annual report says Usalama was vetted by
            Green Advocates and, after NGO Pillar voting, was “recommended for
            consideration for full membership”. Usalama then submitted a VPI
            annual report for 2025 in April 2026. The exact current membership
            status was not confirmed on the VPI members list, so this site
            describes Usalama as a VPI participant, with full membership
            recommended in 2024.
          </p>
          <p>
            An earlier link to this strand: the 2019 Baseline Study includes a
            chapter section on private security and the extractive industry.
          </p>
          <p>
            <Link href="https://www.voluntaryprinciples.org/wp-content/uploads/2026/07/Usalama-Reformsn-Forum-Annual-Report-2025.pdf" target="_blank" rel="noreferrer">Read the 2025 VPI Annual Report (PDF) →</Link>
          </p>
          <div className="source-note">
            <strong>Sources:</strong> Usalama Reforms Forum, Annual Report to the
            Voluntary Principles Initiative, reporting period 2025 (submitted 10
            April 2026); Green Advocates 2024 Annual Report; Baseline Study on
            the Private Security Industry in Kenya (2019).
          </div>
        </div>
      </section>
    </>
  );
}
