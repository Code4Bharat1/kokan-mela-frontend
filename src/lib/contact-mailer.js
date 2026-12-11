import nodemailer from "nodemailer";

let cachedTransporter = null;

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function isSmtpConfigured() {
  const hasHostOrService = Boolean(process.env.SMTP_HOST || process.env.SMTP_SERVICE);
  return Boolean(hasHostOrService && process.env.SMTP_USER && process.env.SMTP_PASS);
}

function getTransporter() {
  if (cachedTransporter) {
    return cachedTransporter;
  }

  const port = Number(process.env.SMTP_PORT || 587);
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === "true"
      : port === 465;

  const transportConfig = process.env.SMTP_SERVICE
    ? {
        service: process.env.SMTP_SERVICE,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      }
    : {
        host: process.env.SMTP_HOST,
        port,
        secure,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      };

  cachedTransporter = nodemailer.createTransport(transportConfig);
  return cachedTransporter;
}

function buildAdminEmail(record) {
  const safeName = escapeHtml(record.name);
  const safeEmail = escapeHtml(record.email);
  const safePhone = escapeHtml(record.phone || "Not provided");
  const safeOrg = escapeHtml(record.organization || "Not provided");
  const safeTopic = escapeHtml(record.inquiryLabel);
  const safeSubject = escapeHtml(record.subject);
  const safeMessage = escapeHtml(record.message).replace(/\r?\n/g, "<br />");
  const safeRef = escapeHtml(record.referenceId);
  const safeDate = escapeHtml(record.submittedAt);

  const text = [
    `New Contact Enquiry (${record.referenceId})`,
    `Topic: ${record.inquiryLabel}`,
    `Name: ${record.name}`,
    `Email: ${record.email}`,
    `Phone / WhatsApp: ${record.phone || "Not provided"}`,
    `Organization: ${record.organization || "Not provided"}`,
    `Subject: ${record.subject}`,
    `Submitted At: ${record.submittedAt}`,
    "",
    "Message:",
    record.message,
  ].join("\n");

  const html = `
    <div style="font-family: Arial, sans-serif; color: #1b1b21; max-width: 640px; margin: 0 auto; border: 1px solid #e3e1f0; border-radius: 12px; overflow: hidden;">
      <div style="background: #2f3192; color: #ffffff; padding: 20px 24px;">
        <p style="margin: 0; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #5ec2eb;">
          International Kokan Festival 2026
        </p>
        <h1 style="margin: 6px 0 0; font-size: 20px; font-weight: 700;">
          New Contact Enquiry · ${safeRef}
        </h1>
      </div>
      <div style="padding: 24px; background: #ffffff;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; color: #47464d; width: 150px;"><strong>Topic</strong></td><td style="padding: 8px 0;">${safeTopic}</td></tr>
          <tr><td style="padding: 8px 0; color: #47464d;"><strong>Full Name</strong></td><td style="padding: 8px 0;">${safeName}</td></tr>
          <tr><td style="padding: 8px 0; color: #47464d;"><strong>Email</strong></td><td style="padding: 8px 0;"><a href="mailto:${safeEmail}" style="color: #2f3192;">${safeEmail}</a></td></tr>
          <tr><td style="padding: 8px 0; color: #47464d;"><strong>Phone / WhatsApp</strong></td><td style="padding: 8px 0;">${safePhone}</td></tr>
          <tr><td style="padding: 8px 0; color: #47464d;"><strong>Organization</strong></td><td style="padding: 8px 0;">${safeOrg}</td></tr>
          <tr><td style="padding: 8px 0; color: #47464d;"><strong>Subject</strong></td><td style="padding: 8px 0;">${safeSubject}</td></tr>
          <tr><td style="padding: 8px 0; color: #47464d;"><strong>Submitted At</strong></td><td style="padding: 8px 0;">${safeDate}</td></tr>
        </table>
        <div style="margin-top: 20px; padding: 16px; background: #f5f2fa; border-radius: 8px; border-left: 4px solid #2f3192;">
          <p style="margin: 0 0 8px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; color: #47464d;"><strong>Message</strong></p>
          <p style="margin: 0; font-size: 14px; line-height: 1.6;">${safeMessage}</p>
        </div>
      </div>
    </div>
  `;

  return { text, html };
}

