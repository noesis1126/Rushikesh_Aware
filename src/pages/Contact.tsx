import { useState } from "react";
import emailjs from "@emailjs/browser";
import { PROFILE, SOCIALS } from "../data/profile";

const env = import.meta.env;
const ready = env.VITE_EMAILJS_SERVICE_ID && env.VITE_EMAILJS_TEMPLATE_ID && env.VITE_EMAILJS_PUBLIC_KEY;

export default function Contact() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { location.href = `mailto:${PROFILE.email}`; }
  }

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (!ready) {
      location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent("Portfolio message from " + data.name)}&body=${encodeURIComponent(data.message + "\n\n" + data.email)}`;
      setStatus(`Your email app should open. If it doesn’t, write to ${PROFILE.email}.`);
      return;
    }
    setBusy(true);
    setStatus("");
    setFailed(false);
    try {
      await emailjs.send(env.VITE_EMAILJS_SERVICE_ID, env.VITE_EMAILJS_TEMPLATE_ID, data, { publicKey: env.VITE_EMAILJS_PUBLIC_KEY });
      form.reset();
      setStatus("Message sent. I’ll reply by email.");
    } catch {
      setFailed(true);
      setStatus(`The message wasn’t sent. Please email ${PROFILE.email}.`);
    } finally { setBusy(false); }
  }

  return (
    <div className="relative">
    <div aria-hidden className="wave-bg" />
    <section className="wrap page relative pb-28">
      <h1 data-split className="display h1">Tell me about your project</h1>
      <div className="mt-14 grid gap-16 md:grid-cols-[1.6fr_1fr]">
        <form onSubmit={send} className="border-t border-line">
          <label className="field">Your name<input name="name" required autoComplete="name" /></label>
          <label className="field">Your email<input name="email" type="email" required autoComplete="email" /></label>
          <label className="field">Message<textarea name="message" rows={5} required /></label>
          <button className="pill pill-solid mt-8" disabled={busy} aria-busy={busy}>
            <span className={busy ? "invisible" : ""}>Send message</span>
            {busy && <span className="spinner" role="img" aria-label="Sending" />}
          </button>
          <p role="status" className={`mt-4 ${failed ? "text-red-700" : "text-muted"}`}>{status}</p>
        </form>
        <address className="space-y-8 not-italic">
          <p><span className="text-muted">Email</span><br /><a className="nav-link break-all" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a><br /><button type="button" onClick={copy} aria-live="polite" className="chip mt-3 text-sm">{copied ? "Copied" : "Copy email"}</button></p>
          <p><span className="text-muted">Phone</span><br /><a className="nav-link" href={`tel:${PROFILE.phone.replace(/ /g, "")}`}>{PROFILE.phone}</a></p>
          <ul className="space-y-2">{SOCIALS.map((s) => <li key={s.label}><a className="nav-link" href={s.href} target="_blank" rel="noreferrer">{s.label}</a></li>)}</ul>
        </address>
      </div>
    </section>
    </div>
  );
}
