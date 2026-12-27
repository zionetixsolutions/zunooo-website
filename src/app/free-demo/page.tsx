import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckCircle2, Clock, Music, Sparkles } from "lucide-react";
import { DemoEnquiryForm } from "@/components/forms/DemoEnquiryForm";
import { SectionHeading } from "@/components/common/SectionHeading";
import { RevealSection } from "@/components/common/RevealSection";

export const metadata: Metadata = {
  title: "Book a Free Demo Class",
  description:
    "Request a free demo class at ZUNOOO for Piano, Guitar, Drums, Keyboard, or Carnatic Vocal. No account required.",
};

export default function FreeDemoPage() {
  return (
    <section className="bg-[#F4F6FF] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Explanation */}
          <RevealSection className="space-y-6 lg:col-span-5">
            <SectionHeading
              as="h1"
              eyebrow="Free Demo Class"
              title="Experience ZUNOOO Before You Enrol"
              subtitle="Submit your enquiry below and our team will coordinate a live one-on-one introductory demo session at a mutually confirmed time."
            />

            <div className="space-y-4 rounded-3xl border border-[#922BFF]/30 bg-white p-6">
              <h2 className="font-display text-xl font-semibold text-[#922BFF]">
                What Happens During Your Demo?
              </h2>
              <ul className="space-y-3 text-sm text-[#1A3B7A]">
                {[
                  {
                    icon: Music,
                    text: "Friendly musical interaction tailored to your chosen program.",
                  },
                  {
                    icon: Sparkles,
                    text: "Initial assessment of current skill, rhythm, and pitch familiarity.",
                  },
                  {
                    icon: CheckCircle2,
                    text: "Recommended starting module & individual learning plan.",
                  },
                  {
                    icon: Clock,
                    text: "Guidance on lesson schedule, practice tools, and optional grade exams.",
                  },
                ].map((step) => {
                  const Icon = step.icon;
                  return (
                    <li key={step.text} className="flex items-start gap-3">
                      <Icon
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#E000D8]"
                        aria-hidden="true"
                      />
                      <span>{step.text}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#087BFF]/35 bg-gradient-to-br from-[#EEF3FF] via-[#F5EFFF] to-[#FCEEFF] p-5 text-sm text-[#1A3B7A]">
              <p className="font-semibold text-[#087BFF]">Simple &amp; Direct Enquiry</p>
              <p className="mt-1 leading-relaxed">
                No user account, login, or payment is required to submit a free demo
                request. Preferred time slots are subject to final confirmation by
                ZUNOOO.
              </p>
            </div>
          </RevealSection>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-3xl border border-[#922BFF]/30 bg-white p-10 text-center text-sm font-medium text-[#922BFF]">
                  Loading demo enquiry form...
                </div>
              }
            >
              <DemoEnquiryForm />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
