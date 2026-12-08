import Link from "next/link";
import {
  ChartIcon,
  CompassIcon,
  DocumentIcon,
  EyeIcon,
  MegaphoneIcon,
  PeopleIcon,
  ScaleIcon,
  ShieldIcon,
  TargetIcon,
} from "../../../components/icons";

const eras: {
  years: string;
  title: string;
  intro: string;
  items: { year: string; title: string; body: string; Icon: typeof PeopleIcon }[];
}[] = [
  {
    years: "2008 – 2011",
    title: "Foundations",
    intro: "A coalition forms around the constitution — and starts watching how policing works.",
    items: [
      {
        year: "2008",
        title: "Founded as a coalition",
        body: "Local, national and international organisations come together as the Usalama Reforms Forum, to consolidate public views into Kenya's new constitution. Saferworld is a founding member.",
        Icon: PeopleIcon,
      },
      {
        year: "2010",
        title: "A new constitution",
        body: "The constitution the coalition fed into is enacted in 2010, reshaping the basis for security sector reform. Usalama begins engaging on private security governance the same year, and starts Police Station Visitors Week.",
        Icon: ScaleIcon,
      },
      {
        year: "2011",
        title: "Watching police recruitment",
        body: "With the Commission for the Implementation of the Constitution and other organisations, Usalama launches the Police Recruitment Watch Centre on 26 April 2011, monitoring the national recruitment exercise in 286 centres. Peter Kariuki chairs the Forum, with Jacob Atiang on the secretariat and Philip Onguje as coordinator.",
        Icon: EyeIcon,
      },
    ],
  },
  {
    years: "2012 – 2016",
    title: "Building the programme",
    intro: "Three years of police-reform work with Saferworld, then registration and a new law.",
    items: [
      {
        year: "2012",
        title: "The Saferworld programme begins",
        body: "“Institutionalising Comprehensive Police Reforms in Kenya” runs from February 2012 to January 2015 with Saferworld. The “Communities and their Police Station” study is commissioned with the National Police Service, and Police Station Visitors Week assesses 12 stations.",
        Icon: DocumentIcon,
      },
      {
        year: "2014",
        title: "Reform status & organised crime",
        body: "The Forum publishes its report on the status of police reforms in Kenya, and releases its organised crime report in December 2014. The Open Society Foundations describe Usalama as a coalition of fourteen Kenyan non-governmental groups.",
        Icon: ChartIcon,
      },
      {
        year: "2015",
        title: "Submissions & briefings",
        body: "A joint response to the Commission for the Implementation of the Constitution on the National Police Service Proposed Regulations (10 February 2015), and two briefings with Saferworld — “Institutionalising police reforms in Kenya” and “A decade of police reforms”. Linda Omanya is Coordinator of the Forum.",
        Icon: DocumentIcon,
      },
      {
        year: "2016",
        title: "Registered — and a new law",
        body: "Usalama is registered as an organisation. The Private Security Regulation Act is adopted the same year, after Usalama mobilised public participation in developing the legislation. The countering violent extremism pilot runs January–August in Eastleigh, Garissa town and Kondele, and Usalama becomes a civil society member of ICoCA in September.",
        Icon: ShieldIcon,
      },
    ],
  },
  {
    years: "2019 – 2023",
    title: "Evidence & standards",
    intro: "Research that sets the baseline, and international standards for private security.",
    items: [
      {
        year: "2019",
        title: "Baseline Study",
        body: "The Baseline Study on the Private Security Industry in Kenya is published with DCAF support and launched on 15 May 2019 at Ngong Hills Hotel, Nairobi. Usalama hosts the African Private Security Conference in Nairobi the same year.",
        Icon: ChartIcon,
      },
      {
        year: "2020",
        title: "Regional mapping",
        body: "With ICoCA, Usalama maps private security stakeholders across Kenya, Uganda, Tanzania, Rwanda and South Sudan.",
        Icon: CompassIcon,
      },
      {
        year: "2022",
        title: "Civil society guide",
        body: "“Private security governance challenges and the relevance of international norms and best practices: a guide for civil society and media, Kenya” is published in March 2022 with DCAF and the Private Security Governance Observatory, alongside resolutions for good private security governance during the 2022 elections.",
        Icon: DocumentIcon,
      },
      {
        year: "2023",
        title: "Round table",
        body: "On 28 February 2023 Usalama and ICoCA hold a round table in Nairobi on international frameworks for private security governance, followed by the Kenya Mission Report on 6 March. The team stands at four officers.",
        Icon: PeopleIcon,
      },
    ],
  },
  {
    years: "2026 – Today",
    title: "Rights & accountability",
    intro: "Human rights in extractive-sector security — and the Forum's voice in national debates.",
    items: [
      {
        year: "2026",
        title: "Annual Report to the Voluntary Principles Initiative",
        body: "Submitted on 10 April 2026, covering 2025: community engagement in resource-rich regions, capacity building for security actors, and policy advocacy in western Kenya, the coast and Migori County.",
        Icon: DocumentIcon,
      },
      {
        year: "2026",
        title: "Speaking up in coalition",
        body: "Usalama stands among the member organisations of the Police Reforms Working Group–Kenya in its 10 September 2026 statement on forced business shutdowns for non-Kenyans.",
        Icon: MegaphoneIcon,
      },
      {
        year: "Today",
        title: "Kenya and East Africa",
        body: "Based in Nairobi, Usalama works nationally and in counties, with communities as key pillars of engagement, and across the East African region. Caleb Wanga is National Coordinator.",
        Icon: TargetIcon,
      },
    ],
  },
];