function buildAutoReplyEmail(record) {
  const safeName = escapeHtml(record.name);
  const safeRef = escapeHtml(record.referenceId);
  const safeTopic = escapeHtml(record.inquiryLabel);
  const safeSubject = escapeHtml(record.subject);

  const text = [
    `Dear ${record.name},`,
    "",
    "Thank you for contacting the Kokan Cultural Foundation regarding the International Kokan Festival 2026.",
    `We have received your enquiry (${record.referenceId}) under "${record.inquiryLabel}".`,
    `Subject: ${record.subject}`,
    "",
    "Our festival desk will review your message and respond within 1-2 business days.",
    "",
    "Warm regards,",
    "Kokan Cultural Foundation",
    "Saboo Siddik College Ground, Byculla, Mumbai",
  ].join("\n");

  const html = `
    <div style="font-family: Arial, sans-serif; color: #1b1b21; max-width: 600px; margin: 0 auto; border: 1px solid #e3e1f0; border-radius: 12px; overflow: hidden;">
      <div style="background: #2f3192; color: #ffffff; padding: 20px 24px;">
        <p style="margin: 0; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #5ec2eb;">
          Kokan Cultural Foundation
        </p>
        <h1 style="margin: 6px 0 0; font-size: 20px; font-weight: 700;">
          We Received Your Enquiry
        </h1>
      </div>
      <div style="padding: 24px; background: #ffffff; font-size: 14px; line-height: 1.6;">
        <p style="margin-top: 0;">Dear ${safeName},</p>
        <p>
          Thank you for writing to the <strong>International Kokan Festival 2026</strong> desk.
          Your message has been logged under <strong>${safeTopic}</strong>.
        </p>
        <p style="padding: 12px 16px; background: #f5f2fa; border-radius: 8px;">
          <strong>Reference ID:</strong> ${safeRef}<br />
          <strong>Subject:</strong> ${safeSubject}
        </p>
        <p>Our team will review your enquiry and get back to you within 1–2 business days.</p>
        <p style="margin-bottom: 0; color: #47464d;">
          Warm regards,<br />
          <strong>Kokan Cultural Foundation</strong><br />
          Saboo Siddik College Ground, Byculla, Mumbai
        </p>
      </div>
    </div>
  `;

  return { text, html };
}

/**
 * Sends the contact enquiry notification email via Nodemailer.
 * If SMTP environment variables are not configured, logs a notice and returns { sent: false, skipped: true }.
 */
export async function sendContactEmail(record) {
  if (!isSmtpConfigured()) {
    console.warn(
      `[contact-mailer] SMTP is not configured (set SMTP_HOST/SMTP_SERVICE, SMTP_USER, SMTP_PASS in .env.local). Skipping email for ${record.referenceId}.`
    );
    return { sent: false, skipped: true };
  }

  const transporter = getTransporter();
  const fromEmail = process.env.CONTACT_FROM_EMAIL || process.env.SMTP_USER;
  const toEmail = process.env.CONTACT_TO_EMAIL || "partnerships@kokanculturalfoundation.org";
  const { text, html } = buildAdminEmail(record);

  const info = await transporter.sendMail({
    from: `"Kokan Cultural Foundation Website" <${fromEmail}>`,
    to: toEmail,
    replyTo: `"${record.name}" <${record.email}>`,
    subject: `[${record.referenceId}] ${record.inquiryLabel}: ${record.subject}`,
    text,
    html,
  });

  if (process.env.CONTACT_SEND_AUTOREPLY === "true") {
    const autoReply = buildAutoReplyEmail(record);
    await transporter.sendMail({
      from: `"Kokan Cultural Foundation" <${fromEmail}>`,
      to: record.email,
      subject: `Enquiry Received (${record.referenceId}) — International Kokan Festival 2026`,
      text: autoReply.text,
      html: autoReply.html,
    });
  }

  return {
    sent: true,
    skipped: false,
    messageId: info.messageId,
  };
}
