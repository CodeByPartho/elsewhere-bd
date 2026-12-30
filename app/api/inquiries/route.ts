import { NextResponse } from "next/server";
import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";

type InquiryPayload = {
  mode: "consultation" | "contact" | "event";
  name: string;
  email: string;
  phone?: string;
  destination?: string;
  studyLevel?: string;
  preferredDate?: string;
  format?: string;
  eventTitle?: string;
  message?: string;
};

type StoredInquiry = InquiryPayload & {
  referenceId: string;
  submittedAt: string;
};

function generateReferenceId(): string {
  const year = new Date().getFullYear();
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `ELW-${year}-${rand}`;
}

export async function POST(request: Request) {
  let body: Partial<InquiryPayload>;
  try {
    body = (await request.json()) as Partial<InquiryPayload>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const mode = body.mode;
  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const destination = (body.destination ?? "Undecided").trim();
  const studyLevel = (body.studyLevel ?? "").trim();
  const preferredDate = (body.preferredDate ?? "").trim();
  const format = (body.format ?? "").trim();
  const eventTitle = (body.eventTitle ?? "").trim();
  const message = (body.message ?? "").trim();

  const fieldErrors: Record<string, string> = {};

  if (!mode || !["consultation", "contact", "event"].includes(mode)) {
    fieldErrors.mode = "Invalid inquiry type.";
  }
  if (name.length < 2) {
    fieldErrors.name = "Please enter your full name (at least 2 characters).";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }
  if (phone && !/^[+\d\s()-]{7,20}$/.test(phone)) {
    fieldErrors.phone = "Please enter a valid phone or WhatsApp number.";
  }
  if (mode === "contact" && message.length < 10) {
    fieldErrors.message = "Please include at least 10 characters in your message.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { ok: false, error: "Please correct the highlighted fields.", fieldErrors },
      { status: 400 }
    );
  }

  const record: StoredInquiry = {
    referenceId: generateReferenceId(),
    submittedAt: new Date().toISOString(),
    mode: mode as InquiryPayload["mode"],
    name,
    email,
    phone: phone || undefined,
    destination,
    studyLevel: studyLevel || undefined,
    preferredDate: preferredDate || undefined,
    format: format || undefined,
    eventTitle: eventTitle || undefined,
    message: message || undefined,
  };

  const deliveryChannels: string[] = [];

  // 1. Persist locally when filesystem is writable (local / Node server)
  try {
    const dataDir = path.join(process.cwd(), "data");
    const filePath = path.join(dataDir, "inquiries.json");
    await mkdir(dataDir, { recursive: true });
    let existing: StoredInquiry[] = [];
    try {
      const raw = await readFile(filePath, "utf-8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }
    existing.unshift(record);
    await writeFile(filePath, JSON.stringify(existing.slice(0, 500), null, 2), "utf-8");
    deliveryChannels.push("local-log");
  } catch {
    // Read-only serverless filesystem — continue to webhook/email dispatch
  }

  // 2. Optional Resend Email dispatch when RESEND_API_KEY + ADVISOR_EMAIL are set
  const resendKey = process.env.RESEND_API_KEY;
  const advisorEmail = process.env.ADVISOR_EMAIL;
  if (resendKey && advisorEmail) {
    try {
      const subject =
        mode === "event"
          ? `[${record.referenceId}] Event Registration: ${eventTitle || "Info Session"}`
          : mode === "consultation"
            ? `[${record.referenceId}] Consultation Request — ${name} (${destination})`
            : `[${record.referenceId}] Website Enquiry — ${name}`;

      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || "Elsewhere Bangladesh <onboarding@resend.dev>",
          to: [advisorEmail],
          reply_to: email,
          subject,
          text: [
            `Reference: ${record.referenceId}`,
            `Type: ${record.mode}`,
            `Name: ${record.name}`,
            `Email: ${record.email}`,
            record.phone ? `Phone/WhatsApp: ${record.phone}` : null,
            `Destination: ${record.destination}`,
            record.studyLevel ? `Study Level: ${record.studyLevel}` : null,
            record.format ? `Format: ${record.format}` : null,
            record.preferredDate ? `Preferred Date: ${record.preferredDate}` : null,
            record.eventTitle ? `Event: ${record.eventTitle}` : null,
            record.message ? `\nMessage:\n${record.message}` : null,
          ]
            .filter(Boolean)
            .join("\n"),
        }),
      });
      if (emailRes.ok) {
        deliveryChannels.push("email");
      }
    } catch {
      // Do not fail user response if external email relay times out
    }
  }

  // 3. Optional Webhook dispatch (Slack, Make, Zapier, Google Apps Script, CRM)
  const webhookUrl = process.env.INQUIRY_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const hookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
      if (hookRes.ok) {
        deliveryChannels.push("webhook");
      }
    } catch {
      // Non-blocking fallback
    }
  }

  return NextResponse.json(
    {
      ok: true,
      referenceId: record.referenceId,
      submittedAt: record.submittedAt,
      deliveryChannels,
      summary: {
        mode: record.mode,
        name: record.name,
        email: record.email,
        destination: record.destination,
        eventTitle: record.eventTitle,
      },
    },
    { status: 201 }
  );
}
