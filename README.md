# Usalama Reforms Forum — Website

A modern Next.js website for Usalama Reforms Forum, a Kenyan public policy
and research organisation working on security sector governance and reform.

Live at https://www.usalamaforum.or.ke (domain registered 8 December 2026,
Truehost, 1 year; Vercel project `usalama-reforms-forum`, team
`morris254s-projects`). The old address
https://usalama-reforms-forum.vercel.app still works.

## What this site is

A draft rebuild, built from public sources (see below). It is **not** an
official publication of the Forum until the Forum confirms its current
leadership, programmes, publications and contact details.

- Home, About, Programmes (6 strands), Partners, Publications & research,
  News & insights, Focus areas, Community Safety Model, Contact
- No backend, no database, no tracking. The contact form composes a mailto
  link to `info@usalamaforum.org` — nothing is stored on the site.
- Logo: the Forum's official lockup, supplied by Morris, at `public/logo.webp`
  (transparent background, verified readable on white). It is used in the
  site header. The footer stays text-only because the lockup's black
  lettering would not read on the dark footer background.

## Deliberate non-claims

- **Partner logos:** real official logos, taken from the organisations'
  official websites or Wikimedia Commons (sources in "Partner logos"
  below). Organisations with no genuine standalone logo are shown as
  styled text badges — no logo was drawn or recreated. Partners are not
  presented as donors unless a source explicitly marks them as funders.
- **No phone number:** the two numbers in public sources conflict, and the
  newer one is printed without a country code. No phone is published.
- **No social media links:** no verified social-media account for the Forum
  was found. None is linked.
- **No registration number or legal form:** none was found in any public
  source; the 2016 registration is stated without a number.
- **Leadership is dated:** Caleb Wanga is named National Coordinator on the
  strength of ICoCA profiles (2020, 2023) and his signature on the 2025 VPI
  report (submitted 10 April 2026). Press also calls him Executive Director —
  the About page notes the variation. Team size ("four officers") is a 2023
  figure and is labelled as such.
- **Office address:** the most recent public listing (2023) — Hurlingham
  Plaza, 4th floor, Argwings Kodhek Road, P.O. Box 21202-00505, Nairobi — is
  shown labelled as such; an older listing gives a different address.
- **News page:** no official blog or news archive was found (the old official
  site loaded blank on 8 December 2026). The News page collects dated,
  sourced press and coalition mentions and says so; it is not the Forum's
  own blog.
- **VPI membership:** described as participant, with full membership
  recommended in 2024 — the exact current status was not confirmed.
- **No invented metrics:** the 2025 extractive-sectors work is reported
  qualitatively, as the VPI report does; no numbers of people trained or
  sites are claimed.
- Usalama Reforms Forum is **not** the government's Jukwaa la Usalama county
  forums initiative (2025), **not** Usalama Africa / ACSGRE, **not** the
  2014 MPs' Usalama Kenya Forum, and **not** Operation Usalama Watch (2014)
  or the 2026 "Usalama Awards". The About page says this explicitly.

## Sources

Research report (8 December 2026) at
`~/workspace/research_notes/usalama-reforms-forum-research-20261208-0645/report.md`
is the only source for the site's facts. Key sources:

- ICoCA, "USALAMA REFORMS FORUM, KENYA" (2020): https://icoca.ch/2020/01/07/pillar-profile-usalama-reforms-forum-kenya/
- ICoCA, "USALAMA REFORMS FORUM – CSO PROFILE" (2023): https://icoca.ch/2023/06/01/usalama-reforms-forum-cso-profile/
- Grassroots Justice Network profile (vision, mission, values): https://grassrootsjusticenetwork.org/connect/organization/usalama-reforms-forum/
- Private Security Observatory member profile: https://www.privatesecurityobservatory.org/about/members/usalama-reforms-forum.html
- Baseline Study on the Private Security Industry in Kenya (2019): https://www.privatesecurityobservatory.org/media/legacy/Baseline%20Study_Kenya.pdf
- Private security governance guide (March 2022): https://www.privatesecurityobservatory.org/media/pdf/baseline-studies/2022-03-private-security-governance-challenges-kenya.pdf
- ICoCA Kenya Mission Report (6 March 2023): https://icoca.ch/2023/03/06/kenya-mission-report/
- Voluntary Principles 2025 annual report (PDF, submitted 10 April 2026): https://www.voluntaryprinciples.org/wp-content/uploads/2026/07/Usalama-Reformsn-Forum-Annual-Report-2025.pdf
- Akvo RSR organisation listing: http://rsr.akvo.org/en/organisation/2441/

