"use client";

import { useState } from "react";
import {
  INQUIRY_CATEGORIES,
  sanitizeContactPayload,
  validateContactPayload,
} from "@/lib/contact-validation";

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  organization: "",
  inquiryType: "general",
  subject: "",
  message: "",
  website: "", // Honeypot field
};

function getFieldClass(hasError) {
  return `mt-1.5 block w-full rounded-lg border bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline/80 transition-colors duration-150 focus:outline-none focus:ring-2 ${
    hasError
      ? "border-red-500 focus:border-red-600 focus:ring-red-500/20"
      : "border-light-outline-variant hover:border-light-outline focus:border-light-primary focus:ring-light-primary/20"
  }`;
}

export function ContactForm({ defaultTopic = "general" }) {
  const validDefault = INQUIRY_CATEGORIES.some((c) => c.value === defaultTopic)
    ? defaultTopic
    : "general";

  const [form, setForm] = useState({ ...INITIAL_FORM, inquiryType: validDefault });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [serverError, setServerError] = useState("");
  const [receipt, setReceipt] = useState(null);

  const selectedCategory = INQUIRY_CATEGORIES.find((c) => c.value === form.inquiryType);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (serverError) {
      setServerError("");
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setServerError("");

    const sanitized = sanitizeContactPayload(form);
    const validation = validateContactPayload(sanitized);

    if (!validation.isValid) {
      setErrors(validation.errors);
      setStatus("error");
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(sanitized),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (data?.errors && typeof data.errors === "object") {
          setErrors(data.errors);
        }
        setServerError(
          data?.message || "Something went wrong while sending your enquiry. Please try again."
        );
        setStatus("error");
        return;
      }

      setReceipt({
        referenceId: data.referenceId,
        submittedAt: data.submittedAt,
        inquiryLabel: data.inquiryLabel || selectedCategory?.label || "General Enquiry",
        message: data.message,
        name: sanitized.name,
        email: sanitized.email,
      });
      setStatus("success");
      setForm({ ...INITIAL_FORM, inquiryType: validDefault });
    } catch {
      setServerError("Network error: unable to reach the server. Please check your connection and retry.");
      setStatus("error");
    }
  }

  function handleReset() {
    setReceipt(null);
    setErrors({});
    setServerError("");
    setStatus("idle");
  }

  if (status === "success" && receipt) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-light-surface rounded-xl border border-light-primary/25 shadow-sm p-6 sm:p-8 flex flex-col gap-5"
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-light-secondary-container text-light-secondary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[26px]" aria-hidden="true">
              check_circle
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
              Enquiry Submitted
            </span>
            <h2 className="font-headline text-headline-md text-light-primary">
              Thank you, {receipt.name}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {receipt.message}
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-lg bg-light-surface-container-low border border-light-outline-variant p-4">
          <div>
            <dt className="font-label text-label-sm uppercase text-light-on-surface-variant">
              Reference ID
            </dt>
            <dd className="font-mono text-body-md font-semibold text-light-primary mt-0.5 tabular-nums">
              {receipt.referenceId}
            </dd>
          </div>
          <div>
            <dt className="font-label text-label-sm uppercase text-light-on-surface-variant">
              Enquiry Desk
            </dt>
            <dd className="font-body text-body-md font-semibold text-light-on-surface mt-0.5">
              {receipt.inquiryLabel}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="font-label text-label-sm uppercase text-light-on-surface-variant">
              Reply Email
            </dt>
            <dd className="font-body text-body-sm text-light-on-surface mt-0.5">
              {receipt.email}
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Keep your reference ID handy for follow-up communication.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md font-semibold transition-colors duration-150 hover:bg-light-secondary active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              edit_note
            </span>
            <span>Send another enquiry</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-light-surface rounded-xl border border-light-outline-variant shadow-sm p-6 sm:p-8 flex flex-col gap-6"
    >
      <div className="flex flex-col gap-1 pb-4 border-b border-light-outline-variant">
        <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
          Direct Enquiry Form
        </span>
        <h2 className="font-headline text-headline-md text-light-primary">
          Write to the Festival Team
        </h2>
        <p className="font-body text-body-sm text-light-on-surface-variant">
          Fields marked with <span className="text-red-600 font-semibold">*</span> are required.
        </p>
      </div>

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-900"
        >
          <span className="material-symbols-outlined text-[20px] text-red-600 shrink-0 mt-0.5" aria-hidden="true">
            error
          </span>
          <p className="font-body text-body-sm">{serverError}</p>
        </div>
      )}

      {/* Hidden honeypot against automated spam bots */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={handleChange}
        />
      </div>

      {/* Topic Selector */}
      <div>
        <label
          htmlFor="contact-inquiryType"
          className="block font-label text-label-md font-semibold text-light-on-surface"
        >
          Enquiry Topic <span className="text-red-600">*</span>
        </label>
        <select
          id="contact-inquiryType"
          name="inquiryType"
          value={form.inquiryType}
          onChange={handleChange}
          aria-invalid={Boolean(errors.inquiryType)}
          aria-describedby={errors.inquiryType ? "error-inquiryType" : "hint-inquiryType"}
          className={getFieldClass(Boolean(errors.inquiryType))}
        >
          {INQUIRY_CATEGORIES.map((category) => (
            <option key={category.value} value={category.value}>
              {category.label}
            </option>
          ))}
        </select>
        {selectedCategory && !errors.inquiryType && (
          <p id="hint-inquiryType" className="mt-1.5 font-body text-body-sm text-light-on-surface-variant">
            {selectedCategory.description}
          </p>
        )}
        {errors.inquiryType && (
          <p id="error-inquiryType" className="mt-1.5 font-body text-body-sm text-red-600">
            {errors.inquiryType}
          </p>
        )}
      </div>

      {/* Name & Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-name"
            className="block font-label text-label-md font-semibold text-light-on-surface"
          >
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Enter your name"
            value={form.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "error-name" : undefined}
            className={getFieldClass(Boolean(errors.name))}
          />
          {errors.name && (
            <p id="error-name" className="mt-1.5 font-body text-body-sm text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block font-label text-label-md font-semibold text-light-on-surface"
          >
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="Enter the Email id"
            value={form.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "error-email" : undefined}
            className={getFieldClass(Boolean(errors.email))}
          />
          {errors.email && (
            <p id="error-email" className="mt-1.5 font-body text-body-sm text-red-600">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      {/* Phone & Organization */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-phone"
            className="block font-label text-label-md font-semibold text-light-on-surface"
          >
            Phone / WhatsApp <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            maxLength={15}
            required
            autoComplete="tel"
<<<<<<< HEAD
            placeholder="Enter your phone number"
=======
            placeholder="98200 00000"
>>>>>>> 18ff250295a6e1f286ccc65ae1208219992907af
            value={form.phone}
            onChange={handleChange}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "error-phone" : undefined}
            className={getFieldClass(Boolean(errors.phone))}
          />
          {errors.phone && (
            <p id="error-phone" className="mt-1.5 font-body text-body-sm text-red-600">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-organization"
            className="block font-label text-label-md font-semibold text-light-on-surface"
          >
            Organization / Community <span className="font-normal text-light-on-surface-variant">(Optional)</span>
          </label>
          <input
            id="contact-organization"
            name="organization"
            type="text"
            autoComplete="organization"
            placeholder="Enter your Company, association, or institution"
            value={form.organization}
            onChange={handleChange}
            aria-invalid={Boolean(errors.organization)}
            aria-describedby={errors.organization ? "error-organization" : undefined}
            className={getFieldClass(Boolean(errors.organization))}
          />
          {errors.organization && (
            <p id="error-organization" className="mt-1.5 font-body text-body-sm text-red-600">
              {errors.organization}
            </p>
          )}
        </div>
      </div>

      {/* Subject */}
      <div>
        <label
          htmlFor="contact-subject"
          className="block font-label text-label-md font-semibold text-light-on-surface"
        >
          Subject <span className="text-red-600">*</span>
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          placeholder="Brief summary of your enquiry"
          value={form.subject}
          onChange={handleChange}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? "error-subject" : undefined}
          className={getFieldClass(Boolean(errors.subject))}
        />
        {errors.subject && (
          <p id="error-subject" className="mt-1.5 font-body text-body-sm text-red-600">
            {errors.subject}
          </p>
        )}
      </div>

      {/* Message */}
      <div>
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="contact-message"
            className="block font-label text-label-md font-semibold text-light-on-surface"
          >
            Message <span className="text-red-600">*</span>
          </label>
          <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
            {form.message.length} / 2000
          </span>
        </div>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          maxLength={2000}
          placeholder="Share details about your enquiry, preferred dates, stall requirements, or how you would like to collaborate..."
          value={form.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "error-message" : undefined}
          className={getFieldClass(Boolean(errors.message))}
        />
        {errors.message && (
          <p id="error-message" className="mt-1.5 font-body text-body-sm text-red-600">
            {errors.message}
          </p>
        )}
      </div>

      {/* Submit */}
      <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <p className="font-body text-body-sm text-light-on-surface-variant">
          Your details are used solely to respond to your festival enquiry.
        </p>

        <button
          type="submit"
          disabled={status === "submitting"}
          style={{ "--wipe-color": "#104D59" }}
          className="btn-wipe inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg font-semibold transition-[transform,box-shadow,opacity] duration-200 ease-[cubic-bezier(0.2,0,0,1)] hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(47,49,146,0.22)] active:translate-y-0 active:scale-[0.98] disabled:opacity-65 disabled:pointer-events-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shrink-0"
        >
          {status === "submitting" ? (
            <>
              <span className="material-symbols-outlined text-[18px] animate-spin" aria-hidden="true">
                progress_activity
              </span>
              <span>Sending enquiry...</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                send
              </span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
