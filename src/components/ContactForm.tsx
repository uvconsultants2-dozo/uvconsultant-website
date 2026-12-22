"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { site } from "@/data/site";
import { enquirySchema, fieldErrors, topics, type Enquiry, type FieldErrors } from "@/lib/enquiry";
import { Arrow } from "./Icons";

const read = (form: HTMLFormElement) => Object.fromEntries(new FormData(form)) as Record<string, string>;

type Status = "idle" | "sending" | "sent" | "not_configured" | "failed";

export function ContactForm() {
  const topicRef = useRef<HTMLSelectElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  // Links such as /contact?topic=salesforce choose the topic in advance.
  useEffect(() => {
    const topic = new URLSearchParams(window.location.search).get("topic");
    if (topic && topic in topics && topicRef.current) topicRef.current.value = topic;
  }, []);

  useEffect(() => { if (status === "sent") doneRef.current?.focus(); }, [status]);

  const showErrors = (form: HTMLFormElement, next: FieldErrors) => {
    setErrors(next);
    const first = Object.keys(enquirySchema.shape).find((k) => k in next);
    if (first) form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  // Once a field has been marked wrong, clear the mark as soon as it is right.
  const recheck = ({ currentTarget: el }: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const name = el.name as keyof Enquiry;
    if (!errors[name] || !el.form) return;
    const result = enquirySchema.safeParse(read(el.form));
    setErrors({ ...errors, [name]: result.success ? undefined : fieldErrors(result.error)[name] });
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (status === "sending") return;
    const data = read(form);
    const result = enquirySchema.safeParse(data);
    if (!result.success) { setStatus("idle"); return showErrors(form, fieldErrors(result.error)); }
    setErrors({});
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...result.data, website: data.website }),
      });
      if (res.ok) return setStatus("sent");
      if (res.status === 422) {
        const body = await res.json().catch(() => ({}));
        if (body.fields) { setStatus("idle"); return showErrors(form, body.fields); }
      }
      setStatus(res.status === 503 ? "not_configured" : "failed");
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div className="form-done">
        <h2 ref={doneRef} tabIndex={-1}>Thank you. Your message is with us.</h2>
        <p className="lead">We will read it and reply to the email address you gave.</p>
        <button type="button" className="link" onClick={() => setStatus("idle")}>Send another message</button>
      </div>
    );
  }

  const field = (name: keyof Enquiry) => ({
    id: name, name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    onChange: recheck,
  });
  const err = (name: keyof Enquiry) => errors[name] && <p className="error" id={`${name}-error`}>{errors[name]}</p>;

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="field"><label htmlFor="name">Your name</label><input type="text" autoComplete="name" required {...field("name")} />{err("name")}</div>
      <div className="field"><label htmlFor="email">Work email</label><input type="email" autoComplete="email" required {...field("email")} />{err("email")}</div>
      <div className="field"><label htmlFor="company">Company <span>(optional)</span></label><input type="text" autoComplete="organization" {...field("company")} />{err("company")}</div>
      <div className="field">
        <label htmlFor="topic">What is it about?</label>
        <select defaultValue="" required ref={topicRef} {...field("topic")}>
          <option value="" disabled>Choose a topic</option>
          {Object.entries(topics).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
        {err("topic")}
      </div>
      <div className="field wide"><label htmlFor="message">What are you trying to achieve?</label><textarea rows={6} required {...field("message")} />{err("message")}</div>
      <div className="hp" aria-hidden="true"><label htmlFor="website">Leave this empty</label><input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
      <div className="field wide">
        <label className="check" htmlFor="consent"><input type="checkbox" value="yes" required {...field("consent")} /><span>You may use these details to reply to me, as described in the <Link href="/privacy">Privacy Policy</Link>.</span></label>
        {err("consent")}
      </div>
      <div className="wide form-end">
        <button type="submit" className="btn btn-primary" disabled={status === "sending"}>{status === "sending" ? "Sending…" : <>Send Enquiry <Arrow /></>}</button>
        <div role="alert">
          {status === "not_configured" && <p className="alert">Your message was not sent. This form is not connected to an inbox yet. {site.email ? <>Please write to <a href={`mailto:${site.email}`}>{site.email}</a>.</> : "Your text is still here."}</p>}
          {status === "failed" && <p className="alert">Your message was not sent because of a connection problem. Your text is still here, so please try again in a minute.</p>}
        </div>
      </div>
    </form>
  );
}
