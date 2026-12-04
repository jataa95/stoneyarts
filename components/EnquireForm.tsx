"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { works } from "@/lib/works";

// Builds an email from the form and opens the visitor's mail app.
export default function EnquireForm() {
  const [interest, setInterest] = useState("commission");
  const [hint, setHint] = useState(`Opens your email app with the message ready to send to ${site.email}.`);

  useEffect(() => {
    const w = new URLSearchParams(window.location.search).get("work");
    if (w) setInterest(w);
  }, []);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const sel = e.currentTarget.querySelector<HTMLSelectElement>("select")!;
    const about = sel.options[sel.selectedIndex].text.trim();
    const body = [
      String(f.get("message") || ""),
      "",
      `Interested in: ${about}`,
      `Based in / shipping to: ${f.get("location") || "-"}`,
      "",
      `${f.get("name")} · ${f.get("email")}`,
    ].join("\n");
    const subject = `Enquiry: ${about}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setHint("Your email app should open now. If it doesn't, message the studio on Instagram.");
  };

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="form__row">
        <label className="field">
          <span>Your name</span>
          <input required autoComplete="name" placeholder="Your name" name="name" />
        </label>
        <label className="field">
          <span>Email</span>
          <input type="email" required autoComplete="email" placeholder="you@example.com" name="email" />
        </label>
      </div>
      <div className="form__row">
        <label className="field">
          <span>I&apos;m interested in</span>
          <select name="interest" value={interest} onChange={(e) => setInterest(e.target.value)}>
            <optgroup label="Work with the studio">
              <option value="commission">A commissioned painting</option>
              <option value="custom-wearable">Custom jeans, jacket or cap</option>
              <option value="collab">Press or collaboration</option>
              <option value="other">Something else</option>
            </optgroup>
            <optgroup label="A work on this site">
              {works.map((w) => (
                <option key={w.slug} value={w.slug}>{w.title}</option>
              ))}
            </optgroup>
          </select>
        </label>
        <label className="field">
          <span>Based in / shipping to</span>
          <input autoComplete="country-name" placeholder="City, country" name="location" />
        </label>
      </div>
      <label className="field">
        <span>Tell the story</span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="What should it hold: a portrait, a character, a city, a feeling? Canvas or something to wear? Any size in mind?"
        />
      </label>
      <div className="form__foot">
        <button className="btn btn--red" type="submit">Send enquiry</button>
        <p className="form__hint" role="status">{hint}</p>
      </div>
    </form>
  );
}
