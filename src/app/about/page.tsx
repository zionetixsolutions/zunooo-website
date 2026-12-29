import type { Metadata } from "next";
import { Compass, Eye, HeartHandshake, Music, Target, Users } from "lucide-react";
import { WHY_CHOOSE_ITEMS } from "@/data/siteContent";
import { SectionHeading } from "@/components/common/SectionHeading";
import { RevealSection } from "@/components/common/RevealSection";
import { AnimatedImage } from "@/components/common/AnimatedImage";
import { Button } from "@/components/common/Button";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about ZUNOOO Music Education — our story, vision, mission, teaching philosophy, and who can learn across children, teenagers, and adults.",
};

export default function AboutPage() {
  return (
    <div>
      {/* Hero Intro */}
      <section className="border-b border-[#922BFF]/20 bg-[#F4F6FF] py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <RevealSection className="space-y-6 lg:col-span-6">
            <SectionHeading
              as="h1"
              eyebrow="About ZUNOOO"
              title="Structured Music Education Built on Patience, Rigour & Joy"
              subtitle="ZUNOOO exists to make conservatory-grade musical foundations approachable and motivating for learners at every stage of life."
            />
            <p className="text-base leading-relaxed text-[#1A3B7A]">
              Whether a child is touching piano keys for the very first time, a
              teenager is preparing for international grade examinations, or an adult
              is fulfilling a long-held ambition in Guitar, Drums, Keyboard, or
              Carnatic Vocal, ZUNOOO provides clear direction every step of the way.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Button href="/programs" variant="primary" size="md" showArrow>
                Explore Programs
              </Button>
              <Button href="/free-demo" variant="secondary" size="md" showArrow>
                Book a Free Demo
              </Button>
            </div>
          </RevealSection>

          <div className="lg:col-span-6">
            <AnimatedImage
              src="/images/hero-conservatory.webp"
              alt="ZUNOOO sunlit conservatory music space with piano and acoustic guitar"
              aspectClass="aspect-[4/3]"
              ambient
              frameVariant="purple"
              badge="About ZUNOOO"
            />
          </div>
        </div>
      </section>

      {/* Our Story, Vision & Mission */}
      <section className="border-b border-[#922BFF]/20 bg-gradient-to-br from-[#F4F6FF] via-[#F7F3FF] to-[#FDF2FF] py-16 text-[#1A3B7A] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <RevealSection className="rounded-3xl border border-[#087BFF]/35 bg-white p-7 text-[#1A3B7A]">
              <Compass className="h-7 w-7 text-[#087BFF]" aria-hidden="true" />
              <h2 className="font-display mt-4 text-2xl font-semibold text-[#087BFF]">
                Our Story &amp; Background
              </h2>
              <p className="mt-3 text-sm leading-relaxed">
                ZUNOOO was founded to replace fragmented, song-only music lessons with
                transparent, module-driven instruction that respects both artistic
                expression and musical literacy. Client-specific institutional
                milestones and faculty profiles will be added upon client approval.
              </p>
            </RevealSection>

            <RevealSection
              delay={0.08}
              className="rounded-3xl border border-[#922BFF]/35 bg-white p-7 text-[#1A3B7A]"
            >
              <Eye className="h-7 w-7 text-[#922BFF]" aria-hidden="true" />
              <h2 className="font-display mt-4 text-2xl font-semibold text-[#922BFF]">
                Our Vision
              </h2>
              <p className="mt-3 text-sm leading-relaxed">
                To nurture confident, independent musicians who understand the craft
                behind the music they perform — whether playing for personal
                fulfilment, stage recitals, or international certifications.
              </p>
            </RevealSection>

            <RevealSection
              delay={0.16}
              className="rounded-3xl border border-[#E000D8]/35 bg-white p-7 text-[#1A3B7A]"
            >
              <Target className="h-7 w-7 text-[#E000D8]" aria-hidden="true" />
              <h2 className="font-display mt-4 text-2xl font-semibold text-[#922BFF]">
                Our Mission
              </h2>
              <p className="mt-3 text-sm leading-relaxed">
                To deliver clear curricula across Piano, Guitar, Drums, Keyboard, and
                Carnatic Vocal supported by diagnostic placement, attentive live
                mentorship, periodic evaluations, and constructive progress feedback.
              </p>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Teaching Philosophy & Educational Values */}
      <section className="bg-[#F4F6FF] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <SectionHeading
              eyebrow="Philosophy & Values"
              title="How We Think About Musical Growth"
              tone="purple"
              align="center"
            />
          </RevealSection>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Music,
                title: "Technique Serves Expression",
                text: "Posture, finger control, rhythm, and Shruti precision are taught calmly so students gain the freedom to express music naturally.",
                color: "blue",
              },
              {
                icon: HeartHandshake,
                title: "Personal Pace & Encouragement",
                text: "Every learner absorbs music differently. Individual learning plans adapt to age, attention span, and personal goals without rushing.",
                color: "purple",
              },
              {
                icon: Users,
                title: "Who Can Learn at ZUNOOO",
                text: "Our programs welcome Children, Teenagers, and Adults — from complete beginners taking their first lesson to advancing exam candidates.",
                color: "magenta",
              },
            ].map((val, idx) => {
              const Icon = val.icon;
              return (
                <RevealSection
                  key={val.title}
                  delay={idx * 0.08}
                  className="rounded-3xl border border-[#922BFF]/30 bg-white p-7"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#922BFF]/35 bg-[#F7F3FF] text-[#922BFF]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3
                    className={`font-display mt-5 text-2xl font-semibold ${
                      val.color === "blue" ? "text-[#087BFF]" : "text-[#922BFF]"
                    }`}
                  >
                    {val.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#1A3B7A]">
                    {val.text}
                  </p>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose ZUNOOO + CTA */}
      <section className="border-t border-[#922BFF]/20 bg-[#F7F3FF] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <SectionHeading
              eyebrow="Key Pillars"
              title="Why Choose ZUNOOO"
              align="center"
            />
          </RevealSection>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item, i) => (
              <div
                key={item.title}
                className={`rounded-2xl border bg-white p-6 ${
                  i % 2 === 0 ? "border-[#087BFF]/35" : "border-[#922BFF]/35"
                }`}
              >
                <h3
                  className={`font-display text-xl font-semibold ${
                    i % 2 === 0 ? "text-[#087BFF]" : "text-[#922BFF]"
                  }`}
                >
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#1A3B7A]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Button href="/programs" variant="primary" size="lg" showArrow>
              Explore Our 5 Programs
            </Button>
            <Button href="/free-demo" variant="secondary" size="lg" showArrow>
              Book a Free Demo Class
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
