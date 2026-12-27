
import type { Metadata } from "next";
import {
  ClipboardList,
  Video,
  Award,
  MessageSquareText,
  History,
  CheckCircle2,
  Music2,
  BookOpen,
  Target,
  TrendingUp,
  FileVideo2,
} from "lucide-react";

import { SectionHeading } from "@/components/common/SectionHeading";
import { RevealSection } from "@/components/common/RevealSection";
import { FAQAccordion } from "@/components/common/FAQAccordion";
import { Button } from "@/components/common/Button";

export const metadata: Metadata = {
  title: "Student Assessment & Evaluation",
  description:
    "Discover how ZUNOOO evaluates student progress through practical music assignments, video-based examinations, teacher feedback and performance assessments across five music programs.",
};

const ASSESSMENT_STEPS = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Assignments & Instructions",
    description:
      "Teachers provide assignments and examination instructions based on the lessons completed and the student's current learning level.",
  },
  {
    number: "02",
    icon: Music2,
    title: "Prepare Your Performance",
    description:
      "Students practise the assigned musical exercises, notes, techniques or compositions before attempting their assessment.",
  },
  {
    number: "03",
    icon: Video,
    title: "Record & Submit",
    description:
      "Students record their musical performance and upload the video through the ZUNOOO examination interface for evaluation.",
  },
  {
    number: "04",
    icon: Award,
    title: "Teacher Evaluation",
    description:
      "Teachers review the submitted performances and evaluate students based on accuracy, technique, rhythm, timing and understanding.",
  },
  {
    number: "05",
    icon: MessageSquareText,
    title: "Marks & Feedback",
    description:
      "Students receive their assessment results, marks and teacher feedback to understand their performance and identify areas for improvement.",
  },
  {
    number: "06",
    icon: History,
    title: "Track Your Progress",
    description:
      "Previous assessments and submissions remain available through the examination interface, helping students follow their learning journey.",
  },
];

const EVALUATION_AREAS = [
  {
    title: "Musical Accuracy",
    description:
      "Correct notes, swaras, musical patterns and compositions.",
  },
  {
    title: "Rhythm & Timing",
    description:
      "Understanding rhythm, tempo, beat and timing.",
  },
  {
    title: "Technique & Control",
    description:
      "Instrument handling, playing techniques and performance control.",
  },
  {
    title: "Musical Understanding",
    description:
      "Understanding the concepts and lessons covered during classes.",
  },
  {
    title: "Practical Performance",
    description:
      "Ability to perform assigned exercises and musical pieces.",
  },
  {
    title: "Learning Improvement",
    description:
      "Development, consistency and progress across assessments.",
  },
];

const PROGRAMS = [
  "Piano",
  "Guitar",
  "Drums",
  "Keyboard",
  "Carnatic Vocal",
];

const EXAM_FAQS = [
  {
    question: "Who conducts the examinations at ZUNOOO?",
    answer:
      "Examinations and assessments are conducted internally by ZUNOOO teachers based on the student's learning progress and the topics covered during their classes.",
  },
  {
    question: "How do students attend their practical examinations?",
    answer:
      "Students receive examination instructions and assignments through the ZUNOOO examination interface. They prepare the assigned musical exercises, record their performances and upload the videos through the interface.",
  },
  {
    question: "How are student performances evaluated?",
    answer:
      "Teachers review submitted performance videos and evaluate students based on musical accuracy, rhythm, timing, technique, understanding and overall performance.",
  },
  {
    question: "Will students receive marks and feedback?",
    answer:
      "Yes. Students can access their assessment marks and teacher feedback through the examination interface. This helps them understand their strengths and identify areas that need further practice.",
  },
  {
    question: "Can students view their previous assessments?",
    answer:
      "Yes. Students can access their previous assessment submissions and records through the examination interface to follow their learning progress.",
  },
  {
    question: "Which programs include these assessments?",
    answer:
      "The assessment process applies to all five ZUNOOO programs: Piano, Guitar, Drums, Keyboard and Carnatic Vocal.",
  },
];

