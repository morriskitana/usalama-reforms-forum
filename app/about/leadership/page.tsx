import Link from "next/link";

export default function Leadership() {
  return (
    <>
      <section className="page-hero page-hero--media" style={{ backgroundImage: "linear-gradient(90deg, rgba(10,37,64,0.97) 0%, rgba(10,37,64,0.88) 60%, rgba(10,37,64,0.62) 100%), url(/images/kenya/parliament.jpg)" }}>
        <span className="page-echo" aria-hidden="true">Leadership</span>
        <div className="wrap page-hero-inner">
          <div className="section-kicker"><span>About · Leadership</span></div>
          <h1>Leadership</h1>
          <p>National Coordinator and the team.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <p>
            <strong>Caleb Wanga — National Coordinator.</strong> That is the
            title the organisation itself uses: ICoCA profiles in 2020 and 2023
            name him National Coordinator, and he signed the Forum&apos;s most
            recent public report, the Voluntary Principles annual report for
            2025, submitted on 10 April 2026. He was also listed as National
            Coordinator for a speaker event on 11 April 2026.
          </p>
          <p>
            Wanga is also founder and Secretary of Democracy Without Borders–Kenya.
            He holds a BA in
            International Relations, has 24 years of experience with peace and
            security programmes in Kenya and the Eastern Africa region, and is a
            World Bank-trained security analyst and community mobiliser.
          </p>
          <p>
            <strong>Size:</strong> a dedicated team of four officers (2023),
            working with partners and volunteers across different communities.
          </p>
          <p>
            <strong>Earlier leadership (historical, not current):</strong> in
            2011 the Forum&apos;s chair was Peter Kariuki, with Jacob Atiang on the
            secretariat and Philip Onguje as coordinator. In 2015 Linda Omanya
            was Coordinator of the Usalama Forum.
          </p>
          <p style={{ marginTop: 32 }}>
            <Link href="/about">← Back to About Usalama</Link> · <Link href="/about/what-we-are-not">What we are not →</Link>
          </p>
        </div>
      </section>
    </>
  );
}
