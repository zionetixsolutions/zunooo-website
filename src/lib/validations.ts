import { z } from "zod";

export const DEMO_PROGRAMS = [
  "Piano",
  "Guitar",
  "Drums",
  "Keyboard",
  "Carnatic Vocal",
] as const;

export const LEARNING_LEVELS = ["Beginner", "Intermediate", "Advanced"] as const;

export const AGE_GROUPS = [
  "Children (5–9 years)",
  "Pre-Teens (10–12 years)",
  "Teenagers (13–17 years)",
  "Adults (18+ years)",
] as const;

export const PREFERRED_TIMES = [
  "Weekday Morning",
  "Weekday Afternoon",
  "Weekday Evening",
  "Weekend Morning",
  "Weekend Afternoon",
  "Flexible / To Be Confirmed",
] as const;

export const demoEnquirySchema = z.object({
  studentName: z
    .string()
    .trim()
    .min(2, "Please enter the student's full name (at least 2 characters).")
    .max(100, "Student name must be under 100 characters."),
  parentName: z
    .string()
    .trim()
    .max(100, "Parent or guardian name must be under 100 characters.")
    .optional()
    .or(z.literal("")),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  countryCode: z
    .string()
    .trim()
    .min(1, "Please select or enter a country code.")
    .max(10, "Country code is too long."),
  phone: z
    .string()
    .trim()
    .regex(
      /^[0-9\s\-()]{6,20}$/,
      "Please enter a valid phone number (6–20 digits)."
    ),
  country: z
    .string()
    .trim()
    .min(2, "Please enter your country.")
    .max(80, "Country name is too long."),
  ageGroup: z.enum(AGE_GROUPS, {
    message: "Please select an age group.",
  }),
  program: z.enum(DEMO_PROGRAMS, {
    message: "Please select an interested program.",
  }),
  learningLevel: z.enum(LEARNING_LEVELS, {
    message: "Please select the current learning level.",
  }),
  preferredTime: z.enum(PREFERRED_TIMES, {
    message: "Please choose a preferred time window.",
  }),
  message: z
    .string()
    .trim()
    .max(1000, "Additional message must be under 1000 characters.")
    .optional()
    .or(z.literal("")),
  consent: z.boolean().refine((val) => val === true, {
    message: "Please confirm consent so ZUNOOO can respond to your demo enquiry.",
  }),
});

export type DemoEnquiryFormValues = z.infer<typeof demoEnquirySchema>;

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name must be under 100 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .max(25, "Phone number is too long.")
    .optional()
    .or(z.literal("")),
  subject: z
    .string()
    .trim()
    .min(3, "Please enter a brief subject.")
    .max(140, "Subject must be under 140 characters."),
  message: z
    .string()
    .trim()
    .min(10, "Please share a short message (at least 10 characters).")
    .max(1500, "Message must be under 1500 characters."),
  consent: z.boolean().refine((val) => val === true, {
    message: "Please accept the enquiry consent notice.",
  }),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
