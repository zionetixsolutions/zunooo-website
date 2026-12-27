import type { Metadata } from "next";
import { Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { SectionHeading } from "@/components/common/SectionHeading";
import { RevealSection } from "@/components/common/RevealSection";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact ZUNOOO Music Education for general enquiries, course fee details, international student guidance, and admissions support.",
};

export default function ContactPage() {
  return (
    <section className="bg-[#F4F6FF] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Contact Channels */}
          <RevealSection className="space-y-6 lg:col-span-5">
            <SectionHeading
              as="h1"
              eyebrow="Get in Touch"
              title="Contact ZUNOOO"
              subtitle="Reach out with questions about our five programs, international exam preparation, fees, or scheduling."
            />

            
<div className="grid grid-cols-2 auto-rows-fr gap-4">
  {[
    {
      icon: Phone,
      title: "Phone & WhatsApp",
      detail:
        "Official phone and WhatsApp numbers will be published here once confirmed by ZUNOOO.",
    },
    {
      icon: Mail,
      title: "Official Email",
      detail:
        "Official admissions email channel is awaiting client confirmation; enquiries sent via this form are routed directly.",
    },
    {
      icon: MapPin,
      title: "Location & Delivery Format",
      detail:
        "Physical campus address and map embed will appear here only if a verified location is provided by ZUNOOO.",
    },
    {
      icon: MessageSquare,
      title: "Social Channels",
      detail:
        "Official YouTube, Instagram, and Facebook URLs will be linked once confirmed by the client.",
    },
  ].map((channel, idx) => {
    const Icon = channel.icon;
    const isBlue = idx % 2 === 0;
    return (
      <div
        key={channel.title}
        className={`flex aspect-square min-h-0 w-full flex-col items-start justify-center gap-3 overflow-hidden rounded-2xl border bg-white p-4 sm:p-5 ${
          isBlue ? "border-[#087BFF]/35" : "border-[#922BFF]/35"
        }`}
      >
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white ${
            isBlue
              ? "bg-gradient-to-br from-[#087BFF] to-[#922BFF]"
              : "bg-gradient-to-br from-[#922BFF] to-[#E000D8]"
          }`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>

        <div>
          <h2
            className={`font-display text-sm font-semibold sm:text-base ${
              isBlue ? "text-[#087BFF]" : "text-[#922BFF]"
            }`}
          >
            {channel.title}
          </h2>

          <p className="mt-2 text-xs leading-relaxed text-[#1A3B7A] sm:text-sm">
               {channel.detail}
          </p>
        </div>
      </div>
    );
  })}
</div>
          </RevealSection>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
