"use client";
import { useState } from "react";

const TOPICS = ["General enquiry", "Prayer request", "Visit", "Programs", "Sunday School", "Other"];

export default function ContactForm({ heading, text, successText }) {
  const [state, setState] = useState("idle"); // idle | sending | done | error
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    const fd = new FormData(e.target);
    const payload = {
      name: fd.get("name"),
      contact: fd.get("contact"),
      topic: fd.get("topic"),
      message: fd.get("message"),
      website: fd.get("website"), // honeypot — humans never see/fill this
    };
    setState("sending"); setError("");
    try {
      const r = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) { setState("error"); setError(d.error || "Your enquiry could not be sent. Please try again, or visit us in person at No 9 Umusedeli, Kwale."); return; }
      setState("done");
      e.target.reset();
    } catch {
      setState("error");
      setError("Your enquiry could not be sent — please check your connection and try again, or visit us in person at No 9 Umusedeli, Kwale.");
    }
  }

  if (state === "done") return <div className="contactFormCard contactDone" role="status">
    <span className="featureIcon">✦</span>
    <h3>Enquiry received</h3>
    <p>{successText}</p>
    <button type="button" className="btn outlineDark" onClick={() => setState("idle")}>Send another enquiry</button>
  </div>;

  return <form className="contactFormCard" onSubmit={submit}>
    <h3>{heading}</h3>
    {text && <p className="contactFormText">{text}</p>}
    {state === "error" && <div className="contactError" role="alert">{error}</div>}
    <label>Your name
      <input name="name" required maxLength={100} autoComplete="name" placeholder="Full name" />
    </label>
    <label>Email or phone number
      <input name="contact" required maxLength={120} autoComplete="email" placeholder="So the church can reply to you" />
    </label>
    <label>Topic
      <select name="topic" defaultValue="General enquiry">
        {TOPICS.map(t => <option key={t} value={t}>{t}</option>)}
      </select>
    </label>
    <label>Your message
      <textarea name="message" required rows="5" maxLength={3000} placeholder="Write your enquiry or prayer request…" />
    </label>
    <input className="contactHoneypot" name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
    <button className="btn contactSubmit" disabled={state === "sending"}>
      {state === "sending" ? "Sending…" : "Send enquiry"}
    </button>
  </form>;
}
