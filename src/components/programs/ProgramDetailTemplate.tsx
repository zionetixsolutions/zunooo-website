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
      <section className="border-b border-[#C6A66B]/25 bg-[#C6A66B] py-12 text-[#F5F1E8] sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="grid items-center gap-8 md:grid-cols-12">
            <div className="flex items-start gap-4 md:col-span-7">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#F5F1E8]/50 bg-[#F5F1E8]/15">
                <Users className="h-6 w-6 text-[#F5F1E8]" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <h2 className="font-display text-2xl font-semibold text-[#F5F1E8] sm:text-3xl">
                  Who Can Join &amp; Learning Levels
                </h2>
                <p className="text-sm leading-relaxed text-[#F5F1E8] sm:text-base">
                  {program.whoCanJoin}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 md:col-span-5 md:justify-end">
              {["Children", "Teenagers", "Adults", "Beginner to Advanced"].map(
                (badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-[#F5F1E8]/60 bg-[#F5F1E8]/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-[#F5F1E8] uppercase"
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
      <section id="curriculum" className="bg-[#F5F1E8] py-16 sm:py-20">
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
      <section className="border-y border-[#C6A66B]/30 bg-[#C6A66B]/8 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="grid gap-8 lg:grid-cols-2">
            {/* Learning Outcomes Card */}
            <div className="rounded-3xl border border-[#C6A66B]/45 bg-[#F5F1E8] p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#C6A66B]/40 bg-[#C6A66B]/12 text-[#C6A66B]">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="font-display text-2xl font-semibold text-[#C6A66B] sm:text-3xl">
                  Student Learning Outcomes
                </h2>
              </div>

              <ul className="mt-6 space-y-3">
                {program.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-3 rounded-xl border border-[#C6A66B]/20 bg-[#C6A66B]/6 px-4 py-3 text-sm font-medium text-[#C6A66B] sm:text-base"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Additional Opportunities & Exam Prep */}
            <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[#C6A66B] bg-[#C6A66B] p-6 text-[#F5F1E8] sm:p-8">
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#F5F1E8]/50 bg-[#F5F1E8]/15 text-[#F5F1E8]">
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="font-display text-2xl font-semibold text-[#F5F1E8] sm:text-3xl">
                    Additional Opportunities
                  </h2>
                </div>

                <ul className="mt-6 space-y-3">
                  {program.opportunities.map((opp) => (
                    <li
                      key={opp}
                      className="flex items-start gap-3 rounded-xl border border-[#F5F1E8]/35 bg-[#F5F1E8]/10 px-4 py-3 text-sm font-medium text-[#F5F1E8] sm:text-base"
                    >
                      <Award
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{opp}</span>
                    </li>
                  ))}
                </ul>

                {program.examPrepared && program.examNote && (
                  <div className="mt-6 rounded-2xl border border-[#F5F1E8]/45 bg-[#F5F1E8]/12 p-4 text-sm leading-relaxed text-[#F5F1E8]">
                    <p className="font-semibold">
                      International Examination Preparation
                    </p>
                    <p className="mt-1">{program.examNote}</p>
                    <div className="mt-3">
                      <Button
                        href="/international-exams"
                        variant="inverse"
                        size="sm"
                        showArrow
                      >
                        Explore International Exams
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              <div className="border-t border-[#F5F1E8]/30 pt-5">
                <Button
                  href="/teaching-methodology"
                  variant="inverse-outline"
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
      <section className="bg-[#F5F1E8] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="space-y-8">
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title={`${program.shortName} Program FAQs`}
              align="center"
            />
            <FAQAccordion items={program.faqs} />
          </RevealSection>
        </div>
      </section>

      {/* 6. Final Free Demo CTA */}
      <section className="border-t border-[#C6A66B]/30 bg-[#C6A66B] py-16 text-[#F5F1E8] sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <RevealSection className="space-y-6">
            <h2 className="font-display text-3xl font-semibold text-[#F5F1E8] sm:text-4xl">
              Experience the {program.name} in a Free Demo Class
            </h2>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#F5F1E8] sm:text-lg">
              Meet an instructor, check your current musical level, and receive an
              individualized learning recommendation with zero commitment.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Button
                href={`/free-demo?program=${encodeURIComponent(program.shortName)}`}
                variant="inverse"
                size="lg"
                showArrow
              >
                Book a Free Demo Class
              </Button>
              <Button href="/programs" variant="inverse-outline" size="lg">
                Compare All Programs
              </Button>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
