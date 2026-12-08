import Link from "next/link";
import { EyeIcon, HeartIcon, TargetIcon } from "../../../components/icons";

export default function VisionMissionValues() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap page-hero-inner">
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
          <div className="grid-3">
            <div className="card card-media"><span className="card-media-img"><img src="/images/kenya/nairobi-skyline.jpg" alt="" loading="lazy" /></span><span className="card-body"><span className="card-icon"><EyeIcon className="card-icon-svg" /></span><h3>Vision</h3><p>Reformed Kenyan security agencies serve the people and are accountable to them.</p></span></div>
            <div className="card card-media"><span className="card-media-img"><img src="/images/programmes/countering-violent-extremism.webp" alt="" loading="lazy" /></span><span className="card-body"><span className="card-icon"><TargetIcon className="card-icon-svg" /></span><h3>Mission</h3><p>Ensure citizens&apos; participation in security sector reform and its implementation.</p></span></div>
            <div className="card card-media"><span className="card-media-img"><img src="/images/slide-1.jpg" alt="" loading="lazy" /></span><span className="card-body"><span className="card-icon"><HeartIcon className="card-icon-svg" /></span><h3>Values</h3><p>A citizen-centred approach is at the heart of democratic policing; civil society must have a role in security sector reform; human security is a human right.</p></span></div>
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
