"use client";
import { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("General enquiry");
  const [message, setMessage] = useState("");

  const mailto = `mailto:info@usalamaforum.org?subject=${encodeURIComponent(
    `[Website] ${subject} — ${name}`
  )}&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`;

  return (
    <>
      <section className="page-hero">
        <span className="page-echo" aria-hidden="true">Contact</span>
        <div className="wrap page-hero-inner">
          <div className="section-kicker"><span>Contact</span></div>
          <h1>Contact us</h1>
          <p>We&apos;d like to hear from communities, partners, researchers and the media.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid-2">
          <div>
            <h2>Get in touch</h2>
            <p><strong>Email:</strong> <a href="mailto:info@usalamaforum.org">info@usalamaforum.org</a></p>
            <p><strong>Location:</strong> Nairobi, Kenya</p>
            <p>
              <strong>Office:</strong><br />
              330 Diani Road (off Ole Odume Road)<br />
              Kilimani, Nairobi, Kenya
            </p>
          </div>
          <form className="form card" onSubmit={(e) => { e.preventDefault(); window.location.href = mailto; }}>
            <h3 style={{ marginTop: 0 }}>Send a message</h3>
            <p style={{ color: "var(--muted)", marginTop: 0 }}>This opens your email app addressed to info@usalamaforum.org. No message is stored on this site.</p>
            <label htmlFor="name">Your name</label>
            <input id="name" required value={name} onChange={(e) => setName(e.target.value)} />
            <label htmlFor="email">Your email</label>
            <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            <label htmlFor="subject">Subject</label>
            <select id="subject" value={subject} onChange={(e) => setSubject(e.target.value)}>
              <option>General enquiry</option>
              <option>Partnership</option>
              <option>Research / media</option>
              <option>Community safety programme</option>
            </select>
            <label htmlFor="message">Message</label>
            <textarea id="message" required value={message} onChange={(e) => setMessage(e.target.value)} />
            <button className="btn btn-primary" style={{ marginTop: 20, border: "none", cursor: "pointer", font: "inherit" }} type="submit">Send via email</button>
          </form>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2>Find us</h2>
          <p className="section-intro">330 Diani Road (off Ole Odume Road), Kilimani, Nairobi.</p>
          <div className="map-frame">
            <iframe
              title="Map — Usalama Reforms Forum office, 330 Diani Road, Kilimani, Nairobi"
              src="https://maps.google.com/maps?q=330%20Diani%20Road%2C%20Kilimani%2C%20Nairobi%2C%20Kenya&z=16&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <p style={{ marginTop: 16 }}>
            <a className="btn btn-primary" href="https://www.google.com/maps/dir/?api=1&destination=330+Diani+Road%2C+Kilimani%2C+Nairobi%2C+Kenya" target="_blank" rel="noreferrer">Get directions</a>
          </p>
        </div>
      </section>
    </>
  );
}