## Partner logos

The logos on `/partners` and the home page "Working with others" strip are
the organisations' own official marks, downloaded 8 December 2026 from
their official websites or Wikimedia Commons (where the file is the
organisation's genuine logo). Files live in `public/images/partners/`.
Logos remain the property of their owners.

| Organisation | File | Source |
|---|---|---|
| DCAF | `dcaf.png` | https://www.dcaf.ch/sites/default/files/DCAFlogo-2026.png |
| UK Government (CSSF) | `uk-government.svg` | https://upload.wikimedia.org/wikipedia/en/8/88/UK_Government_logo.svg (from an official gov.uk publication) |
| UNDP | `undp.svg` | https://upload.wikimedia.org/wikipedia/commons/9/9f/UNDP_logo.svg |
| Open Society Foundations (OSIEA) | `osiea.svg` | https://upload.wikimedia.org/wikipedia/commons/4/4b/Open_Society_Foundations_Logo.svg |
| ICoCA | `icoca.png` | https://icoca.ch/wp-content/uploads/2024/05/ICoCA_2022_Full-White-Text@3x-1024x459.png |
| National Police Service (NPS) | `nps-kenya.png` | http://www.nationalpolice.go.ke/sites/default/files/nps-logo_1_0.png (Morris supplied the same lockup 2026-12-08 at 512px; the existing 1800px file was kept) |
| National Police Service Commission (NPSC) | `npsc-kenya.png` | https://npsc.go.ke/wp-content/uploads/2020/07/npsclogo.png |
| Independent Policing Oversight Authority (IPOA) | `ipoa-kenya.jpg` | Supplied by Morris 2026-12-08 — full official lockup (coat of arms + IPOA letters + full name), white background shown on a white tile (`white: true`) |
| Commission for the Implementation of the Constitution (CIC) | `cic.jpg` | Supplied by Morris 2026-12-08 — official lockup, white background shown on a white tile (`white: true`) |
| Centre for Research and Innovations in East Africa (CRI-EA) | `cri-east-africa.png` | Supplied by Morris 2026-12-08 — official globe wordmark (transparent PNG) |
| Protective Services Industry Association (PSIA) | `psia.png` | Supplied by Morris 2026-12-08 — official mark (transparent PNG) |
| Kenya National Commission on Human Rights (KNCHR) | `knchr.png` | https://www.knchr.org/Portals/0/Logo.png |
| National Crime Research Centre (NCRC) | `ncrc-kenya.png` | https://www.crimeresearch.go.ke/wp-content/uploads/2025/02/UpdatedNCRC_Logo.jpg |
| Fight for Peace International | `fight-for-peace.png` | https://fightforpeace.net/wp-content/uploads/2026/09/cropped-FFP-New-Logo-No-Background-192x192.png |
| Embassy of Switzerland in Nairobi | `switzerland.svg` | https://upload.wikimedia.org/wikipedia/commons/9/95/Coat_of_arms_of_Switzerland.svg (Swiss federal arms; the FDFA site blocked downloads) |
| Democracy Without Borders | `democracy-without-borders.svg` | https://www.democracywithoutborders.org/files/dwb_logo.svg |
| Saferworld | `saferworld.svg` | Supplied by Morris 2026-12-08 — official white wordmark lockup ("SAFERWORLD" + "PREVENTING VIOLENT CONFLICT. BUILDING SAFER LIVES."), shown on a navy tile (`dark: true`) because the mark is white |
| African Private Security Governance Observatory | `psg-observatory.png` | https://www.privatesecurityobservatory.org/media/images/logo/en.png |
| Africa Coalition for Corporate Accountability (ACCA) | `acca.png` | https://accahumanrights.org/images/logo/accalogo.png |
| Voluntary Principles Initiative (VPI) | `vpi.png` | https://www.voluntaryprinciples.org/wp-content/themes/voluntaryprinciples2019/img/logo@2x.png |
| Grassroots Justice Network | `grassroots-justice-network.png` | https://grassrootsjusticenetwork.org/wp-content/uploads/2026/06/navigation-logo-black.png |
| Ethical Trading Initiative (ETI) | `eti.svg` | https://www.ethicaltrade.org/themes/custom/eti/dist/images/svg/logos/eti/eti-logo.svg |

Display notes: DCAF and ICoCA serve white versions of their marks, so they
are shown on navy tiles; KNCHR's orange mark is also on a navy tile for
contrast. UNDP's lockup is vertical, so it gets a taller frame. The
Observatory logo has a solid green background. ACCA (220px) and Grassroots
Justice Network (196px) are the only sizes their official sites serve.
VPI's official logo is greyscale. CIC and IPOA logos have white
backgrounds, so they sit on white tiles (`white: true`). The footer uses a
white version of the Forum logo (`logo-white.png`), made from the official
lockup (all-white silhouette, built 2026-12-08).

Text-badge fallbacks (no genuine standalone logo found — shown as a styled
text badge, not a drawn logo):
- DCAF SHRIM — a multi-donor trust fund with no own mark.
- NPS Internal Affairs Unit — uses the NPS logo (no standalone IAU mark).
- Police Reforms Working Group–Kenya — coalition with no website or logo.
- Outstanding Police Service Awards (OPSA) Steering Committee — an awards programme, not an organisation with a brand.
- Private security providers and industry associations — a generic grouping, not one organisation.

## Photographs

Card photos come from two sources:

**Real photographs of Kenya (Wikimedia Commons)** — in `public/images/kenya/`:
- `nairobi-skyline.jpg` — Nairobi skyline (KICC visible). Photo: Cynthia Omondi, CC BY 4.0. Source: https://commons.wikimedia.org/wiki/File:Skyline_of_Nairobi_05.jpg
- `kicc.jpg` — Kenyatta International Convention Centre, Nairobi. Photo: IndicibleEspace, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Kenyatta_International_Convention_Centre,_Nairobi,_by_Karl_Henrik_N%C3%B8stvik_architect,_general.jpg
- `supreme-court.jpg` — Supreme Court of Kenya, Nairobi (KICC behind). Photo: Francis Akuka for the Wikimedia Foundation, CC0. Source: https://commons.wikimedia.org/wiki/File:Supreme_Court_of_Kenya_05.jpg
- `parliament.jpg` — Parliament Buildings, Nairobi. Photo: Jorge Láscar, CC BY-SA 2.0. Source: https://commons.wikimedia.org/wiki/File:Parliament_Buildings,_Nairobi,_Kenya-21April2010.jpg
- `kenyatta-avenue.jpg` — Kenyatta Avenue, Nairobi (matatus, traffic police, city towers). Photo: Bahnfrend, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Kenyatta_Avenue,_Nairobi,_2025_(03).jpg
- `uhuru-gardens.jpg` — Uhuru Gardens National Monument and Museum, Nairobi. Photo: Netram01, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Uhuru-Gardens-National-Monument-and-Museum-Nairobi.jpg

**Generated illustrative photographs** (made for this site; not real places, people or events) — hero slider `public/images/slide-1.jpg` (community forum), `slide-2.jpg` (guards at a building entrance, Nairobi dusk), `slide-3.jpg` (mining landscape, western Kenya), and `public/images/programmes/police-reform.webp`, `countering-violent-extremism.webp`, `crime-research.webp`. These are reused on programme, focus-area and community-safety cards where no suitable real photograph was found.

## Design system

`DESIGN.md` is the source of truth for every UI decision on this site
(direction, tokens, components, do's and don'ts). In short: Warm Swiss
Editorial adapted to the Forum brand — warm ivory paper, hairline rules
instead of cards, numbered editorial rows, one green accent used only at
decision points, no shadows anywhere, radius capped at 2px.

Type is self-hosted (Latin subsets, `font-display: swap`):
`public/fonts/fraunces-latin.woff2` (Fraunces, display) and
`public/fonts/archivo-latin.woff2` (Archivo, body/UI). Both are open
SIL OFL fonts from Google Fonts, downloaded 2026-12-08.

The design was audited with the free Anti-Slop Design scanner
(2026-12-08): 41/100 (grade C) before the revamp, 7/100 (grade A,
zero high findings) after. The one remaining low finding is the
programme/about cards, which are discrete destinations with photos —
kept deliberately.

## Develop

```bash
npm install
npm run dev
npm run build
```

## Deploy

Deployed on Vercel from this repository (Git-linked, auto-deploy on push to
`main`). No environment variables required. Custom domain usalamaforum.or.ke
is registered at Truehost; Vercel does not sell .or.ke domains.
