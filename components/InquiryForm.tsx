"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

type InquiryFormProps = {
  mode: "consultation" | "contact" | "event";
  defaultTopic?: string;
  eventTitle?: string;
  submitLabel?: string;
};

type FormErrors = {
  name?: string;
  email?: string;
  phone?: string;
  destination?: string;
  message?: string;
};

export default function InquiryForm({
  mode,
  defaultTopic = "",
  eventTitle,
  submitLabel,
}: InquiryFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [destination, setDestination] = useState("Undecided");
  const [studyLevel, setStudyLevel] = useState("Undergraduate");
  const [format, setFormat] = useState("Online video call");
  const [message, setMessage] = useState(
    defaultTopic ? `I would like to ask about: ${defaultTopic}` : ""
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (phone.trim() && phone.trim().length < 7) {
      next.phone = "Please enter a valid phone or WhatsApp number.";
    }
    if (mode === "contact" && message.trim().length < 10) {
      next.message = "Please add a short note (at least 10 characters).";
    }
    return next;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 450);
  }

  if (submitted) {
    return (
      <div className="form-success" role="status" aria-live="polite">
        <p className="eyebrow">Demo confirmation</p>
        <h3>
          {mode === "event"
            ? "Demo registration recorded."
            : mode === "consultation"
              ? "Demo consultation request recorded."
              : "Demo message recorded."}
        </h3>
        <p>
          Thank you, <strong>{name}</strong>. Because this site is currently
          running in <strong>demo mode</strong>, no email or booking was sent
          externally. Connect this form to your real inbox, CRM, or booking
          system before launch.
        </p>
        {eventTitle && (
          <p className="muted-text">Selected demo session: {eventTitle}</p>
        )}
        <div className="hero-actions">
          <button
            type="button"
            className="button button-dark"
            onClick={() => {
              setSubmitted(false);
              setName("");
              setEmail("");
              setPhone("");
              setMessage("");
            }}
          >
            Submit another demo response
          </button>
          <Link className="text-link" href="/courses">
            Back to Course Finder →
          </Link>
        </div>
      </div>
    );
  }

  const ctaText =
    submitLabel ??
    (mode === "event"
      ? "Reserve demo seat"
      : mode === "consultation"
        ? "Request demo consultation"
        : "Send demo message");

  return (
    <form className="inquiry-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor={`${mode}-name`}>Full name *</label>
          <input
            id={`${mode}-name`}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${mode}-name-err` : undefined}
            required
          />
          {errors.name && (
            <p className="field-error" id={`${mode}-name-err`} role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor={`${mode}-email`}>Email address *</label>
          <input
            id={`${mode}-email`}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${mode}-email-err` : undefined}
            required
          />
          {errors.email && (
            <p className="field-error" id={`${mode}-email-err`} role="alert">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor={`${mode}-phone`}>Phone / WhatsApp (Bangladesh)</label>
          <input
            id={`${mode}-phone`}
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+880 1XXX-XXXXXX (optional)"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${mode}-phone-err` : undefined}
          />
          {errors.phone && (
            <p className="field-error" id={`${mode}-phone-err`} role="alert">
              {errors.phone}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor={`${mode}-destination`}>Destination interest</label>
          <select
            id={`${mode}-destination`}
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
          >
            <option value="Undecided">Exploring India &amp; Malaysia</option>
            <option value="India">India</option>
            <option value="Malaysia">Malaysia</option>
          </select>
        </div>
      </div>

      {mode === "consultation" && (
        <div className="form-row">
          <div className="form-field">
            <label htmlFor="consult-level">Target study level</label>
            <select
              id="consult-level"
              value={studyLevel}
              onChange={(e) => setStudyLevel(e.target.value)}
            >
              <option value="Foundation">Foundation</option>
              <option value="Undergraduate">Undergraduate</option>
              <option value="Postgraduate">Postgraduate</option>
              <option value="Not sure yet">Not sure yet</option>
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="consult-format">Preferred consultation format</label>
            <select
              id="consult-format"
              value={format}
              onChange={(e) => setFormat(e.target.value)}
            >
              <option value="Online video call">Online video call</option>
              <option value="Phone call">Phone call</option>
              <option value="In-person (Dhaka)">In-person (Dhaka — demo)</option>
            </select>
          </div>
        </div>
      )}

      <div className="form-field">
        <label htmlFor={`${mode}-message`}>
          {mode === "event"
            ? "Questions you'd like covered (optional)"
            : mode === "contact"
              ? "Your questions or study plans *"
              : "Tell us what you're exploring (optional)"}
        </label>
        <textarea
          id={`${mode}-message`}
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Subjects of interest, target intake, or questions for an advisor…"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${mode}-msg-err` : undefined}
        />
        {errors.message && (
          <p className="field-error" id={`${mode}-msg-err`} role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <p className="form-disclaimer">
        Demo form only: submissions show a simulated confirmation state and are
        not transmitted until connected to a live backend.
      </p>

      <button
        type="submit"
        className="button button-dark"
        disabled={submitting}
      >
        {submitting ? "Submitting…" : ctaText} <span aria-hidden="true">↗</span>
      </button>
    </form>
  );
}
