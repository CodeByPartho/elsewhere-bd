"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/content";
import {
  ArrowUpRightIcon,
  CalendarIcon,
  CheckIcon,
  DownloadIcon,
} from "@/components/Icons";

type InquiryFormProps = {
  mode: "consultation" | "contact" | "event";
  defaultTopic?: string;
  eventTitle?: string;
  eventDateISO?: string;
  submitLabel?: string;
};

type FormErrors = Record<string, string>;

type SubmissionResult = {
  referenceId: string;
  submittedAt: string;
  deliveryChannels: string[];
};

function downloadFile(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export default function InquiryForm({
  mode,
  defaultTopic = "",
  eventTitle,
  eventDateISO,
  submitLabel,
}: InquiryFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [destination, setDestination] = useState("Exploring India & Malaysia");
  const [studyLevel, setStudyLevel] = useState("Undergraduate");
  const [format, setFormat] = useState("Online video call (Zoom / Google Meet)");
  const [preferredDate, setPreferredDate] = useState("");
  const [message, setMessage] = useState(
    defaultTopic ? `Enquiry topic: ${defaultTopic}` : ""
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setServerError(null);

    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (phone.trim() && !/^[+\d\s()-]{7,20}$/.test(phone.trim())) {
      nextErrors.phone = "Please enter a valid phone or WhatsApp number.";
    }
    if (mode === "contact" && message.trim().length < 10) {
      nextErrors.message = "Please enter at least 10 characters so an advisor can help.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim() || undefined,
          destination,
          studyLevel: mode === "consultation" ? studyLevel : undefined,
          format: mode === "consultation" ? format : undefined,
          preferredDate: preferredDate || undefined,
          eventTitle,
          message: message.trim() || undefined,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setServerError(data.error || "Unable to submit right now. Please try again.");
        return;
      }

      setResult({
        referenceId: data.referenceId,
        submittedAt: data.submittedAt,
        deliveryChannels: data.deliveryChannels ?? [],
      });
    } catch {
      setServerError("Network error while submitting. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  function handleDownloadReceipt() {
    if (!result) return;
    const text = [
      `${SITE_CONFIG.fullName} — Submission Receipt`,
      `Reference ID: ${result.referenceId}`,
      `Submitted: ${new Date(result.submittedAt).toLocaleString()}`,
      `Type: ${mode.toUpperCase()}`,
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone/WhatsApp: ${phone}` : null,
      `Destination: ${destination}`,
      mode === "consultation" ? `Study Level: ${studyLevel}` : null,
      mode === "consultation" ? `Format: ${format}` : null,
      preferredDate ? `Preferred Date: ${preferredDate}` : null,
      eventTitle ? `Session: ${eventTitle}` : null,
      message ? `\nNotes:\n${message}` : null,
      `\nOffice: ${SITE_CONFIG.office}`,
      `Advisory Email: ${SITE_CONFIG.email}`,
    ]
      .filter(Boolean)
      .join("\n");
    downloadFile(`${result.referenceId}.txt`, text, "text/plain;charset=utf-8");
  }

  function handleDownloadCalendar() {
    if (!result) return;
    const startDate = eventDateISO
      ? new Date(eventDateISO)
      : preferredDate
        ? new Date(`${preferredDate}T11:00:00+06:00`)
        : new Date(Date.now() + 2 * 24 * 60 * 60 * 1000);
    const endDate = new Date(startDate.getTime() + 45 * 60 * 1000);
    const fmt = (d: Date) =>
      d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
    const summary = eventTitle
      ? `Elsewhere BD: ${eventTitle}`
      : `Elsewhere BD Study Consultation (${result.referenceId})`;
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Elsewhere Bangladesh//Consultancy//EN",
      "BEGIN:VEVENT",
      `UID:${result.referenceId}@elsewherebd.com`,
      `DTSTAMP:${fmt(new Date())}`,
      `DTSTART:${fmt(startDate)}`,
      `DTEND:${fmt(endDate)}`,
      `SUMMARY:${summary}`,
      `DESCRIPTION:Reference ${result.referenceId} | Destination: ${destination}`,
      `LOCATION:${mode === "event" ? "Online / Banani Dhaka" : format}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    downloadFile(`${result.referenceId}.ics`, ics, "text/calendar;charset=utf-8");
  }

  if (result) {
    const waText = encodeURIComponent(
      `Hello Elsewhere Bangladesh, I just submitted ${mode} request ${result.referenceId} (${name}, interested in ${destination}).`
    );
    const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      `[${result.referenceId}] ${mode === "event" ? eventTitle || "Event Registration" : "Study Abroad Enquiry"}`
    )}&body=${encodeURIComponent(
      `Reference: ${result.referenceId}\nName: ${name}\nDestination: ${destination}\n${message}`
    )}`;

    return (
      <div className="form-success" role="status" aria-live="polite">
        <div className="form-success__head">
          <span className="status-check">
            <CheckIcon size={18} />
          </span>
          <div>
            <p className="eyebrow">Reference {result.referenceId}</p>
            <h3>
              {mode === "event"
                ? "Your seat is registered."
                : mode === "consultation"
                  ? "Consultation request received."
                  : "Message received by our advisory desk."}
            </h3>
          </div>
        </div>
        <p>
          Thank you, <strong>{name}</strong>. Your submission has been validated
          and recorded under reference <code>{result.referenceId}</code>. An
          advisor will follow up at <strong>{email}</strong> within one business
          day.
        </p>

        <div className="form-success__actions">
          <button
            type="button"
            className="button button-dark"
            onClick={handleDownloadReceipt}
          >
            <DownloadIcon size={15} /> Save receipt
          </button>
          {(mode === "consultation" || mode === "event") && (
            <button
              type="button"
              className="button button-outline"
              onClick={handleDownloadCalendar}
            >
              <CalendarIcon size={15} /> Add to calendar (.ics)
            </button>
          )}
          <a
            className="button button-outline"
            href={`https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp desk <ArrowUpRightIcon size={15} />
          </a>
          <a className="text-link" href={mailtoHref}>
            Email copy directly
          </a>
        </div>

        <div className="form-success__footer">
          <button
            type="button"
            className="text-link"
            onClick={() => {
              setResult(null);
              setName("");
              setEmail("");
              setPhone("");
              setPreferredDate("");
              setMessage("");
            }}
          >
            Submit another request
          </button>
          <Link className="text-link" href="/courses">
            Continue exploring courses →
          </Link>
        </div>
      </div>
    );
  }

  const ctaText =
    submitLabel ??
    (mode === "event"
      ? "Confirm registration"
      : mode === "consultation"
        ? "Book free consultation"
        : "Send enquiry");

  return (
    <form className="inquiry-form" onSubmit={handleSubmit} noValidate>
      {serverError && (
        <div className="form-alert" role="alert">
          {serverError}
        </div>
      )}

      <div className="form-row">
        <div className="form-field">
          <label htmlFor={`${mode}-name`}>Full name *</label>
          <input
            id={`${mode}-name`}
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Nafisa Rahman"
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
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@domain.com"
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
          <label htmlFor={`${mode}-phone`}>Phone or WhatsApp (Bangladesh)</label>
          <input
            id={`${mode}-phone`}
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+880 17XX-XXXXXX"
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
          <label htmlFor={`${mode}-destination`}>Target destination</label>
          <select
            id={`${mode}-destination`}
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
          >
            <option value="Exploring India & Malaysia">
              Comparing India &amp; Malaysia
            </option>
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
              <option value="Foundation">Foundation (Post O-Level / SSC)</option>
              <option value="Undergraduate">Undergraduate (Post HSC / A-Level)</option>
              <option value="Postgraduate">Postgraduate (Master&apos;s / MBA)</option>
              <option value="Doctorate">Doctorate (PhD)</option>
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="consult-format">Session format</label>
            <select
              id="consult-format"
              value={format}
              onChange={(e) => setFormat(e.target.value)}
            >
              <option value="Online video call (Zoom / Google Meet)">
                Online video call (Zoom / Google Meet)
              </option>
              <option value="In-person (Banani, Dhaka)">
                In-person (Banani Office, Dhaka)
              </option>
              <option value="Phone / WhatsApp call">Phone / WhatsApp call</option>
            </select>
          </div>
        </div>
      )}

      {mode === "consultation" && (
        <div className="form-field">
          <label htmlFor="consult-date">Preferred date (optional)</label>
          <input
            id="consult-date"
            type="date"
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
          />
        </div>
      )}

      <div className="form-field">
        <label htmlFor={`${mode}-message`}>
          {mode === "event"
            ? "Questions you want answered during the session (optional)"
            : mode === "contact"
              ? "How can we help? *"
              : "Academic background, subject interests, or shortlisted universities (optional)"}
        </label>
        <textarea
          id={`${mode}-message`}
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="e.g. HSC Science GPA 4.8, exploring B.Sc Computer Science in Malaysia or India for Fall 2027…"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${mode}-msg-err` : undefined}
        />
        {errors.message && (
          <p className="field-error" id={`${mode}-msg-err`} role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <div className="form-submit-row">
        <button type="submit" className="button button-dark" disabled={submitting}>
          {submitting ? "Submitting…" : ctaText}
          <ArrowUpRightIcon size={16} />
        </button>
        <p className="form-disclaimer">
          Zero counselling fee for initial profile reviews. Your contact details
          are never sold or shared with third-party marketers.
        </p>
      </div>
    </form>
  );
}
