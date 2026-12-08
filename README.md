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

- **No partner logos yet:** no partner logos were supplied or verified.
  Partners, funders and members are shown as styled text badges, with a note
  on the Partners page that logos will be added once confirmed by the Forum.
  Partners are not presented as donors unless a source explicitly marks them
  as funders.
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
