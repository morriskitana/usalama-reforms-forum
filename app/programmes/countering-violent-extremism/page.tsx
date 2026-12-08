import Link from "next/link";

export default function CVE() {
  return (
    <>
      <section className="page-hero page-hero--media" style={{ backgroundImage: "linear-gradient(90deg, rgba(10,37,64,0.97) 0%, rgba(10,37,64,0.88) 60%, rgba(10,37,64,0.62) 100%), url(/images/programmes/countering-violent-extremism.webp)" }}>
        <span className="page-echo" aria-hidden="true">Peace</span>
        <div className="wrap page-hero-inner">
          <Link href="/programmes" className="back-link" style={{ color: "#8fe3bd" }}>← All programmes</Link>
          <div className="section-kicker"><span>Programmes · 04</span></div>
          <h1>Countering violent extremism</h1>
          <p>A 2016 pilot in three towns — building community resilience and an early-warning platform.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2>The pilot</h2>
          <p>
            “Strengthening Institutional Engagements and Countering Violent
            Extremism in Kenya” was a pilot running from <strong>January to
            August 2016</strong> in <strong>Eastleigh (Nairobi), Garissa town
            and Kondele (Kisumu)</strong>. It aimed to reduce radicalisation —
            especially among young people — manage the impact of violent
            extremism, build community resilience and strengthen institutional
            engagement.
          </p>
          <p>
            The pilot was managed under <strong>Building Resilience in Civil
            Society for Countering Violent Extremism (BRICS) in East
            Africa</strong>, run by DAI Europe and funded by the UK
            Government&apos;s Conflict, Stabilization and Security Fund (CSSF).
            Usalama implemented it in collaboration with the <strong>Centre for
            Research and Innovations in East Africa (CRI-EA)</strong> as
            technical partner, leading monitoring, evaluation and learning.
          </p>
          <h2 style={{ marginTop: 48 }}>What it produced</h2>
          <ul>
            <li>Monitoring, evaluation and learning mentorship and coaching for Usalama staff in the three locations, with baseline and monitoring indicators and MEL tools.</li>
            <li>A robust early-warning system through the <strong>Utumishi Sauti Mashinani Platform</strong>, said to have “led to dramatic increase in interaction and sharing of information between police officers and local communities”.</li>
            <li>Improved police–community relations through community safety forums and police-station visits.</li>
          </ul>
          <p>
            According to the CRI-EA portfolio note, most aspects of the pilot
            were successful and were being considered for extension by DAI-BRICS.
          </p>
          <p>
            The National Crime Research Centre also notes that it participated
            in Usalama&apos;s launch of the report on this pilot project and a
            round table with development partners on 31 March 2016.
          </p>
          <div className="source-note">
            <strong>Sources:</strong> CRI-EA portfolio page (BRICS/CVE pilot);
            National Crime Research Centre, <em>Organized Crime Profiling</em>
            (2016). The pilot report itself was not found as a public PDF; see
            the <Link href="/research">Publications page</Link>.
          </div>
        </div>
      </section>
    </>
  );
}
