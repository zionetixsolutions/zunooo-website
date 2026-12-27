import type { Metadata } from "next";
import { CheckCircle2, Compass, Layers, Music2, Sparkles } from "lucide-react";
import { PROGRAMS } from "@/data/programs";
import {
  ASSESSMENT_HIGHLIGHTS,
  ASSESSMENT_PROGRAMS,
  GALLERY_ITEMS,
  METHODOLOGY_STEPS,
  TESTIMONIALS_PLACEHOLDER,
} from "@/data/siteContent";
import { HomeHero } from "@/components/home/HomeHero";
import { ProgramCard } from "@/components/programs/ProgramCard";
import { SectionHeading } from "@/components/common/SectionHeading";
import { RevealSection } from "@/components/common/RevealSection";
import { AnimatedImage } from "@/components/common/AnimatedImage";
import { Button } from "@/components/common/Button";
import { WhyChooseCarousel } from "@/components/home/WhyChooseCarousel";


export const metadata: Metadata = {
  title: "Home",
  description:
    "Discover ZUNOOO Music Education — structured Piano, Guitar, Drums, Keyboard and Carnatic Vocal programs with practical assignments, video-based assessments and personalized teacher feedback.",
};

export default function HomePage() {
  const showcasePreview = GALLERY_ITEMS.slice(0, 3);
  return (
    <div>
      {/* 1. Hero */}
      <HomeHero />

      {/* 2. About Preview */}
      <section className="border-b border-[#922BFF]/20 bg-gradient-to-br from-[#F4F6FF] via-[#F7F3FF] to-[#FDF2FF] py-16 text-[#1A3B7A] sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <RevealSection className="space-y-5 lg:col-span-7">
            <SectionHeading
              eyebrow="About ZUNOOO"
              title="Dedicated to Thoughtful, Enduring Music Education"
              tone="purple"
            />
            <p className="text-base leading-relaxed text-[#1A3B7A] sm:text-lg">
              ZUNOOO brings clarity, structured curriculum design, and attentive
              mentorship to learners of every age. Rather than rushed songs or
              unstructured sessions, students progress through well-defined modules
              balancing ear training, notation, technical fluency, and confident
              performance.
            </p>
            <div className="pt-2">
              <Button href="/about" variant="secondary" size="md" showArrow>
                Read Our Story &amp; Vision
              </Button>
            </div>
          </RevealSection>

          <RevealSection delay={0.1} className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            {[
              {
                label: "Children & Teens",
                detail: "Age-adapted pacing, focus, and milestone celebrations.",
                accent: "blue",
              },
              {
                label: "Adult Learners",
                detail: "Respectful, goal-oriented pathways for beginners or returners.",
                accent: "purple",
              },
              {
                label: "Western & Carnatic",
                detail: "Four instrumental tracks plus dedicated Carnatic Vocal.",
                accent: "purple",
              },
              {
                label: "No Account Needed",
                detail: "Explore programs freely and enquire directly for a free demo.",
                accent: "blue",
              },
            ].map((item) => (
              <div
                key={item.label}
                className={`rounded-2xl border bg-white p-5 shadow-sm transition-colors ${
                  item.accent === "blue"
                    ? "border-[#087BFF]/35 hover:border-[#087BFF]"
                    : "border-[#922BFF]/35 hover:border-[#E000D8]"
                }`}
              >
                <h3
                  className={`font-display text-lg font-semibold ${
                    item.accent === "blue" ? "text-[#087BFF]" : "text-[#922BFF]"
                  }`}
                >
                  {item.label}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#1A3B7A]">
                  {item.detail}
                </p>
              </div>
            ))}
          </RevealSection>
        </div>
      </section>

      {/* 3. Programs Preview (All 5 Programs) */}
      <section className="bg-[#F4F6FF] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Our Five Programs"
              title="Programs Crafted for Every Musical Voice"
              subtitle="Explore our five structured curricula. Select any program to inspect its complete module-by-module syllabus."
            />
            <div className="shrink-0">
              <Button href="/programs" variant="secondary" size="md" showArrow>
                View All Programs
              </Button>
            </div>
          </RevealSection>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROGRAMS.map((program, idx) => (
              <ProgramCard key={program.slug} program={program} index={idx} />
            ))}
          </div>
        </div>
      </section>

      
{/* 4. Why Choose ZUNOOO */}
<section className="overflow-hidden border-y border-[#922BFF]/20 bg-[#F7F3FF] py-12 sm:py-14">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

    <RevealSection className="mb-8">
      <SectionHeading
        eyebrow="The ZUNOOO Difference"
        title="Why Students & Parents Choose ZUNOOO"
        tone="purple"
        align="center"
      />
    </RevealSection>

    <WhyChooseCarousel />

  </div>
</section>


{/* 5. Student Assessment & Evaluation */}
<section className="border-b border-[#087BFF]/20 bg-gradient-to-br from-[#F4F6FF] via-[#F7F3FF] to-[#FDF2FF] py-16 text-[#1A3B7A] sm:py-20">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <RevealSection className="grid items-center gap-12 lg:grid-cols-12">

      {/* Left Content */}
      <div className="space-y-5 lg:col-span-5">
        <SectionHeading
          eyebrow="Learn. Perform. Improve."
          title="Your Musical Progress, Our Priority."
          tone="blue"
          subtitle="At ZUNOOO, students demonstrate their musical understanding through practical assignments, video-based examinations and continuous teacher evaluation."
        />

        <p className="text-sm leading-relaxed text-[#1A3B7A]">
          Our dedicated examination interface allows students to access
          assignments, submit recorded performances, receive marks and
          feedback, and review their previous assessment records.
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          {ASSESSMENT_PROGRAMS.map((program, i) => (
            <span
              key={program}
              className={`rounded-full border bg-white px-3 py-2 text-xs font-semibold ${
                i % 2 === 0
                  ? "border-[#087BFF]/45 text-[#087BFF]"
                  : "border-[#922BFF]/45 text-[#922BFF]"
              }`}
            >
              {program}
            </span>
          ))}
        </div>

        <div className="pt-3">
          <Button
            href="/international-exams"
            variant="primary"
            size="md"
            showArrow
          >
            Explore Our Assessment System
          </Button>
        </div>
      </div>

      {/* Right Content */}
<div className="relative flex items-center justify-center lg:col-span-7">

  <style>
    {`
      @keyframes assessmentFade {
        0% {
          opacity: 0;
          transform: translateY(20px) scale(0.96);
        }
        4% {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
        16% {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
        20% {
          opacity: 0;
          transform: translateY(-20px) scale(0.96);
        }
        100% {
          opacity: 0;
          transform: translateY(-20px) scale(0.96);
        }
      }

      .assessment-slide {
        position: absolute;
        width: 100%;
        animation: assessmentFade 20s ease-in-out infinite;
        opacity: 0;
      }

      @media (prefers-reduced-motion: reduce) {
        .assessment-slide {
          animation: none;
          display: none;
        }

        .assessment-slide:first-child {
          display: flex;
          opacity: 1;
        }
      }
    `}
  </style>

  {ASSESSMENT_HIGHLIGHTS.map((item, idx) => {
    const icons = [
      Music2,
      Layers,
      CheckCircle2,
      Sparkles,
      Compass,
    ];

    const Icon = icons[idx % icons.length];

    return (
      <div
        key={item.title}
        className="assessment-slide mx-auto flex aspect-square w-full max-w-[520px] flex-col items-center justify-center rounded-3xl border border-[#922BFF]/35 bg-white p-8 text-center text-[#1A3B7A] shadow-[0_18px_45px_-16px_rgba(146,43,255,0.28)] sm:p-10"
        style={{
          animationDelay: `${idx * 4}s`,
        }}
      >
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#087BFF] via-[#922BFF] to-[#E000D8] text-white">
          <Icon className="h-8 w-8" aria-hidden="true" />
        </div>

        <h3 className="font-display text-2xl font-semibold text-[#922BFF]">
          {item.title}
        </h3>

        <p className="mt-4 max-w-md text-sm leading-relaxed text-[#1A3B7A]">
          {item.description}
        </p>
      </div>
    );
  })}

</div>
    </RevealSection>
  </div>
</section>


      {/* 6. Teaching Methodology Overview */}
      <section className="bg-[#F4F6FF] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <AnimatedImage
                src="/images/methodology-lesson.svg"
                alt="Teaching methodology illustration depicting score study, metronome precision, and progressive mastery"
                aspectClass="aspect-[3/2]"
                frameVariant="purple"
                badge="8-Step Learning Journey"
              />
            </div>

            <RevealSection className="space-y-6 lg:col-span-7">
              <SectionHeading
                eyebrow="How You Learn"
                title="A Guided Learning Journey from First Assessment to Mastery"
                subtitle="Every learner follows a transparent, encouraging progression built around live lessons, practical habits, and periodic feedback."
              />

              <div className="grid gap-3 sm:grid-cols-2">
                {METHODOLOGY_STEPS.slice(0, 6).map((item, i) => (
                  <div
                    key={item.step}
                    className={`flex items-start gap-3 rounded-2xl border bg-white p-4 ${
                      i % 2 === 0 ? "border-[#087BFF]/30" : "border-[#922BFF]/30"
                    }`}
                  >
                    <span
                      className={`font-display text-lg font-bold ${
                        i % 2 === 0 ? "text-[#087BFF]" : "text-[#922BFF]"
                      }`}
                    >
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-[#1A3B7A]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#922BFF]">
                        {item.focus}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Button
                  href="/teaching-methodology"
                  variant="primary"
                  size="md"
                  showArrow
                >
                  View Complete Methodology
                </Button>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* 7. Student Showcase Preview */}
      <section className="border-y border-[#922BFF]/20 bg-[#F7F3FF] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Student Showcase"
              title="Performances, Studio Moments & Recitals"
              tone="purple"
              subtitle="Explore highlights across our instruments and watch this space as verified student performances are published."
            />
            <Button href="/gallery" variant="secondary" size="md" showArrow>
              Open Full Gallery
            </Button>
          </RevealSection>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {showcasePreview.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-3xl border border-[#922BFF]/30 bg-white p-4"
              >
                <AnimatedImage
                  src={item.src}
                  alt={item.alt}
                  aspectClass="aspect-[4/3]"
                  frameVariant={idx % 2 === 0 ? "blue" : "purple"}
                  badge={item.category}
                />
                <h3 className="font-display mt-4 text-xl font-semibold text-[#087BFF]">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-[#1A3B7A]">{item.caption}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Testimonials (Approved / Transparent Placeholder Notice) */}
      <section className="bg-[#F4F6FF] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <SectionHeading
              eyebrow="Parent & Student Voices"
              title="Authentic Feedback & Academic Standards"
              subtitle="ZUNOOO publishes only client-approved, genuine parent and student testimonials."
              align="center"
            />
          </RevealSection>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS_PLACEHOLDER.map((item, idx) => (
              <RevealSection
                key={item.author}
                className={`flex flex-col justify-between rounded-3xl border bg-white p-6 ${
                  idx === 1 ? "border-[#922BFF]/40" : "border-[#087BFF]/35"
                }`}
              >
                <div>
                  <CheckCircle2
                    className="h-6 w-6 text-[#E000D8]"
                    aria-hidden="true"
                  />
                  <p className="font-display mt-4 text-lg leading-relaxed italic text-[#1A3B7A]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 border-t border-[#922BFF]/15 pt-4">
                  <p className="text-sm font-semibold text-[#087BFF]">
                    {item.author}
                  </p>
                  <p className="text-xs text-[#922BFF]">{item.role}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Final Demo CTA */}
      <section className="border-t border-[#922BFF]/25 bg-gradient-to-r from-[#EEF3FF] via-[#F5EFFF] to-[#FCEEFF] py-16 text-[#1A3B7A] sm:py-22">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <RevealSection className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E000D8]/40 bg-white px-4 py-1 text-xs font-semibold tracking-[0.18em] text-[#E000D8] uppercase">
              Begin Your Musical Journey
            </span>
            <h2 className="font-display text-3xl font-semibold text-[#087BFF] sm:text-5xl">
              Ready to Hit Your First Note? <br/>Let’s Talk.
            </h2>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#1A3B7A] sm:text-lg">
              Request a free demo class for Piano, Guitar, Drums, Keyboard, or
              Carnatic Vocal. Our team will confirm a convenient time and assess
              your ideal starting module.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Button href="/free-demo" variant="primary" size="lg" showArrow>
                Book a Free Demo Class
              </Button>
              <Button href="/contact" variant="secondary" size="lg">
                Contact Admissions
              </Button>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
