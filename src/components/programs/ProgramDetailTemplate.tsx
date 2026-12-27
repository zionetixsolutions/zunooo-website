import { Award, CheckCircle2, Sparkles, Users } from "lucide-react";
import type { ProgramData } from "@/data/programs";
import { ProgramHero } from "@/components/programs/ProgramHero";
import { CurriculumAccordion } from "@/components/programs/CurriculumAccordion";
import { SectionHeading } from "@/components/common/SectionHeading";
import { RevealSection } from "@/components/common/RevealSection";
import { FAQAccordion } from "@/components/common/FAQAccordion";
import { Button } from "@/components/common/Button";

interface ProgramDetailTemplateProps {
  program: ProgramData;
}

export function ProgramDetailTemplate({ program }: ProgramDetailTemplateProps) {
  return (
    <div>
      {/* 1. Program Hero */}
      <ProgramHero program={program} />

      {/* 2. Who Can Join & Learning Levels */}
      <section className="border-b border-[#922BFF]/20 bg-gradient-to-r from-[#EEF3FF] via-[#F6F0FF] to-[#FDF2FF] py-12 text-[#1A3B7A] sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="grid items-center gap-8 md:grid-cols-12">
            <div className="flex items-start gap-4 md:col-span-7">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#922BFF]/35 bg-white text-[#922BFF] shadow-sm">
                <Users className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <h2 className="font-display text-2xl font-semibold text-[#922BFF] sm:text-3xl">
                  Who Can Join &amp; Learning Levels
                </h2>
                <p className="text-sm leading-relaxed text-[#1A3B7A] sm:text-base">
                  {program.whoCanJoin}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 md:col-span-5 md:justify-end">
              {["Children", "Teenagers", "Adults", "Beginner to Advanced"].map(
                (badge, i) => (
                  <span
                    key={badge}
                    className={`rounded-full border bg-white px-4 py-1.5 text-xs font-semibold tracking-wider uppercase ${
                      i % 2 === 0
                        ? "border-[#087BFF]/45 text-[#087BFF]"
                        : "border-[#922BFF]/45 text-[#922BFF]"
                    }`}
                  >
                    {badge}
                  </span>
                )
              )}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 3. Complete Curriculum Modules */}
      <section id="curriculum" className="bg-[#F4F6FF] py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="space-y-10">
            <SectionHeading
              eyebrow="Structured Syllabus"
              title={`${program.name} Curriculum`}
              subtitle={`Explore all ${program.modules.length} progressive modules crafted to build lasting musical mastery.`}
            />
            <CurriculumAccordion modules={program.modules} />
          </RevealSection>
        </div>
      </section>

      {/* 4. Student Learning Outcomes & Additional Opportunities */}
      <section className="border-y border-[#922BFF]/20 bg-[#F7F3FF] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="grid gap-8 lg:grid-cols-2">
            {/* Learning Outcomes Card */}
            <div className="rounded-3xl border border-[#087BFF]/35 bg-white p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#087BFF]/35 bg-[#087BFF]/10 text-[#087BFF]">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="font-display text-2xl font-semibold text-[#087BFF] sm:text-3xl">
                  Student Learning Outcomes
                </h2>
              </div>

              <ul className="mt-6 space-y-3">
                {program.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-3 rounded-xl border border-[#087BFF]/20 bg-[#F4F6FF] px-4 py-3 text-sm font-medium text-[#1A3B7A] sm:text-base"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#087BFF]"
                      aria-hidden="true"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Additional Opportunities & Exam Prep */}
            <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[#922BFF]/40 bg-white p-6 text-[#1A3B7A] sm:p-8">
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#922BFF]/35 bg-gradient-to-br from-[#922BFF]/15 to-[#E000D8]/15 text-[#922BFF]">
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="font-display text-2xl font-semibold text-[#922BFF] sm:text-3xl">
                    Additional Opportunities
                  </h2>
                </div>

                <ul className="mt-6 space-y-3">
                  {program.opportunities.map((opp) => (
                    <li
                      key={opp}
                      className="flex items-start gap-3 rounded-xl border border-[#922BFF]/20 bg-[#F7F3FF] px-4 py-3 text-sm font-medium text-[#1A3B7A] sm:text-base"
                    >
                      <Award
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#E000D8]"
                        aria-hidden="true"
                      />
                      <span>{opp}</span>
                    </li>
                  ))}
                </ul>

                {program.examPrepared && program.examNote && (
                  <div className="mt-6 rounded-2xl border border-[#E000D8]/35 bg-gradient-to-r from-[#087BFF]/8 via-[#922BFF]/8 to-[#E000D8]/8 p-4 text-sm leading-relaxed text-[#1A3B7A]">
                    <p className="font-semibold text-[#922BFF]">
                      International Examination Preparation
                    </p>
                    <p className="mt-1">{program.examNote}</p>
                    <div className="mt-3">
                      <Button
                        href="/international-exams"
                        variant="secondary"
                        size="sm"
                        showArrow
                      >
                        Explore International Exams
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              <div className="border-t border-[#922BFF]/20 pt-5">
                <Button
                  href="/teaching-methodology"
                  variant="primary"
                  size="md"
                  showArrow
                >
                  See How Lessons Are Taught
                </Button>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 5. Program-Specific FAQs */}
      <section className="bg-[#F4F6FF] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="space-y-8">
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title={`${program.shortName} Program FAQs`}
              tone="purple"
              align="center"
            />
            <FAQAccordion items={program.faqs} tone="purple" />
          </RevealSection>
        </div>
      </section>

      {/* 6. Final Free Demo CTA */}
      <section className="border-t border-[#922BFF]/25 bg-gradient-to-r from-[#EEF3FF] via-[#F5EFFF] to-[#FCEEFF] py-16 text-[#1A3B7A] sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <RevealSection className="space-y-6">
            <h2 className="font-display text-3xl font-semibold text-[#087BFF] sm:text-4xl">
              Experience the {program.name} in a Free Demo Class
            </h2>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#1A3B7A] sm:text-lg">
              Meet an instructor, check your current musical level, and receive an
              individualized learning recommendation with zero commitment.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Button
                href={`/free-demo?program=${encodeURIComponent(program.shortName)}`}
                variant="primary"
                size="lg"
                showArrow
              >
                Book a Free Demo Class
              </Button>
              <Button href="/programs" variant="secondary" size="lg">
                Compare All Programs
              </Button>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
