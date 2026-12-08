"use client";

import Link from "next/link";
import { useCallback, useState, type KeyboardEvent } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "./icons";

// Slider images: a mix of the Forum's own event photographs
// (public/images/real/*.jpg, supplied by the Forum) and generated
// stand-in photographs (public/images/slide-*.jpg). Each slide keeps a
// navy gradient behind the photo, so the slide stays readable even if
// an image file is missing.
//
// Manual slider: no auto-advance, no crossfade, no entrance animation
// and no zoom — slides switch instantly on arrows, dots or ←/→ keys.
const slides = [
  {
    image: "/images/slide-1.jpg",
    kicker: "Community safety",
    title: "Democratic policing for Kenya: our security, our agenda.",
    body: "Usalama Reforms Forum brings citizens, civil society and security institutions together so that security agencies serve the people — and are accountable to them.",
    cta: { href: "/about", label: "Who we are" },
    alt: "A community safety forum meeting in a circle of chairs under an acacia tree",
  },
  {
    image: "/images/real/guard-gate.jpg",
    kicker: "Private security governance",
    title: "Accountable private security, governed by international standards.",
    body: "From the 2019 Baseline Study to the 2022 civil society guide — research and advocacy for a regulated private security industry in Kenya.",
    cta: { href: "/programmes/private-security", label: "Explore the programme" },
    alt: "A private security guard in a high-visibility vest at a gate in Nairobi",
  },
  {
    image: "/images/slide-3.jpg",
    kicker: "Human rights in extractive sectors",
    title: "Responsible security where Kenya's resources are mined.",
    body: "Voluntary Principles work with communities, security providers and companies in western Kenya, the coast and Migori County.",
    cta: {
      href: "https://www.voluntaryprinciples.org/wp-content/uploads/2026/07/Usalama-Reformsn-Forum-Annual-Report-2025.pdf",
      label: "Read the 2025 report",
      external: true,
    },
    alt: "Small-scale gold-mining landscape in western Kenya at golden hour",
  },
  {
    image: "/images/real/capacity-building-group.jpg",
    kicker: "Capacity building",
    title: "Building capacity for civil society and media.",
    body: "Training civil society and media on private security governance in Kenya — the Forum's capacity-building work with the Private Security Governance Observatory.",
    cta: { href: "/programmes/private-security", label: "Explore the programme" },
    alt: "Participants of a Usalama capacity-building session on private security governance, group photo in front of the Forum's banner",
  },
  {
    image: "/images/real/guide-launch.jpg",
    kicker: "Publications & research",
    title: "The 2022 civil society guide, launched.",
    body: "Private security governance challenges and the relevance of international norms and best practices — a guide for civil society and media, Kenya.",
    cta: {
      href: "https://www.privatesecurityobservatory.org/media/pdf/baseline-studies/2022-03-private-security-governance-challenges-kenya.pdf",
      label: "Read the guide (PDF)",
      external: true,
    },
    alt: "The 2022 private security governance guide being presented at its launch",
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);

  const go = useCallback((next: number) => {
    setIndex(((next % slides.length) + slides.length) % slides.length);
  }, []);

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowLeft") go(index - 1);
    if (e.key === "ArrowRight") go(index + 1);
  };

  return (
    <section
      className="slider"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured work"
      onKeyDown={onKeyDown}
    >
      {slides.map((s, i) => (
        <div
          key={s.image}
          className={`slide${i === index ? " active" : ""}`}
          aria-hidden={i !== index}
          role="img"
          aria-label={i === index ? s.alt : undefined}
        >
          <div
            className="slide-bg"
            aria-hidden="true"
            style={{ backgroundImage: `linear-gradient(100deg, rgba(10,37,64,0.92) 0%, rgba(10,37,64,0.62) 55%, rgba(10,37,64,0.25) 100%), url(${s.image})` }}
          />
          <div className="wrap slide-inner">
            <span className="eyebrow">{s.kicker}</span>
            <h1>{s.title}</h1>
            <p className="lede">{s.body}</p>
            <div className="btn-row">
              {s.cta.external ? (
                <a href={s.cta.href} className="btn btn-primary" target="_blank" rel="noreferrer">
                  {s.cta.label}
                </a>
              ) : (
                <Link href={s.cta.href} className="btn btn-primary">
                  {s.cta.label}
                </Link>
              )}
              {i !== 0 && (
                <Link href="/programmes" className="btn btn-ghost">
                  All programmes
                </Link>
              )}
            </div>
          </div>
        </div>
      ))}

      <div className="slider-controls">
        <button
          type="button"
          className="slider-arrow"
          aria-label="Previous slide"
          onClick={() => go(index - 1)}
        >
          <ArrowLeftIcon className="slider-arrow-icon" />
        </button>
        <div className="slider-dots" role="tablist" aria-label="Choose slide">
          {slides.map((s, i) => (
            <button
              key={s.image}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Slide ${i + 1}: ${s.kicker}`}
              className={`slider-dot${i === index ? " active" : ""}`}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <span className="slider-count" aria-hidden="true">
          {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
        </span>
        <button
          type="button"
          className="slider-arrow"
          aria-label="Next slide"
          onClick={() => go(index + 1)}
        >
          <ArrowRightIcon className="slider-arrow-icon" />
        </button>
      </div>
    </section>
  );
}
