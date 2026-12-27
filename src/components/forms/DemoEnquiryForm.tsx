"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Sparkles } from "lucide-react";
import {
  AGE_GROUPS,
  DEMO_PROGRAMS,
  LEARNING_LEVELS,
  PREFERRED_TIMES,
  demoEnquirySchema,
  type DemoEnquiryFormValues,
} from "@/lib/validations";
import { Button } from "@/components/common/Button";

const COUNTRY_CODES = [
  { label: "+91 (IN)", value: "+91" },
  { label: "+1 (US/CA)", value: "+1" },
  { label: "+44 (UK)", value: "+44" },
  { label: "+61 (AU)", value: "+61" },
  { label: "+65 (SG)", value: "+65" },
  { label: "+971 (UAE)", value: "+971" },
  { label: "+49 (DE)", value: "+49" },
  { label: "Other", value: "+" },
];

const COUNTRIES = [
  "India",
  "United States",
  "United Kingdom",
  "United Arab Emirates",
  "Singapore",
  "Australia",
  "Canada",
  "Germany",
  "Malaysia",
  "Other International Location",
];

interface SubmissionReceipt {
  referenceId: string;
  studentName: string;
  program: string;
  preferredTime: string;
}

export function DemoEnquiryForm() {
  const searchParams = useSearchParams();
  const [serverError, setServerError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  const preselectedProgram = searchParams.get("program");
  const matchedProgram = DEMO_PROGRAMS.find(
    (p) => p.toLowerCase() === preselectedProgram?.toLowerCase()
  );

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<DemoEnquiryFormValues>({
    resolver: zodResolver(demoEnquirySchema),
    defaultValues: {
      studentName: "",
      parentName: "",
      email: "",
      countryCode: "+91",
      phone: "",
      country: "India",
      ageGroup: "Children (5–9 years)",
      program: matchedProgram ?? "Piano",
      learningLevel: "Beginner",
      preferredTime: "Weekend Morning",
      message: "",
      consent: false,
    },
  });

  useEffect(() => {
    if (matchedProgram) {
      setValue("program", matchedProgram);
    }
  }, [matchedProgram, setValue]);

  const onSubmit = async (values: DemoEnquiryFormValues) => {
    if (isSubmitting) return;
    setServerError(null);

    try {
      const response = await fetch("/api/demo-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (!response.ok) {
        setServerError(
          data.error ?? "Unable to submit your demo request. Please review your details."
        );
        return;
      }

      setReceipt({
        referenceId: data.referenceId,
        studentName: values.studentName,
        program: values.program,
        preferredTime: values.preferredTime,
      });
      reset();
    } catch {
      setServerError(
        "A connection issue occurred while sending your request. Please try again."
      );
    }
  };

  if (receipt) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="rounded-3xl border-2 border-[#922BFF]/50 bg-white p-8 text-center text-[#1A3B7A] shadow-sm sm:p-10"
        role="status"
        aria-live="polite"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#087BFF] via-[#922BFF] to-[#E000D8] text-white">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>

        <h2 className="font-display mt-6 text-3xl font-semibold text-[#087BFF]">
          Free Demo Request Received
        </h2>

        <p className="mx-auto mt-3 max-w-lg text-base leading-relaxed text-[#1A3B7A]">
          Thank you, <span className="font-semibold">{receipt.studentName}</span>. Your
          enquiry for the{" "}
          <span className="font-semibold text-[#922BFF]">{receipt.program}</span>{" "}
          ({receipt.preferredTime}) has been logged for confirmation by the ZUNOOO
          admissions desk.
        </p>

        <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full border border-[#E000D8]/45 bg-[#E000D8]/8 px-5 py-2 text-sm font-semibold text-[#E000D8]">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          <span>Enquiry Reference: {receipt.referenceId}</span>
        </div>

        <p className="mt-5 text-xs text-[#1A3B7A]">
          Final demo slot timing will be confirmed directly by ZUNOOO. No account was
          created.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button
            onClick={() => setReceipt(null)}
            variant="secondary"
            size="md"
          >
            Submit Another Enquiry
          </Button>
          <Button href="/programs" variant="primary" size="md" showArrow>
            Explore All Programs
          </Button>
        </div>
      </motion.div>
    );
  }

  const inputClass =
    "w-full rounded-xl border border-[#087BFF]/35 bg-[#F4F6FF]/60 px-4 py-3 text-sm font-medium text-[#1A3B7A] placeholder:text-[#1A3B7A]/50 transition-colors focus:border-[#922BFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#922BFF]/30";
  const labelClass = "mb-1.5 block text-sm font-semibold text-[#1A3B7A]";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-6 rounded-3xl border border-[#922BFF]/30 bg-white p-6 shadow-[0_14px_36px_-18px_rgba(146,43,255,0.22)] sm:p-8 lg:p-10"
    >
      <div className="border-b border-[#922BFF]/20 pb-5">
        <h2 className="font-display text-2xl font-semibold text-[#087BFF] sm:text-3xl">
          Request Your Free Demo Class
        </h2>
        <p className="mt-1.5 text-sm text-[#1A3B7A]">
          Fields marked with * are required. Preferred time slots are subject to
          confirmation by ZUNOOO.
        </p>
      </div>

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-dashed border-[#E000D8] bg-[#E000D8]/8 p-4 text-sm font-medium text-[#E000D8]"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Student Name */}
        <div>
          <label htmlFor="studentName" className={labelClass}>
            Student Name *
          </label>
          <input
            id="studentName"
            type="text"
            autoComplete="name"
            placeholder="Full name of the student"
            aria-invalid={Boolean(errors.studentName)}
            className={inputClass}
            {...register("studentName")}
          />
          {errors.studentName && (
            <FieldError message={errors.studentName.message} />
          )}
        </div>

        {/* Parent / Guardian Name */}
        <div>
          <label htmlFor="parentName" className={labelClass}>
            Parent / Guardian Name{" "}
            <span className="font-normal">(Required for minors)</span>
          </label>
          <input
            id="parentName"
            type="text"
            placeholder="Parent or guardian name (if applicable)"
            aria-invalid={Boolean(errors.parentName)}
            className={inputClass}
            {...register("parentName")}
          />
          {errors.parentName && (
            <FieldError message={errors.parentName.message} />
          )}
        </div>

        {/* Email Address */}
        <div>
          <label htmlFor="email" className={labelClass}>
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            className={inputClass}
            {...register("email")}
          />
          {errors.email && <FieldError message={errors.email.message} />}
        </div>

        {/* Phone Number with Country Code */}
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone / WhatsApp Number *
          </label>
          <div className="flex gap-2">
            <select
              aria-label="Country dialing code"
              className="w-32 shrink-0 rounded-xl border border-[#087BFF]/35 bg-[#F4F6FF]/60 px-3 py-3 text-sm font-medium text-[#1A3B7A] focus:border-[#922BFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#922BFF]/30"
              {...register("countryCode")}
            >
              {COUNTRY_CODES.map((c) => (
                <option key={c.label} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
            <input
              id="phone"
              type="tel"
              autoComplete="tel-national"
              placeholder="98765 43210"
              aria-invalid={Boolean(errors.phone)}
              className={inputClass}
              {...register("phone")}
            />
          </div>
          {(errors.countryCode || errors.phone) && (
            <FieldError
              message={errors.phone?.message ?? errors.countryCode?.message}
            />
          )}
        </div>

        {/* Country */}
        <div>
          <label htmlFor="country" className={labelClass}>
            Country *
          </label>
          <select
            id="country"
            aria-invalid={Boolean(errors.country)}
            className={inputClass}
            {...register("country")}
          >
            {COUNTRIES.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
          {errors.country && <FieldError message={errors.country.message} />}
        </div>

        {/* Age Group */}
        <div>
          <label htmlFor="ageGroup" className={labelClass}>
            Age Group *
          </label>
          <select
            id="ageGroup"
            aria-invalid={Boolean(errors.ageGroup)}
            className={inputClass}
            {...register("ageGroup")}
          >
            {AGE_GROUPS.map((age) => (
              <option key={age} value={age}>
                {age}
              </option>
            ))}
          </select>
          {errors.ageGroup && <FieldError message={errors.ageGroup.message} />}
        </div>

        {/* Interested Program */}
        <div>
          <label htmlFor="program" className={labelClass}>
            Interested Program *
          </label>
          <select
            id="program"
            aria-invalid={Boolean(errors.program)}
            className={inputClass}
            {...register("program")}
          >
            {DEMO_PROGRAMS.map((prog) => (
              <option key={prog} value={prog}>
                {prog}
              </option>
            ))}
          </select>
          {errors.program && <FieldError message={errors.program.message} />}
        </div>

        {/* Current Learning Level */}
        <div>
          <label htmlFor="learningLevel" className={labelClass}>
            Current Learning Level *
          </label>
          <select
            id="learningLevel"
            aria-invalid={Boolean(errors.learningLevel)}
            className={inputClass}
            {...register("learningLevel")}
          >
            {LEARNING_LEVELS.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
          {errors.learningLevel && (
            <FieldError message={errors.learningLevel.message} />
          )}
        </div>

        {/* Preferred Time */}
        <div className="sm:col-span-2">
          <label htmlFor="preferredTime" className={labelClass}>
            Preferred Time Window *{" "}
            <span className="font-normal">
              (Subject to final confirmation by ZUNOOO)
            </span>
          </label>
          <select
            id="preferredTime"
            aria-invalid={Boolean(errors.preferredTime)}
            className={inputClass}
            {...register("preferredTime")}
          >
            {PREFERRED_TIMES.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
          {errors.preferredTime && (
            <FieldError message={errors.preferredTime.message} />
          )}
        </div>

        {/* Additional Message */}
        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelClass}>
            Additional Message <span className="font-normal">(Optional)</span>
          </label>
          <textarea
            id="message"
            rows={4}
            placeholder="Share prior instrument experience, international exam goals, or preferred time zone..."
            aria-invalid={Boolean(errors.message)}
            className={inputClass}
            {...register("message")}
          />
          {errors.message && <FieldError message={errors.message.message} />}
        </div>
      </div>

      {/* Privacy & Consent Notice */}
      <div className="rounded-2xl border border-[#922BFF]/25 bg-[#F7F3FF] p-4">
        <label className="flex cursor-pointer items-start gap-3 text-sm text-[#1A3B7A]">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 shrink-0 accent-[#922BFF]"
            {...register("consent")}
          />
          <span>
        I agree that ZUNOOO may use the information provided to respond to this
         demo request and coordinate scheduling. I have read the{" "}
      <a
    href="/privacy-policy"
    target="_blank"
    rel="noopener noreferrer"
    className="font-semibold text-[#922BFF] underline underline-offset-2 hover:text-[#E000D8]"
  >
    Privacy Policy
  </a>
  .
</span>
        </label>
        {errors.consent && <FieldError message={errors.consent.message} />}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <p className="text-xs text-[#1A3B7A]">
          Need general information instead? Email or message us on the Contact page.
        </p>
        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={isSubmitting}
          disabled={isSubmitting}
          showArrow={!isSubmitting}
        >
          {isSubmitting ? "Submitting Request..." : "Submit Demo Enquiry"}
        </Button>
      </div>
    </form>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p
      role="alert"
      className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#E000D8]"
    >
      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </p>
  );
}
