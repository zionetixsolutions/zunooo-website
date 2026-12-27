import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { ASSESSMENT_AREAS, METHODOLOGY_STEPS } from "@/data/siteContent";
import { SectionHeading } from "@/components/common/SectionHeading";
import { RevealSection } from "@/components/common/RevealSection";
import { AnimatedImage } from "@/components/common/AnimatedImage";
import { Button } from "@/components/common/Button";

export const metadata: Metadata = {
  title: "Teaching Methodology",
  description:
    "Discover ZUNOOO's 8-step teaching methodology: initial assessment, individual learning plan, structured live lessons, periodic evaluations, and progress tracking.",
};

export default function TeachingMethodologyPage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-[#922BFF]/20 bg-[#F4F6FF] py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <RevealSection className="space-y-5 lg:col-span-6">
            <SectionHeading
              as="h1"
              eyebrow="Our Pedagogy"
              title="A Clear, Supportive Learning Journey"
              subtitle="Every student progresses through eight intentional stages — from calm initial assessment to documented mastery and recital readiness."
            />
            <div className="pt-2">
              <Button href="/free-demo" variant="primary" size="lg" showArrow>
                Start with a Free Assessment Demo
              </Button>
            </div>
          </RevealSection>

          <div className="lg:col-span-6">
            <AnimatedImage
              src="/images/methodology-lesson.svg"
              alt="Teaching methodology illustration featuring sheet music, metronome, and learning milestones"
              aspectClass="aspect-[3/2]"
              ambient
              frameVariant="purple"
              badge="8-Stage Process"
            />
          </div>
        </div>
      </section>

      {/* 8-Step Learning Journey Timeline */}
      <section className="bg-[#F4F6FF] py-16 sm:py-22">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <SectionHeading
              eyebrow="Step-by-Step Sequence"
              title="From Initial Assessment to Final Evaluation"
              tone="purple"
              align="center"
            />
          </RevealSection>

          <div className="relative mt-12 space-y-6 before:absolute before:top-4 before:bottom-4 before:left-6 before:w-0.5 before:bg-gradient-to-b before:from-[#087BFF]/45 before:via-[#922BFF]/45 before:to-[#E000D8]/45 sm:before:left-8">
            {METHODOLOGY_STEPS.map((item, idx) => (
              <RevealSection
                key={item.step}
                delay={idx * 0.05}
                className="relative flex gap-5 sm:gap-7"
              >
                <div
                  className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 bg-white font-display text-lg font-bold sm:h-16 sm:w-16 sm:text-xl ${
                    idx % 2 === 0
                      ? "border-[#087BFF] text-[#087BFF]"
                      : "border-[#922BFF] text-[#922BFF]"
                  }`}
                >
                  {item.step}
                </div>

                <div className="flex-1 rounded-3xl border border-[#922BFF]/25 bg-white p-5 sm:p-6">
                  <span className="inline-block rounded-full border border-[#E000D8]/35 bg-[#E000D8]/8 px-3 py-0.5 text-xs font-semibold tracking-wider text-[#E000D8] uppercase">
                    {item.focus}
                  </span>
                  <h2
                    className={`font-display mt-2.5 text-xl font-semibold sm:text-2xl ${
                      idx % 2 === 0 ? "text-[#087BFF]" : "text-[#922BFF]"
                    }`}
                  >
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#1A3B7A] sm:text-base">
                    {item.description}
                  </p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Assessment Areas */}
      <section className="border-t border-[#922BFF]/20 bg-[#F7F3FF] py-16 text-[#1A3B7A] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <SectionHeading
              eyebrow="Holistic Evaluation"
              title="Eight Core Assessment Areas"
              subtitle="Progress tracking looks beyond rote piece memorization to evaluate well-rounded musicianship."
              tone="blue"
              align="center"
            />
          </RevealSection>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ASSESSMENT_AREAS.map((item, idx) => (
              <RevealSection
                key={item.area}
                delay={idx * 0.05}
                className={`rounded-2xl border bg-white p-5 text-[#1A3B7A] ${
                  idx % 2 === 0 ? "border-[#087BFF]/35" : "border-[#922BFF]/35"
                }`}
              >
                <CheckCircle2 className="h-5 w-5 text-[#E000D8]" aria-hidden="true" />
                <h3
                  className={`font-display mt-3 text-lg font-semibold ${
                    idx % 2 === 0 ? "text-[#087BFF]" : "text-[#922BFF]"
                  }`}
                >
                  {item.area}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed">{item.detail}</p>
              </RevealSection>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button href="/free-demo" variant="primary" size="lg" showArrow>
              Schedule Your Free Demo Session
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
