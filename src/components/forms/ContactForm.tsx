"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import {
  contactFormSchema,
  type ContactFormValues,
} from "@/lib/validations";
import { Button } from "@/components/common/Button";

export function ContactForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      consent: false,
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    if (isSubmitting) return;
    setServerError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (!response.ok) {
        setServerError(
          data.error ?? "Unable to send your message. Please check your entries."
        );
        return;
      }

      setSubmittedRef(data.referenceId);
      reset();
    } catch {
      setServerError("Network error while sending your enquiry. Please try again.");
    }
  };

  if (submittedRef) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-3xl border-2 border-[#087BFF]/45 bg-white p-8 text-center text-[#1A3B7A] shadow-sm"
        role="status"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-[#087BFF] to-[#922BFF] text-white shadow-sm">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </div>
        <h3 className="font-display mt-5 text-2xl font-semibold text-[#087BFF]">
          Message Sent Successfully
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#1A3B7A]">
          Thank you for reaching out to ZUNOOO. Your general enquiry reference is{" "}
          <span className="font-semibold text-[#E000D8]">{submittedRef}</span>.
        </p>
        <div className="mt-6">
          <Button
            onClick={() => setSubmittedRef(null)}
            variant="secondary"
            size="md"
          >
            Send Another Message
          </Button>
        </div>
      </motion.div>
    );
  }

  const inputClass =
    "w-full rounded-xl border border-[#087BFF]/35 bg-[#F4F6FF] px-4 py-3 text-sm font-medium text-[#1A3B7A] placeholder:text-[#1A3B7A]/50 transition-colors focus:border-[#922BFF] focus:outline-none focus:ring-2 focus:ring-[#922BFF]/25";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-3xl border border-[#922BFF]/30 bg-white p-6 shadow-sm sm:p-8"
    >
      <h2 className="font-display text-2xl font-semibold text-[#087BFF] sm:text-3xl">
        General Contact Form
      </h2>

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-2xl border border-dashed border-[#E000D8] bg-[#E000D8]/10 p-4 text-sm font-medium text-[#E000D8]"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-fullName"
            className="mb-1.5 block text-sm font-semibold text-[#087BFF]"
          >
            Full Name *
          </label>
          <input
            id="contact-fullName"
            type="text"
            placeholder="Your full name"
            className={inputClass}
            {...register("fullName")}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs font-semibold text-[#E000D8]">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-sm font-semibold text-[#922BFF]"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            placeholder="you@example.com"
            className={inputClass}
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1 text-xs font-semibold text-[#E000D8]">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-phone"
            className="mb-1.5 block text-sm font-semibold text-[#922BFF]"
          >
            Phone / WhatsApp <span className="font-normal text-[#1A3B7A]/70">(Optional)</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            placeholder="+91 ..."
            className={inputClass}
            {...register("phone")}
          />
          {errors.phone && (
            <p className="mt-1 text-xs font-semibold text-[#E000D8]">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="mb-1.5 block text-sm font-semibold text-[#087BFF]"
          >
            Subject *
          </label>
          <input
            id="contact-subject"
            type="text"
            placeholder="Programs, fees, or exam enquiry"
            className={inputClass}
            {...register("subject")}
          />
          {errors.subject && (
            <p className="mt-1 text-xs font-semibold text-[#E000D8]">
              {errors.subject.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-sm font-semibold text-[#087BFF]"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          placeholder="How can ZUNOOO assist you?"
          className={inputClass}
          {...register("message")}
        />
        {errors.message && (
          <p className="mt-1 text-xs font-semibold text-[#E000D8]">
            {errors.message.message}
          </p>
        )}
      </div>

      <div className="rounded-2xl border border-[#922BFF]/30 bg-[#F7F3FF] p-3.5">
        <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#1A3B7A] sm:text-sm">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#922BFF]"
            {...register("consent")}
          />
         <span>
          I agree that ZUNOOO may use the information I provide to respond to my
           enquiry. I have read the{" "}
         <a
           href="/privacy-policy"
           target="_blank"
           rel="noopener noreferrer"
           className="font-semibold text-[#087BFF] underline decoration-[#E000D8]/60 underline-offset-2 hover:text-[#922BFF]"
          >
         Privacy Policy
         </a>
         .
        </span>
        </label>
        {errors.consent && (
          <p className="mt-1 text-xs font-semibold text-[#E000D8]">
            {errors.consent.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        loading={isSubmitting}
        disabled={isSubmitting}
        showArrow={!isSubmitting}
      >
        {isSubmitting ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
}
