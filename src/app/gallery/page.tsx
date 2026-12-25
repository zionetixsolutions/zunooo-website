import type { Metadata } from "next";
import { GALLERY_ITEMS } from "@/data/siteContent";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { SectionHeading } from "@/components/common/SectionHeading";
import { RevealSection } from "@/components/common/RevealSection";
import { Button } from "@/components/common/Button";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore ZUNOOO's music gallery across Piano, Guitar, Drums, Keyboard, and Carnatic Vocal with interactive category filters and lightbox view.",
};

export default function GalleryPage() {
  return (
    <div>
      <section className="border-b border-[#C6A66B]/30 bg-[#F5F1E8] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="mx-auto max-w-3xl text-center">
            <SectionHeading
              as="h1"
              eyebrow="Student Showcase & Studios"
              title="ZUNOOO Musical Gallery"
              subtitle="Filter by program to explore instruments, studio environments, and showcase highlights. Select any card to inspect it in full lightbox view."
              align="center"
            />
          </RevealSection>

          <div className="mt-12">
            <GalleryGrid items={GALLERY_ITEMS} />
          </div>

          <p className="mt-10 text-center text-xs text-[#C6A66B]">
            Note: Genuine student performance photography and videos will replace
            representative studio showcase media only with signed student/guardian
            permission.
          </p>
        </div>
      </section>

      <section className="bg-[#C6A66B] py-14 text-[#F5F1E8] sm:py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold">
            Ready to Perform on Your Own Musical Journey?
          </h2>
          <p className="mt-3 text-base">
            Book a free demo class to experience ZUNOOO&apos;s structured coaching
            firsthand.
          </p>
          <div className="mt-6">
            <Button href="/free-demo" variant="inverse" size="lg" showArrow>
              Book a Free Demo Class
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
