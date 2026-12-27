import SocialSideRail from "../../components/SocialSideRail";

const items: {
  date: string;
  source: string;
  title: string;
  body: string;
  link?: string;
  image: string;
  imageAlt: string;
}[] = [
  {
    date: "10 September 2026",
    source: "Police Reforms Working Group–Kenya",
    title: "Statement on forced business shutdowns for non-Kenyans",
    body: "Usalama Reforms Forum is listed among the member organisations of the Police Reforms Working Group–Kenya in this press statement on enforcing forced business shutdowns without clear statutory backing or transitional guidelines.",
    link: "https://defenderscoalition.org/press/enforcing-forced-business-shutdowns-for-non-kenyans-without-clear-statutory-backing-or-transitional-guidelines-poses-severe-risks/",
    image: "/images/kenya/kenyatta-avenue.jpg",
    imageAlt: "Kenyatta Avenue, Nairobi",
  },
  {
    date: "11 April 2026",
    source: "World Citizens Australia (Instagram)",
    title: "Caleb Wanga listed as speaker — “Role of Security in Democracy”",
    body: "Listed as “Caleb Wanga (Kenya), National Coordinator, Usalama Reforms Forum” for an online event on 11 April 2026.",
    link: "https://www.instagram.com/p/DWJRUw4j_uJ/",
    image: "/images/real/waridi-speaker.jpg",
    imageAlt: "Speaker at a Usalama event",
  },
  {
    date: "February 2025",
    source: "The Standard",
    title: "“Kenyan officer killed in Haiti as mission faces huge challenges”",
    body: "“Caleb Wanga of Usalama Reforms noted that the mission's challenges go beyond legal and logistical issues.”",
    image: "/images/kenya/parliament.jpg",
    imageAlt: "Parliament Buildings, Nairobi",
  },
  {
    date: "9 October 2024",
    source: "Kenya Human Rights Commission–led letter",
    title: "Civil society resists Kenya's candidacy in the UN Human Rights Council",
    body: "Usalama is among the civil-society signatories opposing Kenya's UN Human Rights Council candidacy.",
    link: "https://citizen.digital/article/civil-society-resists-kenyas-candidacy-in-un-human-rights-council-n351042",
    image: "/images/kenya/kicc.jpg",
    imageAlt: "Kenyatta International Convention Centre, Nairobi",
  },
  {
    date: "13 September 2024",
    source: "The Standard",
    title: "“LSK vows to explore legal options if Masengeli defies court's jail order”",
    body: "Usalama Executive Director Caleb Wanga is quoted in coverage of the Masengeli court-order case.",
    link: "https://www.standardmedia.co.ke/national/article/2001502724/lsk-vows-to-explore-legal-options-if-masengeli-defies-courts-jail-order",
    image: "/images/kenya/supreme-court.jpg",
    imageAlt: "Supreme Court of Kenya, Nairobi",
  },
  {
    date: "2023",
    source: "The Standard",
    title: "“Split police, give APs old roles to rein in insecurity, Kindiki says”",
    body: "“Usalama Reforms Executive Director Caleb Wanga blamed the government for the insecurity.”",
    image: "/images/kenya/nairobi-skyline.jpg",
    imageAlt: "Nairobi skyline",
  },
  {
    date: "October 2022",
    source: "The Standard",
    title: "“Bandit zones: Where junior police officers are sent by seniors to die”",
    body: "Founder Caleb Wanga is quoted on banditry deployments.",
    link: "https://www.standardmedia.co.ke/article/2001458729/bandit-zones-where-junior-police-officers-are-sent-by-seniors-to-die",
    image: "/images/slide-3.jpg",
    imageAlt: "Kenyan landscape",
  },
];

export default function News() {
  const [featured, ...rest] = items;
  return (
    <>
      <section className="page-hero">
        <span className="page-echo" aria-hidden="true">News</span>
        <div className="wrap page-hero-inner">
          <div className="section-kicker"><span>Newsroom</span></div>
          <h1>News &amp; insights</h1>
          <p>Press and coalition mentions of the Forum, newest first.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="social-layout">
            <div className="social-main">
          <p className="section-intro">This page collects public mentions of the Forum in the press and in coalition statements. It is not the Forum&apos;s own blog — the Forum can supply its own news and announcements for this page.</p>
          <article className="card card-media news-feature">
            <span className="card-media-img"><img src={featured.image} alt={featured.imageAlt} /></span>
            <span className="card-body">
              <span className="news-badge">Latest</span>
              <div className="card-date">{featured.date} · {featured.source}</div>
              <h3>{featured.title}</h3>
              <p>{featured.body}</p>
              {featured.link ? (
                <p style={{ marginTop: 10 }}><a href={featured.link} target="_blank" rel="noreferrer">Read the source →</a></p>
              ) : null}
            </span>
          </article>
          <div className="grid-2">
            {rest.map((i) => (
              <article className="card card-media" key={i.title}>
                <span className="card-media-img"><img src={i.image} alt={i.imageAlt} loading="lazy" /></span>
                <span className="card-body">
                  <div className="card-date">{i.date} · {i.source}</div>
                  <h3>{i.title}</h3>
                  <p>{i.body}</p>
                  {i.link ? (
                    <p style={{ marginTop: 10 }}><a href={i.link} target="_blank" rel="noreferrer">Read the source →</a></p>
                  ) : null}
                </span>
              </article>
            ))}
          </div>
            </div>
            <SocialSideRail />
          </div>
        </div>
      </section>
    </>
  );
}
