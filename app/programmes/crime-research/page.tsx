import Link from "next/link";

export default function CrimeResearch() {
  return (
    <>
      <section className="page-hero page-hero--media" style={{ backgroundImage: "linear-gradient(90deg, rgba(10,37,64,0.97) 0%, rgba(10,37,64,0.88) 60%, rgba(10,37,64,0.62) 100%), url(/images/programmes/crime-research.webp)" }}>
        <span className="page-echo" aria-hidden="true">Research</span>
        <div className="wrap page-hero-inner">
          <Link href="/programmes" className="back-link" style={{ color: "#8fe3bd" }}>← All programmes</Link>
          <div className="section-kicker"><span>Programmes · 06</span></div>
          <h1>Crime research &amp; surveys</h1>
          <p>Evidence on police stations, the state of police reform, organised crime — and how communities experience safety.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2>“Communities and their Police Station” (2012–2014)</h2>
          <p>
            A study commissioned in 2012 with the National Police Service, with
            the report published in 2014, on the state of police stations and
            the criminal justice system. It found stations understaffed and
            under-funded, lacking vehicles, fuel and protective equipment, with
            officers working 12–16-hour days and station commanders using
            personal phones — and recommended that officers commanding stations
            be allowed to formulate budgets.
          </p>

          <h2 style={{ marginTop: 48 }}>Status of police reforms (2014)</h2>
          <p>
            A 2014 report on the status of police reforms found that at least
            60 percent of proposed changes had been implemented in the National
            Police Service, but only 15 percent of the reforms implemented so
            far had shown significant impact in communities — and public
            confidence had dropped to its lowest level since 2008, at 36
            percent. The lead consultant was George Otieno. No formal title for
            this report was found; it is described here, not given an invented
            title. (Capital FM, 27 May 2014.)
          </p>

          <h2 style={{ marginTop: 48 }}>Organised crime (December 2014)</h2>
          <p>
            A report on organised crime released in Nairobi on 18 December 2014
            reported around 800,000 Kenyans as victims of organised crime per
            year; 120 organised criminal groups and 7,000 criminals; total
            reported crime rising from 245,808 in 2008 to 432,394 by December
            2013, about 75 percent; and more than 136 terror attacks since
            October 2011. Those figures are as reported by <em>The
            Standard</em> on 19 December 2014. The report&apos;s formal title was
            not found, so it is described here rather than titled.
          </p>

          <h2 style={{ marginTop: 48 }}>Election-violence warning (January 2013)</h2>
          <p>
            In January 2013 Usalama warned of possible pre- and post-election
            violence, citing the re-emergence of criminal groups and ethnic
            mobilisation. The source is a KBC report republished on a blog — a
            weak source, used here only as a dated trace of the warning.
          </p>

          <h2 style={{ marginTop: 48 }}>Perception surveys and baselines</h2>
          <p>
            Perception surveys and baselines on community satisfaction in
            selected communities are listed among the Forum&apos;s achievements in
            its member profile. No titles or dates for those surveys were found,
            so none are given here.
          </p>

          <div className="note-box">
            <p><strong>Names to check:</strong> sources spell the lead consultant
            of the 2014 reports as both “Charles Otieno” and “George Otieno”.
            They may be the same person, but that has not been confirmed, so
            this site does not merge them.</p>
          </div>
          <div className="source-note">
            <strong>Sources:</strong> Capital FM, 9 July 2014 and 27 May 2014;
            <em> The Standard</em>, 19 December 2014; Baseline Study on the
            Private Security Industry in Kenya (2019). Full links are on the{" "}
            <Link href="/research">Publications page</Link>.
          </div>
        </div>
      </section>
    </>
  );
}
