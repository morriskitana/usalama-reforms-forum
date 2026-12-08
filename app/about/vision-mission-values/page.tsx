import Link from "next/link";
import { EyeIcon, HeartIcon, TargetIcon } from "../../../components/icons";

export default function VisionMissionValues() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap page-hero-inner">
          <div className="section-kicker"><span>About · Vision, mission & values</span></div>
          <h1>Vision, mission &amp; values</h1>
          <p>What guides the Forum&apos;s work.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <p>
            The vision, mission and values below are from the Forum&apos;s profile
            on the Grassroots Justice Network, which it joined in August 2020 —
            the only public source found stating them verbatim. The wording may
            date from the early coalition era.
          </p>
          <div>
            {[
              { n: "01", img: "/images/kenya/nairobi-skyline.jpg", Icon: EyeIcon, title: "Vision", body: "Reformed Kenyan security agencies serve the people and are accountable to them." },
              { n: "02", img: "/images/programmes/countering-violent-extremism.webp", Icon: TargetIcon, title: "Mission", body: "Ensure citizens' participation in security sector reform and its implementation." },
              { n: "03", img: "/images/slide-1.jpg", Icon: HeartIcon, title: "Values", body: "A citizen-centred approach is at the heart of democratic policing; civil society must have a role in security sector reform; human security is a human right." },
            ].map((r) => (
              <div className="num-row" key={r.n}>
                <span className="num-row-num">{r.n}</span>
                <img className="num-row-thumb" src={r.img} alt="" loading="lazy" />
                <div>
                  <span className="card-icon"><r.Icon className="card-icon-svg" /></span>
                  <h3>{r.title}</h3>
                  <p>{r.body}</p>
                </div>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 20 }}>
            The full values list also includes: community engagement and
            participation in policing; open dialogue and information on security
            agencies; building partnerships with all stakeholders; and mutual
            accountability and transparency in governance in public and private
            security.
          </p>
          <p style={{ marginTop: 32 }}>
            <Link href="/about">← Back to About Usalama</Link> · <Link href="/about/leadership">Leadership →</Link>
          </p>
          <div className="source-note">
            Source: <a href="https://grassrootsjusticenetwork.org/connect/organization/usalama-reforms-forum/" target="_blank" rel="noreferrer">Grassroots Justice Network — Usalama Reforms Forum profile (joined August 2020)</a>.
          </div>
        </div>
      </section>
    </>
  );
}
