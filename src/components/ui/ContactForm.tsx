"use client";

import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { ArrowRight, Check, Send } from "lucide-react";
import { leadFormSchema, leadItems, leadInterests, leadPrefillSchema } from "@/lib/lead-schema";

type ContactValues = {
  name: string;
  email: string;
  phone: string;
  company: string;
  interest: string;
  product: string;
  message: string;
};

const emptyValues: ContactValues = {
  name: "",
  email: "",
  phone: "",
  company: "",
  interest: "General inquiry",
  product: "",
  message: "",
};
const prefillStorageKey = "ruvexon.chatbot-prefill.v1";

export default function ContactForm() {
  const [values, setValues] = useState<ContactValues>(emptyValues);
  const [source, setSource] = useState<"chatbot" | "contact">("contact");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("source") === "chatbot") {
      setSource("chatbot");
    }

    try {
      const raw = window.sessionStorage.getItem(prefillStorageKey);
      if (!raw) return;
      const parsed = leadPrefillSchema.safeParse(JSON.parse(raw));
      window.sessionStorage.removeItem(prefillStorageKey);
      if (parsed.success) {
        setValues({
          name: parsed.data.name,
          email: parsed.data.email,
          phone: parsed.data.phone,
          company: parsed.data.company,
          interest: parsed.data.interest,
          product: parsed.data.product,
          message: parsed.data.message,
        });
      } else {
        setError("Chat details could not be restored. Please review and enter your details below.");
      }
    } catch {
      setError("Chat details could not be restored. Please review and enter your details below.");
    }
  }, []);

  function updateField(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value } = event.currentTarget;
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const website = new FormData(event.currentTarget).get("website");
    const parsed = leadFormSchema.safeParse({ ...values, source, consent, website });
    if (!parsed.success) {
      setError("Check your details, selected interest and consent, then try again.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const result: unknown = await response.json();
      if (!response.ok || !result || typeof result !== "object" || !("ok" in result) || result.ok !== true) {
        const message = result && typeof result === "object" && "error" in result && typeof result.error === "string"
          ? result.error
          : "We could not send your enquiry. Please try again later.";
        setError(message);
        return;
      }
      setSubmitted(true);
      setConsent(false);
    } catch {
      setError("We could not reach the enquiry service. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return <div className="contact-form-wrap">
    {submitted ? <div className="form-success" role="status"><span className="success-icon"><Check size={22} /></span><h2>Thanks for reaching out.</h2><p>Your enquiry was sent to the RUVEXON team. We appreciate you getting in touch.</p><button className="text-button" onClick={() => { setSubmitted(false); setValues(emptyValues); setConsent(false); }}>Send another message <ArrowRight size={15} /></button></div> :
      <form className="contact-form" onSubmit={submit} aria-busy={submitting}>
        <span className="eyebrow">START A CONVERSATION</span><h2>Tell us what you&apos;re working on.</h2><p>Share a little context and the RUVEXON team can help you think through the next step.</p>
        <div className="form-grid">
          <label>Full name<input name="name" autoComplete="name" minLength={2} maxLength={100} value={values.name} onChange={updateField} required /></label>
          <label>Work email<input name="email" type="email" autoComplete="email" maxLength={254} value={values.email} onChange={updateField} required /></label>
          <label>Phone number<input name="phone" type="tel" autoComplete="tel" minLength={7} maxLength={24} pattern="\+?[0-9][0-9\s\(\)\.\-]*" value={values.phone} onChange={updateField} required /></label>
          <label>Company<input name="company" autoComplete="organization" maxLength={120} value={values.company} onChange={updateField} /></label>
          <label>Area of interest<select name="interest" value={values.interest} onChange={updateField} required>{leadInterests.map((interest) => <option key={interest} value={interest}>{interest}</option>)}</select></label>
          <label>Product or service<select name="product" value={values.product} onChange={updateField}><option value="">Not specified</option>{leadItems.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
          <label className="form-full">How can we help?<textarea name="message" rows={4} maxLength={2000} placeholder="A few details about your project or challenge..." value={values.message} onChange={updateField} required /></label>
        </div>
        <div className="contact-honeypot" aria-hidden="true"><label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        <label className="contact-consent"><input type="checkbox" checked={consent} onChange={(event) => setConsent(event.currentTarget.checked)} required />I agree to share these details with RUVEXON so the team can respond to my enquiry.</label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button type="submit" className="button button-primary" disabled={submitting}>{submitting ? "Sending…" : "Send inquiry"} <Send size={16} /></button>
        <span className="form-disclaimer">Your details are sent securely to the RUVEXON team to respond to this enquiry. Please do not include sensitive personal information.</span>
      </form>}
  </div>;
}
