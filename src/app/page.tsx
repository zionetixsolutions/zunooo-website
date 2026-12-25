import type { Metadata } from "next";
import { Award, CheckCircle2, Compass, Layers, Music2, Sparkles } from "lucide-react";
import { PROGRAMS } from "@/data/programs";
import {
  ASSESSMENT_HIGHLIGHTS,
  ASSESSMENT_PROGRAMS,
  GALLERY_ITEMS,
  METHODOLOGY_STEPS,
  TESTIMONIALS_PLACEHOLDER,
  WHY_CHOOSE_ITEMS,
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
      <section className="border-b border-[#C6A66B]/25 bg-[#C6A66B] py-16 text-[#F5F1E8] sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <RevealSection className="space-y-5 lg:col-span-7">
            <SectionHeading
              eyebrow="About ZUNOOO"
              title="Dedicated to Thoughtful, Enduring Music Education"
              tone="ivory-on-gold"
            />
            <p className="text-base leading-relaxed text-[#F5F1E8] sm:text-lg">
              ZUNOOO brings clarity, structured curriculum design, and attentive
              mentorship to learners of every age. Rather than rushed songs or
              unstructured sessions, students progress through well-defined modules
              balancing ear training, notation, technical fluency, and confident
              performance.
            </p>
            <div className="pt-2">
              <Button href="/about" variant="inverse" size="md" showArrow>
                Read Our Story &amp; Vision
              </Button>
            </div>
          </RevealSection>

          <RevealSection delay={0.1} className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            {[
              {
                label: "Children & Teens",
                detail: "Age-adapted pacing, focus, and milestone celebrations.",
              },
              {
                label: "Adult Learners",
                detail: "Respectful, goal-oriented pathways for beginners or returners.",
              },
              {
                label: "Western & Carnatic",
                detail: "Four instrumental master tracks plus dedicated Carnatic Vocal.",
              },
              {
                label: "No Account Needed",
                detail: "Explore programs freely and enquire directly for a free demo.",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-[#F5F1E8]/40 bg-[#F5F1E8]/10 p-5"
              >
                <h3 className="font-display text-lg font-semibold text-[#F5F1E8]">
                  {item.label}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#F5F1E8]">
                  {item.detail}
                </p>
              </div>
            ))}
          </RevealSection>
        </div>
      </section>

      {/* 3. Programs Preview (All 5 Programs) */}
      <section className="bg-[#F5F1E8] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Our Five Programs"
              title="Master Programs Crafted for Every Musical Voice"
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
<section className="overflow-hidden border-y border-[#C6A66B]/30 bg-[#C6A66B]/10 py-12 sm:py-14">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

    <RevealSection className="mb-8">
      <SectionHeading
        eyebrow="The ZUNOOO Difference"
        title="Why Students & Parents Choose ZUNOOO"
        align="center"
      />
    </RevealSection>

    <WhyChooseCarousel />

  </div>
</section>


{/* 5. Student Assessment & Evaluation */}
<section className="bg-[#C6A66B] py-16 text-[#F5F1E8] sm:py-20">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <RevealSection className="grid items-center gap-12 lg:grid-cols-12">

      {/* Left Content */}
      <div className="space-y-5 lg:col-span-5">
        <SectionHeading
          eyebrow="Learn. Perform. Improve."
          title="Your Musical Progress, Our Priority."
          tone="ivory-on-gold"
          subtitle="At ZUNOOO, students demonstrate their musical understanding through practical assignments, video-based examinations and continuous teacher evaluation."
        />

        <p className="text-sm leading-relaxed text-[#F5F1E8]/90">
          Our dedicated examination interface allows students to access
          assignments, submit recorded performances, receive marks and
          feedback, and review their previous assessment records.
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          {ASSESSMENT_PROGRAMS.map((program) => (
            <span
              key={program}
              className="rounded-full border border-[#F5F1E8]/50 bg-[#F5F1E8]/10 px-3 py-2 text-xs font-semibold text-[#F5F1E8]"
            >
              {program}
            </span>
          ))}
        </div>

        <div className="pt-3">
          <Button
            href="/international-exams"
            variant="inverse"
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
        className="assessment-slide mx-auto flex aspect-square w-full max-w-[520px] flex-col items-center justify-center rounded-3xl border border-[#F5F1E8]/45 bg-[#F5F1E8] p-8 text-center text-[#C6A66B] shadow-xl sm:p-10"
        style={{
          animationDelay: `${idx * 4}s`,
        }}
      >
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#C6A66B] text-[#F5F1E8]">
          <Icon className="h-8 w-8" aria-hidden="true" />
        </div>

        <h3 className="font-display text-2xl font-semibold">
          {item.title}
        </h3>

        <p className="mt-4 max-w-md text-sm leading-relaxed">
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
      <section className="bg-[#F5F1E8] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <AnimatedImage
                src="/images/methodology-lesson.svg"
                alt="Teaching methodology illustration depicting score study, metronome precision, and progressive mastery"
                aspectClass="aspect-[3/2]"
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
                {METHODOLOGY_STEPS.slice(0, 6).map((item) => (
                  <div
                    key={item.step}
                    className="flex items-start gap-3 rounded-2xl border border-[#C6A66B]/35 bg-[#C6A66B]/6 p-4"
                  >
                    <span className="font-display text-lg font-bold text-[#C6A66B]">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-[#C6A66B]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#C6A66B]">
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
      <section className="border-y border-[#C6A66B]/30 bg-[#C6A66B]/8 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Student Showcase"
              title="Performances, Studio Moments & Recitals"
              subtitle="Explore highlights across our instruments and watch this space as verified student performances are published."
            />
            <Button href="/gallery" variant="secondary" size="md" showArrow>
              Open Full Gallery
            </Button>
          </RevealSection>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {showcasePreview.map((item) => (
              <div
                key={item.id}
                className="rounded-3xl border border-[#C6A66B]/45 bg-[#F5F1E8] p-4"
              >
                <AnimatedImage
                  src={item.src}
                  alt={item.alt}
                  aspectClass="aspect-[4/3]"
                  badge={item.category}
                />
                <h3 className="font-display mt-4 text-xl font-semibold text-[#C6A66B]">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-[#C6A66B]">{item.caption}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Testimonials (Approved / Transparent Placeholder Notice) */}
      <section className="bg-[#F5F1E8] py-16 sm:py-20">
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
            {TESTIMONIALS_PLACEHOLDER.map((item) => (
              <RevealSection
                key={item.author}
                className="flex flex-col justify-between rounded-3xl border border-[#C6A66B]/45 bg-[#F5F1E8] p-6"
              >
                <div>
                  <CheckCircle2
                    className="h-6 w-6 text-[#C6A66B]"
                    aria-hidden="true"
                  />
                  <p className="font-display mt-4 text-lg leading-relaxed italic text-[#C6A66B]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 border-t border-[#C6A66B]/25 pt-4">
                  <p className="text-sm font-semibold text-[#C6A66B]">
                    {item.author}
                  </p>
                  <p className="text-xs text-[#C6A66B]">{item.role}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Final Demo CTA */}
      <section className="border-t border-[#C6A66B]/30 bg-[#C6A66B] py-16 text-[#F5F1E8] sm:py-22">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <RevealSection className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F5F1E8]/50 bg-[#F5F1E8]/15 px-4 py-1 text-xs font-semibold tracking-[0.18em] uppercase">
              Begin Your Musical Journey
            </span>
            <h2 className="font-display text-3xl font-semibold text-[#F5F1E8] sm:text-5xl">
              Ready to Hit Your First Note? <br/>Let’s Talk.
            </h2>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#F5F1E8] sm:text-lg">
              Request a free demo class for Piano, Guitar, Drums, Keyboard, or
              Carnatic Vocal. Our team will confirm a convenient time and assess
              your ideal starting module.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Button href="/free-demo" variant="inverse" size="lg" showArrow>
                Book a Free Demo Class
              </Button>
              <Button href="/contact" variant="inverse-outline" size="lg">
                Contact Admissions
              </Button>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
