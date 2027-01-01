import { z } from "zod";

export const audienceOptions = [
  "OFW",
  "Employee",
  "First-time entrepreneur",
  "Business owner",
  "Professional",
  "Other",
] as const;

export const leadSchema = z.object({
  name: z.string().min(2, "Name is required."),
  email: z.email("Enter a valid email."),
  phone: z.string().min(7, "Phone is required."),
  dateOfBirth: z.string().min(1, "Date of birth is required."),
  address: z.string().min(5, "Address is required."),
  city: z.string().min(2, "City is required."),
  tags: z.string().min(2, "Add at least one tag."),
  bestDescribesYou: z.string().optional(),
  programInterest: z.string().min(2, "Select a program."),
  assignedPartner: z.string().optional(),
  lat: z.number().optional(),
  lng: z.number().optional(),
});

const optionalText = (max: number) => z.string().trim().max(max, `Keep this under ${max} characters.`).optional().default("");

/** Short contact form used by coachjdc.org and by the Elite Life International site. */
export const contactSchema = z.object({
  site: z.enum(["coach", "elite-life"]),
  name: z.string().trim().min(2, "Enter your name.").max(120, "That name is too long."),
  email: z.email("Enter an email like name@example.com.").max(200, "That email is too long."),
  phone: z
    .string()
    .trim()
    .max(40, "That number is too long.")
    .refine((value) => value.replace(/\D/g, "").length >= 7, "Enter your mobile number with the country code."),
  topic: z.string().trim().min(2, "Choose one.").max(80),
  company: optionalText(160),
  website: optionalText(300),
  message: z.string().trim().min(10, "Write at least one full sentence.").max(2000, "Keep this under 2,000 characters."),
  /** Honeypot: people never see this field, bots fill it in. */
  fax: z.string().optional().default(""),
});

export type ContactInput = z.input<typeof contactSchema>;

export type LeadInput = z.infer<typeof leadSchema>;

export const registerSchema = z
  .object({
    name: z.string().min(2, "Full name is required."),
    email: z.email("Enter a valid email."),
    phone: z.string().min(8, "Phone number is required."),
    phoneCountry: z.string().min(2, "Choose a country."),
    company: z.string().min(2, "Company is required."),
    password: z.string().min(8, "Use at least 8 characters."),
    confirmPassword: z.string().min(1, "Confirm your password."),
  })
  .refine((value) => value.password === value.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export const completeProfileSchema = z
  .object({
    bestDescribesYou: z.enum(audienceOptions, { message: "Tell me what best describes you." }),
    bestDescribesYouOther: z.string().optional().default(""),
    dateOfBirth: z.string().min(1, "Date of birth is required."),
    address: z.string().min(5, "Address is required."),
    facebookProfileUrl: z.string().optional().default(""),
  })
  .refine((value) => value.bestDescribesYou !== "Other" || value.bestDescribesYouOther.trim().length >= 2, {
    message: "Tell us what “other” is.",
    path: ["bestDescribesYouOther"],
  });

export function resolveAudienceLabel(option: string, other = "") {
  if (option === "Other") {
    const detail = other.trim();
    return detail ? `Other: ${detail}` : "Other";
  }

  return option;
}

export function splitAudienceValue(value: string) {
  const trimmed = value.trim();
  if (!trimmed) {
    return { option: "" as const, other: "" };
  }
  if (trimmed === "Other" || trimmed.startsWith("Other:")) {
    return { option: "Other" as const, other: trimmed.replace(/^Other:\s*/i, "").trim() };
  }
  if ((audienceOptions as readonly string[]).includes(trimmed)) {
    return { option: trimmed as (typeof audienceOptions)[number], other: "" };
  }
  return { option: "Other" as const, other: trimmed };
}

export const accountProfileSchema = z
  .object({
    name: z.string().min(2, "Full name is required."),
    company: z.string().min(2, "Company is required."),
    phone: z.string().min(8, "Phone number is required."),
    phoneCountry: z.string().min(2, "Choose a country."),
    bestDescribesYou: z.enum(audienceOptions, { message: "Tell me what best describes you." }),
    bestDescribesYouOther: z.string().optional().default(""),
    dateOfBirth: z.string().min(1, "Date of birth is required."),
    address: z.string().min(5, "Address is required."),
    facebookProfileUrl: z.string().optional().default(""),
    currentPassword: z.string().optional().default(""),
    newPassword: z.string().optional().default(""),
    confirmPassword: z.string().optional().default(""),
  })
  .refine((value) => value.bestDescribesYou !== "Other" || value.bestDescribesYouOther.trim().length >= 2, {
    message: "Tell us what “other” is.",
    path: ["bestDescribesYouOther"],
  })
  .refine((value) => !value.newPassword || value.newPassword.length >= 8, {
    message: "Use at least 8 characters.",
    path: ["newPassword"],
  })
  .refine((value) => !value.newPassword || value.newPassword === value.confirmPassword, {
    message: "Those passwords do not match.",
    path: ["confirmPassword"],
  })
  .refine((value) => !value.newPassword || value.currentPassword.length >= 1, {
    message: "Enter your current password to change it.",
    path: ["currentPassword"],
  });

export const loginSchema = z.object({
  email: z.email("Enter a valid email."),
  password: z.string().min(1, "Password is required."),
});

export const forgotPasswordSchema = z.object({
  identifier: z.string().trim().min(5, "Enter the email or mobile number on the account."),
});

export const resetPasswordSchema = z
  .object({
    token: z.string().optional().default(""),
    identifier: z.string().optional().default(""),
    code: z.string().optional().default(""),
    password: z.string().min(8, "Use at least 8 characters."),
    confirmPassword: z.string().min(8, "Confirm your new password."),
  })
  .refine((value) => value.password === value.confirmPassword, {
    message: "Those passwords do not match.",
    path: ["confirmPassword"],
  })
  .refine(
    (value) => value.token.trim().length >= 20 || (value.identifier.trim().length >= 5 && value.code.replace(/\D/g, "").length === 6),
    {
      message: "Use the email reset link, or enter your email/mobile and the 6-digit text code.",
      path: ["code"],
    },
  );

export const elitePaymentMethods = ["GCash"] as const;

export const eliteCheckoutSchema = z.object({
  fullName: z.string().min(2, "Kailangan ang iyong buong pangalan."),
  email: z.email("Hindi wastong email format."),
  phoneCountry: z.string().min(2, "Choose a country.").default("PH"),
  phoneNational: z.string().min(5, "Kailangan ang iyong mobile number."),
  paymentMethod: z.enum(elitePaymentMethods, { message: "Pumili ng payment method." }),
  couponCode: z.string().optional().default(""),
});

export type EliteCheckoutInput = z.infer<typeof eliteCheckoutSchema>;

export const eliteCoachingOfferSchema = z.object({
  paymentMethod: z.enum(elitePaymentMethods, { message: "Pumili ng payment method." }),
  coachingHours: z.number().int().min(1).max(10),
  coachingMode: z.enum(["online", "in-person"], { message: "Choose online or in-person coaching." }),
});

export type EliteCoachingOfferInput = z.infer<typeof eliteCoachingOfferSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type CompleteProfileInput = z.infer<typeof completeProfileSchema>;
