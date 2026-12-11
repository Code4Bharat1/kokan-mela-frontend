import { NextResponse } from "next/server";
import {
  INQUIRY_CATEGORIES,
  sanitizeContactPayload,
  validateContactPayload,
} from "@/lib/contact-validation";
import { saveContactSubmission } from "@/lib/contact-storage";
import { sendContactEmail } from "@/lib/contact-mailer";

export const runtime = "nodejs";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipHits = new Map();

function getClientIp(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip") || "local";
}

function isRateLimited(ip) {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  // Prevent unbounded memory growth across long-lived processes.
  if (ipHits.size > 1000) {
    for (const [key, timestamps] of ipHits.entries()) {
      const recent = timestamps.filter((t) => t > windowStart);
      if (recent.length === 0) {
        ipHits.delete(key);
      } else {
        ipHits.set(key, recent);
      }
    }
  }

  const recentHits = (ipHits.get(ip) || []).filter((t) => t > windowStart);
  if (recentHits.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipHits.set(ip, recentHits);
    return true;
  }

  recentHits.push(now);
  ipHits.set(ip, recentHits);
  return false;
}

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      service: "kokan-festival-contact-api",
      categories: INQUIRY_CATEGORIES.map(({ value, label }) => ({ value, label })),
    },
    { status: 200 }
  );
}

export async function POST(request) {
  const ip = getClientIp(request);

  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        message: "Too many enquiries sent recently. Please wait a few minutes and try again.",
      },
      { status: 429 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Invalid request payload. Expected JSON.",
      },
      { status: 400 }
    );
  }

  const payload = sanitizeContactPayload(body);

  // Silent accept for automated bots filling the hidden honeypot input.
  if (payload.website) {
    return NextResponse.json(
      {
        ok: true,
        referenceId: "IKF-RECEIVED",
        submittedAt: new Date().toISOString(),
        message: "Thank you. Your enquiry has been received.",
      },
      { status: 200 }
    );
  }

  const { isValid, errors } = validateContactPayload(payload);
  if (!isValid) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please review the highlighted fields and try again.",
        errors,
      },
      { status: 400 }
    );
  }

  try {
    const saved = await saveContactSubmission(payload, {
      ip,
      userAgent: request.headers.get("user-agent") || "unknown",
    });

    let mailResult = { sent: false, skipped: true };
    try {
      mailResult = await sendContactEmail(saved);
    } catch (mailErr) {
      console.error("[api/contact] Nodemailer delivery failed:", mailErr);
      return NextResponse.json(
        {
          ok: false,
          referenceId: saved.referenceId,
          message:
            "Your enquiry was recorded, but email delivery failed. Please check SMTP settings or email us directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId: saved.referenceId,
        submittedAt: saved.submittedAt,
        inquiryLabel: saved.inquiryLabel,
        emailSent: mailResult.sent,
        message: "Thank you for reaching out. Our festival desk will respond within 1–2 business days.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[api/contact] Failed to persist contact enquiry:", err);
    return NextResponse.json(
      {
        ok: false,
        message: "We could not save your enquiry right now. Please try again or email us directly.",
      },
      { status: 500 }
    );
  }
}