export default function History() {
  let n = 0;
  return (
    <>
      <section className="page-hero page-hero--media" style={{ backgroundImage: "linear-gradient(90deg, rgba(10,37,64,0.97) 0%, rgba(10,37,64,0.88) 60%, rgba(10,37,64,0.62) 100%), url(/images/kenya/uhuru-gardens.jpg)" }}>
        <span className="page-echo" aria-hidden="true">History</span>
        <div className="wrap page-hero-inner">
          <div className="section-kicker"><span>About · History</span></div>
          <h1>Our history</h1>
          <p>From the 2008 coalition to today.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <p className="section-intro">
            Usalama Reforms Forum was founded in 2008 as a coalition of civil
            society organisations working together to provide input into
            Kenya&apos;s new constitution, enacted in 2010 — consolidating public
            views to be included in it. It was later registered as an
            organisation in 2016. Saferworld is a founding member of the Forum,
            and the Open Society Foundations described it in 2014 as a coalition
            of fourteen Kenyan non-governmental groups.
          </p>
          <div className="lineage">
            {eras.map((era) => (
              <section className="lineage-era" key={era.title}>
                <div className="lineage-era-head">
                  <span className="lineage-era-years">{era.years}</span>
                  <h2>{era.title}</h2>
                  <p>{era.intro}</p>
                </div>
                <ol className="lineage-list">
                  {era.items.map((item) => {
                    const isToday = item.year === "Today";
                    const tint = `tint-${(n % 4) + 1}`;
                    n += 1;
                    return (
                      <li className="lineage-item" key={`${item.year}-${item.title}`}>
                        <span className="lineage-year">{item.year}</span>
                        <span className="lineage-rail" aria-hidden="true"><span className="lineage-dot" /></span>
                        <article className={`card lineage-card ${isToday ? "lineage-card--today" : tint}`}>
                          <span className="card-icon"><item.Icon className="card-icon-svg" /></span>
                          <h3>{item.title}</h3>
                          <p>{item.body}</p>
                        </article>
                      </li>
                    );
                  })}
                </ol>
              </section>
            ))}
          </div>
          <p style={{ marginTop: 32 }}>
            <Link href="/about">← Back to About Usalama</Link> · <Link href="/about/vision-mission-values">Vision, mission &amp; values →</Link>
          </p>
        </div>
      </section>
    </>
  );
}
