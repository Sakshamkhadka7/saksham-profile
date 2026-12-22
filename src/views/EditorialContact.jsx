"use client";

import { useState } from "react";
import axios from "../api/axiosInstance";

const fields = [
  ["name", "Name", "text", 100, 2],
  ["email", "Email", "email", 254],
  ["subject", "Subject", "text", 200, 3],
];

export default function EditorialContact({ profile }) {
  const email = profile.email || "sakshamkhadka@gmail.com";
  const [copy, setCopy] = useState("");
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState("");

  async function submit(event) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    setPending(true);
    setFeedback("");
    try {
      const { data } = await axios.post("/contact/submit", Object.fromEntries(new FormData(form)));
      if (!data.success) throw new Error("Submission was not accepted.");
      form.reset();
      setFeedback("Message received. Thank you for getting in touch.");
    } catch (error) {
      const apiMessage = error.response?.data?.message;
      setFeedback(error.response?.status === 429
        ? "Too many attempts. Please try again later."
        : apiMessage || "Your message could not be sent. Please retry or email me directly.");
    } finally {
      setPending(false);
    }
  }

  return <div className="site-shell editorial">
    <header className="contact-heading">
      <p className="eyebrow">Contact</p>
      <h1 className="display" data-hero-line>Have something<br />in mind?</h1>
    </header>
    <div className="editorial-split editorial-section">
      <section className="contact-details" data-reveal>
        <h2>Write to me</h2>
        <p>{profile.availability || "I’m open to discussing web development projects, internships and collaborations."}</p>
        <a className="text-link" href={`mailto:${email}`}>{email}</a>
        <button type="button" className="button-line" onClick={async () => {
          try { await navigator.clipboard.writeText(email); setCopy("Email copied."); }
          catch { setCopy("Copy unavailable. You can select the address above."); }
        }}>Copy email</button>
        <p role="status">{copy}</p>
        <p className="muted">{profile.location || "Kathmandu, Nepal"}</p>
        <div className="editorial-links">
          <a className="text-link" href={profile.github || "https://github.com/Sakshamkhadka7"}>GitHub</a>
          <a className="text-link" href={profile.linkedin || "https://www.linkedin.com/in/saksham-khadka-9981a4328/"}>LinkedIn</a>
          <a className="text-link" href={profile.instagram || "https://instagram.com/sakshamkhadka84"}>Instagram</a>
        </div>
      </section>
      <form className="editorial-form" onSubmit={submit} data-reveal>
        {fields.map(([name, label, type, length, minLength]) => <label key={name}>{label}<input required name={name} type={type} minLength={minLength} maxLength={length} autoComplete={name === "subject" ? undefined : name} /></label>)}
        <label>Message<textarea required name="message" rows={5} minLength={10} maxLength={5000} /></label>
        <div hidden><label>Leave blank<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        <button className="button-solid" disabled={pending}>{pending ? "Sending…" : "Send message"}</button>
        <p role="status">{feedback}</p>
      </form>
    </div>
  </div>;
}
