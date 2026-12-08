import Link from "next/link";
import { EyeIcon, PeopleIcon, ScaleIcon, ShieldIcon } from "../../../components/icons";

export default function CommunitySafetyProgramme() {
  return (
    <>
      <section className="page-hero">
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
          <div>
            {[
              { n: "01", img: "/images/kenya/supreme-court.jpg", Icon: ScaleIcon, title: "Access to justice", body: "Working through court users committees and elders to make justice reachable for communities." },
              { n: "02", img: "/images/programmes/police-reform.webp", Icon: ShieldIcon, title: "Access to policing & accountability", body: "An accountability team connecting communities with policing services — and a way to challenge them." },
              { n: "03", img: "/images/slide-1.jpg", Icon: PeopleIcon, title: "Community safety initiatives", body: "Youth-based prevention (including out-of-school youth in informal business), school-based prevention (guidance and counselling teachers, student delinquency) and women and gender-based prevention." },
              { n: "04", img: "/images/programmes/crime-research.webp", Icon: EyeIcon, title: "Crime Observatory — the “crime clock”", body: "The chief, children's officer, Administration Police and Kenya Police sharing data on crime trends." },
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
