import type { Metadata } from "next";
import { Award, Layers } from "lucide-react";
import { PROGRAMS } from "@/data/programs";
import { ProgramCard } from "@/components/programs/ProgramCard";
import { SectionHeading } from "@/components/common/SectionHeading";
import { RevealSection } from "@/components/common/RevealSection";
import { FAQAccordion } from "@/components/common/FAQAccordion";
import { Button } from "@/components/common/Button";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "Browse all five ZUNOOO programs — Piano, Guitar, Drums, Keyboard, and Carnatic Vocal — and explore each detailed curriculum.",
};

const PROGRAMS_FAQS = [
  {
    question: "How do I choose between Piano and Keyboard?",
    answer:
      "The Piano Program focuses on grand-staff classical and contemporary piano technique plus international graded piano exams. The Keyboard Program highlights melody playing, chord-chart accompaniment, rhythm styles, and creative arrangement.",
  },
  {
    question: "Does ZUNOOO offer Western vocal training?",
    answer:
      "No. ZUNOOO's vocal curriculum is exclusively dedicated to traditional Carnatic Vocal music (Sarali Varisai through Kritis and Manodharma). Western vocal training is not offered.",
  },
  {
    question: "How is a student placed at the right starting level?",
    answer:
      "Every student starts with an initial assessment during or following the free demo class. Based on age, prior experience, and goals, the instructor recommends the right module starting point.",
  },
];

export default function ProgramsListingPage() {
  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#922BFF]/20 bg-[#F4F6FF] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-3xl">
            <SectionHeading
              as="h1"
              eyebrow="Five Dedicated Tracks"
              title="ZUNOOO Music Programs"
              subtitle="Select any program below to view its full module-by-module curriculum, student learning outcomes, examination pathways, and program FAQs."
            />
          </RevealSection>

          {/* Five Program Cards */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROGRAMS.map((program, idx) => (
              <ProgramCard key={program.slug} program={program} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Beginner-to-Advanced Overview & International Exams Callout */}
      <section className="border-b border-[#922BFF]/20 bg-[#F7F3FF] py-16 text-[#1A3B7A] sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <RevealSection className="rounded-3xl border border-[#087BFF]/35 bg-white p-7 text-[#1A3B7A] sm:p-8">
            <Layers className="h-7 w-7 text-[#087BFF]" aria-hidden="true" />
            <h2 className="font-display mt-4 text-2xl font-semibold text-[#087BFF] sm:text-3xl">
              From First Note to Confident Performance
            </h2>
            <p className="mt-3 text-sm leading-relaxed sm:text-base">
              Each program progresses methodically from fundamentals through
              advanced technique and stage performance. Exact pacing and course
              duration are tailored to the learner&apos;s age, practice rhythm, and
              assessment milestones.
            </p>
            <div className="mt-6">
              <Button href="/teaching-methodology" variant="primary" size="md" showArrow>
                See Our Learning Journey
              </Button>
            </div>
          </RevealSection>

          <RevealSection
            delay={0.08}
            className="rounded-3xl border border-[#922BFF]/35 bg-white p-7 text-[#1A3B7A] sm:p-8"
          >
            <Award className="h-7 w-7 text-[#E000D8]" aria-hidden="true" />
            <h2 className="font-display mt-4 text-2xl font-semibold text-[#922BFF] sm:text-3xl">
              International Grade Exam Preparation
            </h2>
            <p className="mt-3 text-sm leading-relaxed sm:text-base">
              Learners in Piano, Guitar, and Drums may opt into structured grade
              preparation for ABRSM, Trinity College London, and Rockschool (RSL
              Awards), covering repertoire, technical studies, sight-reading, aural
              training, and mock evaluations.
            </p>
            <div className="mt-6">
              <Button
                href="/international-exams"
                variant="secondary"
                size="md"
                showArrow
              >
                Explore International Exams
              </Button>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* FAQs & Demo CTA */}
      <section className="bg-[#F4F6FF] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="space-y-8">
            <SectionHeading
              eyebrow="Admissions Questions"
              title="Programs Overview FAQs"
              align="center"
            />
            <FAQAccordion items={PROGRAMS_FAQS} />
            <div className="pt-4 text-center">
              <Button href="/free-demo" variant="primary" size="lg" showArrow>
                Book a Free Demo Class
              </Button>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
