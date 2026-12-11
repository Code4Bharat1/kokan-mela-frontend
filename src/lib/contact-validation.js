export const INQUIRY_CATEGORIES = [
  {
    value: "general",
    label: "General Enquiry",
    description: "Festival dates, visitor passes, schedule, or venue information",
  },
  {
    value: "sponsorship",
    label: "Sponsorship & Partnerships",
    description: "Event Partner, Sponsor, Co-Sponsor, or Donor packages",
  },
  {
    value: "stalls",
    label: "Stall & Exhibition Booking",
    description: "Culinary, handicrafts, Konkan produce, or commercial stalls",
  },
  {
    value: "cultural",
    label: "Cultural & Literary Participation",
    description: "Stage performances, poetry, heritage showcases, or workshops",
  },
  {
    value: "job-fair",
    label: "Job Fair & Mentorship",
    description: "Employer booths, career guidance, or youth mentorship",
  },
  {
    value: "media",
    label: "Media, Press & Volunteering",
    description: "Press accreditation, community outreach, or volunteer teams",
  },
];

const ALLOWED_CATEGORIES = new Set(INQUIRY_CATEGORIES.map((item) => item.value));

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s().-]{7,20}$/;

/**
 * Normalizes and trims incoming contact form fields.
 */
export function sanitizeContactPayload(raw = {}) {
  const toCleanString = (val) => (typeof val === "string" ? val.trim() : "");

  return {
    name: toCleanString(raw.name),
    email: toCleanString(raw.email).toLowerCase(),
    phone: toCleanString(raw.phone),
    organization: toCleanString(raw.organization),
    inquiryType: toCleanString(raw.inquiryType) || "general",
    subject: toCleanString(raw.subject),
    message: toCleanString(raw.message),
    website: toCleanString(raw.website), // Honeypot field
  };
}

/**
 * Validates sanitized contact payload and returns field-level errors.
 */
export function validateContactPayload(payload) {
  const errors = {};

  if (!payload.name) {
    errors.name = "Please enter your full name.";
  } else if (payload.name.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  } else if (payload.name.length > 100) {
    errors.name = "Name cannot exceed 100 characters.";
  }

  if (!payload.email) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_REGEX.test(payload.email) || payload.email.length > 150) {
    errors.email = "Please enter a valid email address.";
  }

  if (payload.phone && !PHONE_REGEX.test(payload.phone)) {
    errors.phone = "Please enter a valid phone or WhatsApp number.";
  }

  if (payload.organization && payload.organization.length > 120) {
    errors.organization = "Organization name cannot exceed 120 characters.";
  }

  if (!ALLOWED_CATEGORIES.has(payload.inquiryType)) {
    errors.inquiryType = "Please select a valid enquiry topic.";
  }

  if (!payload.subject) {
    errors.subject = "Please enter a brief subject.";
  } else if (payload.subject.length < 3) {
    errors.subject = "Subject must be at least 3 characters.";
  } else if (payload.subject.length > 150) {
    errors.subject = "Subject cannot exceed 150 characters.";
  }

  if (!payload.message) {
    errors.message = "Please enter your message.";
  } else if (payload.message.length < 10) {
    errors.message = "Message must be at least 10 characters so our team can assist you properly.";
  } else if (payload.message.length > 2000) {
    errors.message = "Message cannot exceed 2,000 characters.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
