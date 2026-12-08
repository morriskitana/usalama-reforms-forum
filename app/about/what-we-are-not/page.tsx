import Link from "next/link";

export default function WhatWeAreNot() {
  return (
    <>
      <section className="page-hero page-hero--media" style={{ backgroundImage: "linear-gradient(90deg, rgba(10,37,64,0.97) 0%, rgba(10,37,64,0.88) 60%, rgba(10,37,64,0.62) 100%), url(/images/kenya/kenyatta-avenue.jpg)" }}>
        <span className="page-echo" aria-hidden="true">Identity</span>
        <div className="wrap page-hero-inner">
          <div className="section-kicker"><span>About · What we are not</span></div>
          <h1>What we are not</h1>
          <p>Clearing up common confusions.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <p>
            The name <em>Usalama</em> is Swahili for safety or security, and
            several unrelated initiatives share the word. Usalama Reforms Forum
            is none of these:
          </p>
          <ul>
            <li><strong>Not “Operation Usalama Watch” (2014)</strong> — a police counter-terrorism operation in Eastleigh, Nairobi. The Forum is a civil-society reform advocate; it did not run the operation. (Capital FM in 2014 also called the Forum “Usalama Watch Forum” — that appears to be press error, not a real name.)</li>
            <li><strong>Not “Jukwaa la Usalama”</strong> — the government&apos;s nationwide town-hall security forums run by the Ministry of Interior and National Administration in 2025. That is a state programme, not the NGO.</li>
            <li><strong>Not the “Usalama Awards” (2026)</strong> — an awards scheme run by ICSSPK. No connection to the Forum was found. The Forum&apos;s own awards link is the older Outstanding Police Service Awards (OPSA) steering committee.</li>
            <li><strong>Not a private security company, and not a government agency.</strong> The Forum works with the National Police Service, the National Police Service Commission, IPOA and private security providers, and monitors and advocates on them. It does not provide guarding services and is not part of the police or the Private Security Regulatory Authority.</li>
            <li><strong>“Usalama Foundation” — unresolved.</strong> <em>The Standard</em> (2023–24) and the Altus Global Report (2012) use the name “Usalama Foundation” for what appears to be the same work, but no source states explicitly that it is the same organisation as Usalama Reforms Forum. The two names are not merged on this site.</li>
          </ul>
          <p style={{ marginTop: 32 }}>
            <Link href="/about">← Back to About Usalama</Link> · <Link href="/contact">Contact us →</Link>
          </p>
        </div>
      </section>
    </>
  );
}
