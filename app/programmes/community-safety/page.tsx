import Link from "next/link";
import { EyeIcon, PeopleIcon, ScaleIcon, ShieldIcon } from "../../../components/icons";

export default function CommunitySafetyProgramme() {
  return (
    <>
      <section className="page-hero page-hero--media" style={{ backgroundImage: "linear-gradient(90deg, rgba(10,37,64,0.97) 0%, rgba(10,37,64,0.88) 60%, rgba(10,37,64,0.62) 100%), url(/images/slide-1.jpg)" }}>
        <span className="page-echo" aria-hidden="true">Community</span>
        <div className="wrap page-hero-inner">
          <Link href="/programmes" className="back-link" style={{ color: "#8fe3bd" }}>← All programmes</Link>
          <div className="section-kicker"><span>Programmes · 03</span></div>
          <h1>Community safety</h1>
          <p>The Community Safety Model: people-centred policing, delivered through community policing.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <p className="section-intro">
            Usalama developed and implemented a Community Safety Model across
            Kenya, emphasising people-centred policing. It incorporates
            democratic policing principles through community policing policies,
            and promotes people-centred policing to strengthen the bond between
            the police and the public.
          </p>
          <h2>How the model works</h2>
          <p>
            The model was described in detail by Coordinator Linda Omanya at the
            2015 Africa Prosperity Summit, using Nairobi&apos;s Eastleigh as the
            example: community identification and contact building; a safety
            audit and planning; and a police-station assessment based on
            fact-finding about community perceptions. At its centre sits a
            <strong> Community Safety Forum</strong> — a platform for
            special-interest groups, community, resident and business
            associations, health facilities, local administration and police.
          </p>
          <div className="grid-2">
            <div className="card card-media tint-1">
              <span className="card-media-img"><img src="/images/kenya/supreme-court.jpg" alt="" loading="lazy" /></span>
              <span className="card-body">
              <span className="card-icon"><ScaleIcon className="card-icon-svg" /></span>
              <h3>1. Access to justice</h3>
              <p>Working through court users committees and elders to make justice reachable for communities.</p>
              </span>
            </div>
            <div className="card card-media tint-2">
              <span className="card-media-img"><img src="/images/programmes/police-reform.webp" alt="" loading="lazy" /></span>
              <span className="card-body">
              <span className="card-icon"><ShieldIcon className="card-icon-svg" /></span>
              <h3>2. Access to policing &amp; accountability</h3>
              <p>An accountability team connecting communities with policing services — and a way to challenge them.</p>
              </span>
            </div>
            <div className="card card-media tint-3">
              <span className="card-media-img"><img src="/images/slide-1.jpg" alt="" loading="lazy" /></span>
              <span className="card-body">
              <span className="card-icon"><PeopleIcon className="card-icon-svg" /></span>
              <h3>3. Community safety initiatives</h3>
              <p>Youth-based prevention (including out-of-school youth in informal business), school-based prevention (guidance and counselling teachers, student delinquency) and women and gender-based prevention.</p>
              </span>
            </div>
            <div className="card card-media tint-4">
              <span className="card-media-img"><img src="/images/programmes/crime-research.webp" alt="" loading="lazy" /></span>
              <span className="card-body">
              <span className="card-icon"><EyeIcon className="card-icon-svg" /></span>
              <h3>4. Crime Observatory — the “crime clock”</h3>
              <p>The chief, children&apos;s officer, Administration Police and Kenya Police sharing data on crime trends.</p>
              </span>
            </div>
          </div>

          <h2 style={{ marginTop: 48 }}>Where it ran</h2>
          <p>
            Under the Saferworld programme of 2012–2015, 13 Community Safety
            Forums were established across the country, each with around 30
            members. The Open Society Initiative for Eastern Africa partnered
            with Usalama in four target communities — <strong>Kirinyaga, Mtwapa,
            Kisii and Eastleigh</strong>. ICoCA&apos;s 2023 profile says the model
            was implemented “across Kenya”; no fuller site list was found, so
            none is claimed here.
          </p>
          <p>
            The model was also used in pilot work on countering violent
            extremism in Eastleigh (Nairobi), Garissa town and Kondele (Kisumu),
            where an early-warning platform increased interaction and
            information-sharing between police officers and local communities —
            see <Link href="/programmes/countering-violent-extremism">Countering violent extremism</Link>.
          </p>
          <p>
            The model is designed to be adapted to local realities, not imposed
            on them — with perception surveys and baselines on community
            satisfaction in selected communities as its starting point.
          </p>
          <div className="source-note">
            <strong>Sources:</strong> ICoCA CSO profile (2023) and Private Security
            Observatory member profile (2023) for the Community Safety Model;
            Linda Omanya, 2015 Africa Prosperity Summit presentation notes;
            CRI-EA portfolio note for the 2016 Eastleigh / Garissa / Kondele
            pilot and the Utumishi Sauti Mashinani Platform.
          </div>
        </div>
      </section>
    </>
  );
}
