"use client";

import { FormEvent, useState } from "react";
import { allSeoPages } from "../data/seoPages";
import { site } from "../lib/site";

export default function ContactForm() {
  const [whatsappUrl, setWhatsappUrl] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const message = [
      `Hello ${site.name},`,
      `My name is ${String(formData.get("name"))}.`,
      `Email: ${String(formData.get("email"))}.`,
      `I'm interested in: ${String(formData.get("service"))}.`,
      `Project details: ${String(formData.get("message"))}.`,
    ].join("\n");
    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
    setWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="form-field">
            <span>Your name</span>
            <input autoComplete="name" maxLength={100} name="name" placeholder="How should we address you?" required />
          </label>
          <label className="form-field">
            <span>Email address</span>
            <input autoComplete="email" maxLength={254} name="email" placeholder="you@company.com" required type="email" />
          </label>
        </div>
        <label className="form-field mt-5">
          <span>What can we help with?</span>
          <select defaultValue="" name="service" required>
            <option disabled value="">Select a service</option>
            {allSeoPages.map((page) => <option key={page.slug} value={page.name}>{page.name}</option>)}
            <option value="Something else">Something else</option>
          </select>
        </label>
        <label className="form-field mt-5">
          <span>Tell us about your project</span>
          <textarea maxLength={2000} minLength={10} name="message" placeholder="Your goals, timeframe and anything else we should know..." required rows={5} />
        </label>
        <button className="button button-dark mt-6 w-full sm:w-auto" type="submit">
          Prepare WhatsApp message <span aria-hidden="true">↗</span>
        </button>
        <p aria-live="polite" className="mt-4 text-xs leading-5 text-muted">
          Your details are not submitted to this website. The button opens WhatsApp with a draft for you to review and send.
        </p>
        {whatsappUrl && (
          <p className="mt-3 text-sm font-medium text-forest">
            If WhatsApp did not open, <a className="underline underline-offset-4" href={whatsappUrl} rel="noopener noreferrer" target="_blank">open your prepared message here</a>.
          </p>
        )}
      </form>
    </div>
  );
}
