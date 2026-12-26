"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", projectType: "", timeline: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (status === "sent" || status === "error") setStatus("idle");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "Request failed");
      }
      setStatus("sent");
      setForm({ name: "", email: "", projectType: "", timeline: "", message: "" });
    } catch (error) {
      setStatus("error");
      setErrorMsg(
        error instanceof Error && error.message !== "Request failed"
          ? error.message
          : "Something went wrong. Try emailing me directly instead."
      );
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form-grid">
        <div className="form-row contact-field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" type="text" required value={form.name} onChange={handleChange} placeholder="Your name" className="contact-control" />
        </div>
        <div className="form-row contact-field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="you@email.com" className="contact-control" />
        </div>
        <div className="form-row contact-field">
          <label htmlFor="projectType">Project type</label>
          <select id="projectType" name="projectType" value={form.projectType} onChange={handleChange} className="contact-control">
            <option value="">Choose a project type</option>
            <option value="New web application">New web application</option>
            <option value="E-commerce">E-commerce</option>
            <option value="API or backend">API or backend</option>
            <option value="AI integration">AI integration</option>
            <option value="Bug fixing or feature work">Bug fixing or feature work</option>
          </select>
        </div>
        <div className="form-row contact-field">
          <label htmlFor="timeline">Timeline <span className="contact-optional">Optional</span></label>
          <input id="timeline" name="timeline" type="text" value={form.timeline} onChange={handleChange} placeholder="e.g. 4–6 weeks" className="contact-control" />
        </div>
        <div className="form-row contact-field contact-field--message">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" required rows={5} value={form.message} onChange={handleChange} placeholder="What are you building? What would you like help with?" className="contact-control" />
        </div>
      </div>

      <button type="submit" disabled={status === "sending"} className="btn-primary contact-submit">
        {status === "sending" ? <><Loader2 size={16} className="animate-spin" /> Sending…</> : <>Send project note <Send size={16} className="btn-icon" /></>}
      </button>

      {status === "sent" && (
        <div role="status" className="form-status form-status--ok">
          <CheckCircle2 size={17} className="shrink-0" />
          <span>Message sent. I&apos;ll get back to you soon.</span>
        </div>
      )}
      {status === "error" && (
        <div role="alert" className="form-status form-status--err">
          <AlertCircle size={17} className="shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}
    </form>
  );
}
