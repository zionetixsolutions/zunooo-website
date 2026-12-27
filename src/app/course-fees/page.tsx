import type { Metadata } from "next";
import { CheckCircle2, Globe2, Info } from "lucide-react";
import { PROGRAMS } from "@/data/programs";
import { SectionHeading } from "@/components/common/SectionHeading";
import { RevealSection } from "@/components/common/RevealSection";
import { FAQAccordion } from "@/components/common/FAQAccordion";
import { Button } from "@/components/common/Button";

export const metadata: Metadata = {
  title: "Course Fees",
  description:
    "View what is included in each ZUNOOO program package and request confirmed fee schedules, payment terms, and international options.",
};

const FEE_FAQS = [
  {
    question: "Why are exact fee figures shared upon enquiry?",
    answer:
      "Tuition schedules, lesson frequencies, and payment terms depend on the selected program, learning pathway, and final confirmation from ZUNOOO. We avoid publishing placeholder numbers and provide official approved fee schedules directly during your consultation.",
  },
  {
    question: "Can international students enquire about fees and scheduling?",
    answer:
      "Yes. International learners can submit an enquiry through our Free Demo or Contact form with their country and preferred time window to receive approved international fee details.",
  },
  {
    question: "Is there any fee for the initial demo class?",
    answer:
      "No. The introductory demo class and initial musical assessment are free of charge.",
  },
];

export default function CourseFeesPage() {
  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#922BFF]/20 bg-[#F4F6FF] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-3xl space-y-5">
            <SectionHeading
              as="h1"
              eyebrow="Tuition & Packages"
              title="Course Fees & Program Inclusions"
              subtitle="Every ZUNOOO program includes structured module instruction, guided practice materials, periodic assessments, and individual progress feedback."
            />

            <div className="flex items-start gap-3 rounded-2xl border border-[#922BFF]/40 bg-white p-4 text-sm text-[#1A3B7A]">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#922BFF]" aria-hidden="true" />
              <p>
                Approved tuition schedules, available payment methods, payment
                frequencies, and confirmed course durations are provided directly by
                ZUNOOO upon enquiry and program placement.
              </p>
            </div>
          </RevealSection>

          {/* Program Package Cards (No invented prices) */}
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROGRAMS.map((program, idx) => (
              <RevealSection
                key={program.slug}
                delay={idx * 0.06}
                className={`flex flex-col justify-between rounded-3xl border bg-white p-7 ${
                  idx % 2 === 0 ? "border-[#087BFF]/35" : "border-[#922BFF]/35"
                }`}
              >
                <div>
                  <span className="inline-block rounded-full border border-[#E000D8]/35 bg-[#E000D8]/8 px-3 py-1 text-xs font-semibold tracking-wider text-[#E000D8] uppercase">
                    {program.modules.length} Modules
                  </span>

                  <h2
                    className={`font-display mt-4 text-2xl font-semibold ${
                      idx % 2 === 0 ? "text-[#087BFF]" : "text-[#922BFF]"
                    }`}
                  >
                    {program.name}
                  </h2>

                  <p className="mt-2 rounded-xl border border-dashed border-[#922BFF]/40 bg-[#F7F3FF] px-4 py-3 text-sm font-semibold text-[#922BFF]">
                    Fee &amp; Duration: Confirmed Upon Enquiry
                  </p>

                  <h3 className="mt-5 text-xs font-semibold tracking-wider text-[#087BFF] uppercase">
                    Included in Program
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm text-[#1A3B7A]">
                    {[
                      "Initial musical assessment & level placement",
                      "Structured live lessons across all modules",
                      "Practice exercises & guided assignments",
                      "Periodic assessments & progress reports",
                      ...program.opportunities.slice(0, 1),
                    ].map((inc) => (
                      <li key={inc} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#922BFF]"
                          aria-hidden="true"
                        />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-col gap-2.5 border-t border-[#922BFF]/15 pt-5">
                  <Button
                    href={`/free-demo?program=${encodeURIComponent(program.shortName)}`}
                    variant="primary"
                    size="md"
                    showArrow
                    className="w-full"
                  >
                    Request Fee &amp; Demo
                  </Button>
                  <Button
                    href={`/programs/${program.slug}`}
                    variant="secondary"
                    size="sm"
                    className="w-full"
                  >
                    View Syllabus
                  </Button>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* International Students Enquiry Callout */}
      <section className="border-b border-[#922BFF]/20 bg-[#F7F3FF] py-14 text-[#1A3B7A] sm:py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#922BFF]/35 bg-white text-[#922BFF]">
              <Globe2 className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#922BFF] sm:text-3xl">
                Enquiries from International Students
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#1A3B7A] sm:text-base">
                Learners outside India can specify their country and preferred time
                window in our enquiry form to receive applicable fee schedules and
                confirmed slot options.
              </p>
            </div>
          </div>

          <Button href="/free-demo" variant="primary" size="lg" showArrow>
            Enquire Now
          </Button>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-[#F4F6FF] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="space-y-8">
            <SectionHeading
              eyebrow="Tuition Clarity"
              title="Course Fees FAQs"
              align="center"
            />
            <FAQAccordion items={FEE_FAQS} />
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