export default function InternationalExamsPage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-[#922BFF]/20 bg-[#F4F6FF] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="mx-auto max-w-4xl space-y-6 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E000D8]/40 bg-[#E000D8]/8 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-[#E000D8]">
              <Award className="h-4 w-4" />
              Student Assessment & Evaluation
            </span>

            <h1 className="font-display text-4xl font-semibold leading-tight text-[#087BFF] sm:text-5xl lg:text-6xl">
              Every Lesson Matters.
              <span className="mt-2 block text-[#922BFF]">
                Every Performance Shows Progress.
              </span>
            </h1>

            <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#1A3B7A] sm:text-lg">
              At ZUNOOO, learning goes beyond attending music classes.
              Our internal assessment system helps students demonstrate
              their musical understanding through practical assignments,
              recorded performances and continuous teacher evaluation.
            </p>

            <div className="flex flex-wrap justify-center gap-3 pt-3">
              {PROGRAMS.map((program, i) => (
                <span
                  key={program}
                  className={`rounded-full border bg-white px-4 py-2 text-sm font-medium ${
                    i % 2 === 0
                      ? "border-[#087BFF]/45 text-[#087BFF]"
                      : "border-[#922BFF]/45 text-[#922BFF]"
                  }`}
                >
                  {program}
                </span>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Introduction */}
      <section className="bg-[#F4F6FF] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <RevealSection className="space-y-5">
            <SectionHeading
              eyebrow="Beyond Regular Music Classes"
              title="Learning Is Important. Understanding Progress Is Essential."
            />

            <p className="text-sm leading-relaxed text-[#1A3B7A] sm:text-base">
              Every student learns differently. That is why ZUNOOO follows
              an assessment approach based on individual learning progress
              rather than a fixed examination pattern.
            </p>

            <p className="text-sm leading-relaxed text-[#1A3B7A] sm:text-base">
              Teachers assign practical exercises and examinations according
              to the lessons completed. Students demonstrate what they have
              learned through recorded musical performances, which are
              reviewed and evaluated by their teachers.
            </p>

            <p className="text-sm leading-relaxed text-[#1A3B7A] sm:text-base">
              This process helps students understand their current abilities,
              receive meaningful feedback and continue improving with
              structured guidance.
            </p>
          </RevealSection>

          <RevealSection delay={0.15}>
            <div className="rounded-3xl border border-[#922BFF]/35 bg-white p-8 text-[#1A3B7A] shadow-[0_14px_36px_-18px_rgba(146,43,255,0.22)] sm:p-10">
              <Target className="mb-6 h-10 w-10 text-[#E000D8]" />

              <h2 className="font-display text-3xl font-semibold text-[#922BFF]">
                Our Assessment Philosophy
              </h2>

              <p className="mt-4 text-sm leading-relaxed">
                We believe that every assessment should help a student
                learn something new about their musical abilities.
                Our focus is not simply on marks, but on understanding,
                practical performance and continuous improvement.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "Individual learning-based assessments",
                  "Practical performance evaluation",
                  "Structured teacher feedback",
                  "Continuous progress monitoring",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#087BFF]" />
                    <span className="text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Assessment Process */}
      <section className="border-y border-[#922BFF]/20 bg-[#F7F3FF] py-16 text-[#1A3B7A] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="mb-12">
            <SectionHeading
              eyebrow="Our Evaluation Process"
              title="From Learning to Performance"
              subtitle="A structured process that helps students demonstrate their learning and understand their musical development."
              tone="purple"
              align="center"
            />
          </RevealSection>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ASSESSMENT_STEPS.map((step, index) => {
              const Icon = step.icon;
              const isBlue = index % 2 === 0;

              return (
                <RevealSection
                  key={step.number}
                  delay={index * 0.06}
                  className={`rounded-3xl border bg-white p-7 transition-transform duration-300 hover:-translate-y-1 ${
                    isBlue ? "border-[#087BFF]/35" : "border-[#922BFF]/35"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-display text-3xl font-semibold ${
                        isBlue ? "text-[#087BFF]" : "text-[#922BFF]"
                      }`}
                    >
                      {step.number}
                    </span>

                    <Icon className="h-7 w-7 text-[#E000D8]" />
                  </div>

                  <h3
                    className={`font-display mt-6 text-xl font-semibold ${
                      isBlue ? "text-[#087BFF]" : "text-[#922BFF]"
                    }`}
                  >
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#1A3B7A]">
                    {step.description}
                  </p>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Evaluation Criteria */}
      <section className="bg-[#F4F6FF] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="mb-12">
            <SectionHeading
              eyebrow="What We Evaluate"
              title="Understanding Every Part of Your Performance"
              subtitle="Our teachers consider different aspects of musical development when reviewing student assessments."
              align="center"
            />
          </RevealSection>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {EVALUATION_AREAS.map((area, index) => (
              <RevealSection
                key={area.title}
                delay={index * 0.05}
                className={`rounded-2xl border bg-white p-6 ${
                  index % 2 === 0 ? "border-[#087BFF]/30" : "border-[#922BFF]/30"
                }`}
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#087BFF] via-[#922BFF] to-[#E000D8] text-white">
                  <CheckCircle2 className="h-5 w-5" />
                </div>

                <h3
                  className={`font-display text-xl font-semibold ${
                    index % 2 === 0 ? "text-[#087BFF]" : "text-[#922BFF]"
                  }`}
                >
                  {area.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#1A3B7A]">
                  {area.description}
                </p>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Exam Interface */}
      <section className="border-y border-[#922BFF]/20 bg-gradient-to-br from-[#EEF3FF] via-[#F6F0FF] to-[#FDF2FF] py-16 text-[#1A3B7A] sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <RevealSection className="space-y-5">
            <SectionHeading
              eyebrow="Digital Assessment Experience"
              title="Your Assessments, All in One Place"
              tone="purple"
            />

            <p className="text-sm leading-relaxed sm:text-base">
              ZUNOOO provides a dedicated examination interface where
              students can access their assigned assessments, submit
              recorded performances and review their evaluation results.
            </p>

            <div className="space-y-4 pt-3">
              {[
                {
                  icon: BookOpen,
                  title: "Assignment Instructions",
                  description:
                    "Access examination tasks and instructions provided by teachers.",
                },
                {
                  icon: FileVideo2,
                  title: "Video Submission",
                  description:
                    "Upload recorded musical performances for teacher evaluation.",
                },
                {
                  icon: Award,
                  title: "Results & Feedback",
                  description:
                    "View assessment marks and feedback after evaluation.",
                },
                {
                  icon: History,
                  title: "Assessment History",
                  description:
                    "Review previous submissions and assessment records.",
                },
              ].map((feature, i) => {
                const Icon = feature.icon;

                return (
                  <div key={feature.title} className="flex gap-4">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-white ${
                        i % 2 === 0
                          ? "border-[#087BFF]/40 text-[#087BFF]"
                          : "border-[#922BFF]/40 text-[#922BFF]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <div>
                      <h3 className="font-semibold text-[#087BFF]">
                        {feature.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#1A3B7A]">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </RevealSection>

          <RevealSection delay={0.15}>
            <div className="rounded-3xl border border-[#922BFF]/35 bg-white p-6 text-[#1A3B7A] shadow-[0_18px_42px_-18px_rgba(146,43,255,0.28)] sm:p-8">
              <div className="flex items-center justify-between border-b border-[#922BFF]/20 pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#E000D8]">
                    ZUNOOO
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-semibold text-[#087BFF]">
                    Exam Interface
                  </h3>
                </div>

                <div className="rounded-xl bg-gradient-to-br from-[#087BFF] to-[#922BFF] p-3 text-white">
                  <Music2 className="h-6 w-6" />
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-[#922BFF]/25 p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold uppercase tracking-wide text-[#922BFF]">
                    Practical Assessment
                  </span>
                  <span className="rounded-full bg-[#E000D8]/12 px-3 py-1 text-xs font-semibold text-[#E000D8]">
                    Example
                  </span>
                </div>

                <h4 className="font-display mt-4 text-xl font-semibold text-[#087BFF]">
                  Piano Performance
                </h4>

                <p className="mt-2 text-sm leading-relaxed text-[#1A3B7A]">
                  Complete the assigned musical exercise and submit
                  a video recording of your performance.
                </p>

                <div className="mt-5 space-y-3">
                  <div className="flex items-center gap-3 rounded-xl bg-[#F4F6FF] p-3">
                    <ClipboardList className="h-5 w-5 shrink-0 text-[#087BFF]" />
                    <span className="text-sm font-medium">
                      Read assignment instructions
                    </span>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl bg-[#F7F3FF] p-3">
                    <Video className="h-5 w-5 shrink-0 text-[#922BFF]" />
                    <span className="text-sm font-medium">
                      Record your performance
                    </span>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl bg-[#F4F6FF] p-3">
                    <TrendingUp className="h-5 w-5 shrink-0 text-[#E000D8]" />
                    <span className="text-sm font-medium">
                      Review your evaluation
                    </span>
                  </div>
                </div>

                <p className="mt-5 text-center text-xs text-[#922BFF]">
                  Illustrative interface preview
                </p>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Programs */}
      <section className="bg-[#F4F6FF] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <SectionHeading
              eyebrow="Across All Our Programs"
              title="Every Musician Has a Journey"
              subtitle="Our internal assessment approach supports students across all five ZUNOOO music programs."
              align="center"
            />
          </RevealSection>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {PROGRAMS.map((program, idx) => (
              <div
                key={program}
                className={`flex items-center gap-3 rounded-2xl border bg-white px-6 py-5 ${
                  idx % 2 === 0 ? "border-[#087BFF]/35" : "border-[#922BFF]/35"
                }`}
              >
                <Music2 className="h-5 w-5 text-[#E000D8]" />
                <span
                  className={`font-display text-lg font-semibold ${
                    idx % 2 === 0 ? "text-[#087BFF]" : "text-[#922BFF]"
                  }`}
                >
                  {program}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs & CTA */}
      <section className="border-t border-[#922BFF]/20 bg-[#F7F3FF] py-16 text-[#1A3B7A] sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="space-y-8">
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title="Understanding Our Assessment System"
              tone="purple"
              align="center"
            />

            <FAQAccordion items={EXAM_FAQS} tone="purple" />

            <div className="pt-8 text-center">
              <h2 className="font-display text-3xl font-semibold text-[#087BFF] sm:text-4xl">
                Ready to Begin Your Musical Journey?
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#1A3B7A]">
                Discover our music programs and experience a learning
                approach designed around your progress.
              </p>

              <div className="mt-7 flex flex-wrap justify-center gap-4">
                <Button
                  href="/free-demo"
                  variant="primary"
                  size="lg"
                  showArrow
                >
                  Book a Free Demo
                </Button>

                <Button
                  href="/programs"
                  variant="secondary"
                  size="lg"
                >
                  Explore Programs
                </Button>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
