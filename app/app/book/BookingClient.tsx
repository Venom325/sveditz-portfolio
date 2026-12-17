"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Slot = { start: string; label: string };
type Availability = { date: string; slots: Slot[] };

const pad = (n: number) => String(n).padStart(2, "0");
const dateKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const prettyDate = (value: string) => new Date(`${value}T12:00:00`).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });

export default function BookingClient() {
  const today = new Date();
  const [selectedDate, setSelectedDate] = useState(dateKey(today));
  const [slots, setSlots] = useState<Slot[]>([]);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState<{ meetLink?: string; eventLink?: string } | null>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [leadStatus, setLeadStatus] = useState("");
  const lastSavedLead = useRef("");

  useEffect(() => {
    let active = true;
    setLoading(true); setSelectedSlot(""); setMessage("");
    fetch(`/api/booking/availability?date=${selectedDate}`, { cache: "no-store" })
      .then(async (r) => { const data = await r.json(); if (!r.ok) throw new Error(data.error || "Could not load available times."); return data as Availability; })
      .then((data) => { if (active) setSlots(data.slots || []); })
      .catch((e) => { if (active) setMessage(e.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [selectedDate]);

  // Save a lead automatically after all three fields are valid and typing stops.
  useEffect(() => {
    const name = form.name.trim();
    const email = form.email.trim();
    const phone = form.phone.trim();

    const validName = name.length >= 2 && name.length <= 80;
    const validEmail = email.length <= 120 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const validPhone = /^\+?[0-9\s().-]{7,20}$/.test(phone);

    if (!validName || !validEmail || !validPhone) {
      setLeadStatus("");
      return;
    }

    const leadKey = `${name}|${email.toLowerCase()}|${phone}`;
    if (lastSavedLead.current === leadKey) return;

    const timer = window.setTimeout(async () => {
      setLeadStatus("Saving your details…");
      try {
        const response = await fetch("/api/leads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, phone }),
        });
        const data = await response.json();
        if (!response.ok || !data.success) {
          throw new Error(data.error || "Could not save your details.");
        }
        lastSavedLead.current = leadKey;
        setLeadStatus(data.duplicate ? "Your details are already saved ✓" : "Your details have been saved ✓");
      } catch (error) {
        console.error("Automatic lead capture failed:", error);
        setLeadStatus("Could not save your details. Edit a field to retry.");
      }
    }, 2000);

    return () => window.clearTimeout(timer);
  }, [form]);

  const dates = useMemo(() => Array.from({ length: 21 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i); return { key: dateKey(d), day: d.toLocaleDateString("en-IN", { weekday: "short" }), number: d.getDate(), month: d.toLocaleDateString("en-IN", { month: "short" }) }; }), []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedSlot) { setMessage("Choose an available time first."); return; }
    setSubmitting(true); setMessage("");
    try {
      const response = await fetch("/api/booking/create", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, start: selectedSlot }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Booking failed. Please try another slot.");
      setSuccess(data); setSlots((current) => current.filter((s) => s.start !== selectedSlot));
    } catch (error) { setMessage(error instanceof Error ? error.message : "Something went wrong."); }
    finally { setSubmitting(false); }
  }

  return <main className="booking-page">
    <div className="booking-shell">
      <a className="booking-brand" href="/">SVEDITZ<span>.</span></a>
      {success ? <section className="booking-success">
        <div className="booking-success-icon">✓</div><p className="booking-eyebrow">YOU&apos;RE BOOKED</p>
        <h1>Your call is <em>confirmed.</em></h1>
       <p>You're all set, {form.name}! Your discovery call is confirmed. We've sent the meeting details to your email.</p>
        {success.meetLink && <a className="booking-primary" href={success.meetLink} target="_blank" rel="noreferrer">Open Google Meet ↗</a>}
        {success.eventLink && <a className="booking-secondary" href={success.eventLink} target="_blank" rel="noreferrer">View calendar event</a>}
        <a className="booking-back" href="/">Back to SVEDITZ</a>
      </section> : <>
        <header className="booking-heading"><p className="booking-eyebrow">LET&apos;S TALK</p><h1>Book a <em>free</em><br/>15-minute call.</h1><p>Tell me a little about your project. Pick a time that works for you and let&apos;s discuss it.</p></header>
        <div className="booking-layout">
          <section className="booking-panel">
            <div className="booking-panel-top"><div><span className="booking-step">01 / DATE</span><h2>Choose a day</h2></div><span className="booking-zone">IST · UTC+5:30</span></div>
            <div className="booking-dates">{dates.map((d) => <button type="button" key={d.key} onClick={() => setSelectedDate(d.key)} className={selectedDate === d.key ? "booking-date active" : "booking-date"}><small>{d.day}</small><strong>{d.number}</strong><small>{d.month}</small></button>)}</div>
            <div className="booking-panel-top booking-times-top"><div><span className="booking-step">02 / TIME</span><h2>Available times</h2></div><span className="booking-duration">15 MIN</span></div>
            {loading ? <p className="booking-muted">Checking your calendar…</p> : slots.length ? <div className="booking-slots">{slots.map((slot) => <button type="button" key={slot.start} onClick={() => setSelectedSlot(slot.start)} className={selectedSlot === slot.start ? "booking-slot active" : "booking-slot"}>{slot.label}</button>)}</div> : <p className="booking-muted">No times available on this date. Try another day.</p>}
            <p className="booking-selected">{selectedSlot ? `${prettyDate(selectedDate)} · ${slots.find((s) => s.start === selectedSlot)?.label} IST` : "Select a date and time to continue."}</p>
          </section>
          <form className="booking-panel booking-form" onSubmit={submit}>
            <span className="booking-step">03 / YOUR DETAILS</span><h2>Who am I speaking with?</h2>
            <label>Your name<input required minLength={2} maxLength={80} autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" /></label>
            <label>Email address<input required type="email" maxLength={120} autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" /></label>
            <label>WhatsApp number<input required type="tel" minLength={7} maxLength={20} autoComplete="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 98765 43210" /></label>
            <button className="booking-primary" disabled={submitting || !selectedSlot}>{submitting ? "Confirming…" : "Confirm booking ↗"}</button>
            {message && <p className="booking-error" role="alert">{message}</p>}
            <p className="booking-privacy" aria-live="polite">{leadStatus || "Your details are saved securely for follow-up once all fields are completed."}</p>
          </form>
        </div>
        <footer className="booking-footer">SVEDITZ · VIDEO EDITOR / MOTION DESIGNER</footer>
      </>}
    </div>
    <style jsx global>{`
      .booking-page{min-height:100vh;background:radial-gradient(700px 500px at 12% 8%,rgba(139,92,246,.12),transparent 70%),radial-gradient(650px 500px at 90% 60%,rgba(34,211,238,.07),transparent 70%),#050505;color:#f5f5f5;padding:32px 22px 60px;font-family:Arial,sans-serif}
      .booking-shell{max-width:1120px;margin:auto}.booking-brand{display:inline-block;font-size:22px;font-weight:800;letter-spacing:-1px}.booking-brand span{color:#a78bfa}.booking-heading{margin:76px 0 42px;max-width:650px}.booking-eyebrow,.booking-step{font-size:10px;letter-spacing:2.8px;color:#9b8bc9;font-weight:700}.booking-heading h1,.booking-success h1{font-size:clamp(46px,7vw,76px);letter-spacing:-4px;line-height:.98;margin:18px 0}.booking-heading h1 em,.booking-success h1 em{font-style:normal;color:#a78bfa}.booking-heading>p:last-child,.booking-success>p{color:#999;line-height:1.7;max-width:520px}.booking-layout{display:grid;grid-template-columns:1.15fr .85fr;gap:18px}.booking-panel{border:1px solid rgba(255,255,255,.1);border-radius:20px;background:rgba(255,255,255,.025);padding:28px;min-width:0}.booking-panel-top{display:flex;justify-content:space-between;align-items:center;gap:12px}.booking-panel h2{font-size:20px;margin:8px 0 0;letter-spacing:-.5px}.booking-zone,.booking-duration{font-size:10px;color:#999;letter-spacing:1px}.booking-dates{display:flex;gap:8px;overflow-x:auto;padding:22px 0 28px}.booking-date{flex:0 0 58px;display:flex;flex-direction:column;align-items:center;gap:7px;padding:12px 4px;border:1px solid #292929;border-radius:12px;background:#101010;color:#ddd;cursor:pointer}.booking-date small{font-size:10px;color:#888}.booking-date strong{font-size:19px}.booking-date.active,.booking-slot.active{border-color:#9b7bff;background:rgba(139,92,246,.16);color:#fff}.booking-times-top{border-top:1px solid #252525;padding-top:24px}.booking-slots{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin-top:20px}.booking-slot{border:1px solid #303030;border-radius:10px;background:#111;color:#ddd;padding:12px 5px;font-size:12px;cursor:pointer}.booking-muted,.booking-selected{color:#858585;font-size:12px;line-height:1.6;margin:20px 0}.booking-selected{border-top:1px solid #252525;padding-top:15px;margin-bottom:0}.booking-form{display:flex;flex-direction:column;gap:18px}.booking-form h2{margin-top:-10px;margin-bottom:6px}.booking-form label{display:flex;flex-direction:column;gap:8px;font-size:12px;color:#bbb}.booking-form input{width:100%;border:1px solid #303030;background:#0c0c0c;color:white;border-radius:10px;padding:14px;font:inherit;outline:none}.booking-form input:focus{border-color:#9474f5}.booking-primary,.booking-secondary{display:inline-flex;justify-content:center;align-items:center;border:1px solid #a78bfa;background:#9875f4;color:#08060e;border-radius:11px;padding:15px 20px;font-size:13px;font-weight:700;text-decoration:none;cursor:pointer}.booking-primary:disabled{opacity:.45;cursor:not-allowed}.booking-secondary{background:transparent;color:#ddd;border-color:#444;margin:12px 8px 0}.booking-privacy,.booking-footer{font-size:10px;color:#777;line-height:1.6}.booking-error{font-size:12px;color:#ff9292;margin:0}.booking-footer{margin-top:55px;letter-spacing:2px}.booking-success{margin:130px auto;text-align:center;max-width:620px}.booking-success-icon{width:56px;height:56px;border-radius:50%;background:rgba(74,222,128,.14);color:#4ade80;display:grid;place-items:center;margin:0 auto 24px;font-size:26px}.booking-success>p{margin:16px auto 26px}.booking-back{display:block;margin-top:28px;color:#aaa;font-size:12px}
      @media(max-width:800px){.booking-layout{grid-template-columns:1fr}.booking-heading{margin:58px 0 30px}.booking-panel{padding:20px}.booking-slots{grid-template-columns:repeat(3,minmax(0,1fr))}.booking-heading h1,.booking-success h1{letter-spacing:-2.5px}}
    `}</style>
  </main>;
}
