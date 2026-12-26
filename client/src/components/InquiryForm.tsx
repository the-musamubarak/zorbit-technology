import { EMAIL, WHATSAPP } from "@/data/site";
import { type FormEvent, useState } from "react";

type Status = "idle" | "sending" | "sent" | "failed";

export default function InquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [mailto, setMailto] = useState(`mailto:${EMAIL}`);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (key: string) => String(data.get(key) || "").trim();
    const payload = {
      name: read("name"),
      business: read("business") || undefined,
      email: read("email"),
      phone: read("phone") || undefined,
      service: read("service"),
      details: read("details"),
    };
    setStatus("sending");
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch (error) {
      console.error("[Inquiry] Could not send:", error);
      const body = [
        `Name: ${payload.name}`,
        `Business: ${payload.business || "Not specified"}`,
        `Email: ${payload.email}`,
        `Phone: ${payload.phone || "Not specified"}`,
        `Service needed: ${payload.service}`,
        "",
        payload.details,
      ].join("\n");
      setMailto(`mailto:${EMAIL}?subject=${encodeURIComponent("New Zorbit project inquiry")}&body=${encodeURIComponent(body)}`);
      setStatus("failed");
    }
  };

  return (
    <form className="inquiry-form" onSubmit={submit}>
      <label>Your name<input name="name" type="text" autoComplete="name" maxLength={190} required /></label>
      <label><span>Business <i>(optional)</i></span><input name="business" type="text" autoComplete="organization" maxLength={190} /></label>
      <label>Email<input name="email" type="email" autoComplete="email" maxLength={320} required /></label>
      <label><span>Phone <i>(optional)</i></span><input name="phone" type="tel" autoComplete="tel" maxLength={40} /></label>
      <label className="wide">What do you need?
        <select name="service" required defaultValue="">
          <option value="" disabled>Choose one</option>
          <option>Zorbit Ledger for my shop</option>
          <option>Online store</option>
          <option>Website or web application</option>
          <option>Business software</option>
          <option>Data analysis or dashboard</option>
          <option>Research or consulting</option>
          <option>Training</option>
          <option>Not sure yet</option>
        </select>
      </label>
      <label className="wide">Tell us about it
        <textarea name="details" required rows={5} maxLength={10000} placeholder="What is the problem, and when would you like to start?" />
      </label>
      <div className="wide form-end">
        <button type="submit" className="button button-primary" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send inquiry"}
        </button>
        <p>We use these details only to reply to you.</p>
      </div>
      <div className="wide" role="status">
        {status === "sent" && <p className="form-status">Inquiry sent. We'll reply by email within 24 hours.</p>}
        {status === "failed" && (
          <p className="form-status is-error">
            Your inquiry was not sent. Everything you typed is still here: <a href={mailto}>send it from your email app</a> or <a href={WHATSAPP} target="_blank" rel="noreferrer">message us on WhatsApp</a>.
          </p>
        )}
      </div>
    </form>
  );
}
