import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { INQUIRY_CATEGORIES } from "@/lib/contact-validation";

const DATA_DIR = path.join(process.cwd(), "data");
const SUBMISSIONS_FILE = path.join(DATA_DIR, "contact-submissions.json");

// Serialize disk writes within the Node process so concurrent requests do not clobber data.
let writeQueue = Promise.resolve();

function enqueueWrite(task) {
  const next = writeQueue.then(task, task);
  writeQueue = next.catch(() => {});
  return next;
}

function createReferenceId() {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const randPart = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `IKF-${datePart}-${randPart}`;
}

async function readExistingSubmissions() {
  try {
    const raw = await readFile(SUBMISSIONS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    if (err && err.code === "ENOENT") {
      return [];
    }
    throw err;
  }
}

/**
 * Persists a validated contact enquiry to local JSON storage and optionally
 * forwards it to an external webhook if CONTACT_WEBHOOK_URL is configured.
 */
export async function saveContactSubmission(payload, metadata = {}) {
  const category = INQUIRY_CATEGORIES.find((item) => item.value === payload.inquiryType);
  const record = {
    referenceId: createReferenceId(),
    submittedAt: new Date().toISOString(),
    name: payload.name,
    email: payload.email,
    phone: payload.phone || null,
    organization: payload.organization || null,
    inquiryType: payload.inquiryType,
    inquiryLabel: category ? category.label : payload.inquiryType,
    subject: payload.subject,
    message: payload.message,
    sourceIp: metadata.ip || "unknown",
    userAgent: metadata.userAgent || "unknown",
  };

  await enqueueWrite(async () => {
    await mkdir(DATA_DIR, { recursive: true });
    const existing = await readExistingSubmissions();
    existing.push(record);
    const tempFile = `${SUBMISSIONS_FILE}.${crypto.randomUUID()}.tmp`;
    await writeFile(tempFile, JSON.stringify(existing, null, 2), "utf8");
    await rename(tempFile, SUBMISSIONS_FILE);
  });

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event: "contact.submission.created",
          data: {
            referenceId: record.referenceId,
            submittedAt: record.submittedAt,
            name: record.name,
            email: record.email,
            phone: record.phone,
            organization: record.organization,
            inquiryType: record.inquiryLabel,
            subject: record.subject,
            message: record.message,
          },
        }),
        signal: AbortSignal.timeout(5000),
      });
    } catch (webhookErr) {
      // Do not fail user submission if an optional notification webhook is unreachable.
      console.error("[contact] Optional webhook delivery failed:", webhookErr?.message || webhookErr);
    }
  }

  return {
    referenceId: record.referenceId,
    submittedAt: record.submittedAt,
    name: record.name,
    email: record.email,
    phone: record.phone,
    organization: record.organization,
    inquiryType: record.inquiryType,
    inquiryLabel: record.inquiryLabel,
    subject: record.subject,
    message: record.message,
  };
}
