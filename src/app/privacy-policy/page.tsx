
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | ZUNOOO Music Academy",
  description:
    "Learn how ZUNOOO Music Academy collects, uses, and protects information submitted through its website.",
};

const sections = [
  {
    title: "1. Information We Collect",
    content:
      "When you contact us or request a free demo class, we may collect your name, email address, phone number, country, age group, selected music program, learning level, preferred time, and any message you submit.",
  },
  {
    title: "2. How We Use Your Information",
    content:
      "We use the information you provide to respond to enquiries, coordinate free demo classes, communicate about music programs, and manage related requests. We do not create student accounts through these enquiry forms.",
  },
  {
    title: "3. How Your Information Is Stored",
    content:
      "Enquiry submissions are stored in a Neon PostgreSQL database. We also use email notifications to receive enquiry details and respond to requests. Access to this information should be limited to authorised personnel who need it to handle enquiries.",
  },
  {
    title: "4. Sharing of Information",
    content:
      "We do not sell your personal information. Information may be processed by service providers involved in operating our website, database, and email notifications, such as Neon and Gmail, for the purposes described in this policy.",
  },
  {
    title: "5. Data Retention",
    content:
      "We retain enquiry information only for as long as reasonably necessary to respond to requests, manage related communications, and meet applicable legal or operational requirements. You may contact us to request deletion of your information, subject to applicable legal obligations.",
  },
  {
    title: "6. Cookies and Analytics",
    content:
      "Our website may use essential technologies required for its operation. If analytics or marketing cookies are introduced, this policy will be updated to explain what information they collect and how visitors can manage their preferences.",
  },
  {
    title: "7. Data Security",
    content:
      "We take reasonable technical and organisational measures to protect submitted information. However, no method of internet transmission or electronic storage can be guaranteed to be completely secure.",
  },
  {
    title: "8. Children's Information",
    content:
      "Parents or legal guardians should provide or supervise enquiries submitted on behalf of children. We use information about a prospective student only for the purposes described in this policy.",
  },
  {
    title: "9. Your Privacy Requests",
    content:
      "You may contact ZUNOOO to request access to, correction of, or deletion of personal information you have submitted, subject to applicable law. Please use our Contact page to submit a privacy-related request.",
  },
  {
    title: "10. Changes to This Policy",
    content:
      "We may update this Privacy Policy when our website, services, or data practices change. Any revised version will be published on this page.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#F4F6FF] text-[#1A3B7A]">
      <section className="mx-auto max-w-4xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#E000D8]">
            ZUNOOO Music Academy
          </p>

          <h1 className="font-display text-4xl font-bold text-[#087BFF] sm:text-5xl">
            Privacy Policy
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#1A3B7A] sm:text-base">
            Your privacy matters to us. This policy explains how we collect,
            use, store, and protect information you submit through our website.
          </p>
        </div>

        <div className="space-y-9">
          {sections.map((section, idx) => (
            <section key={section.title}>
              <h2
                className={`mb-3 text-xl font-bold sm:text-2xl ${
                  idx % 2 === 0 ? "text-[#087BFF]" : "text-[#922BFF]"
                }`}
              >
                {section.title}
              </h2>
              <p className="text-sm leading-8 text-[#1A3B7A] sm:text-base">
                {section.content}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-14 rounded-2xl border border-[#922BFF]/35 bg-white p-6">
          <h2 className="mb-2 text-lg font-bold text-[#922BFF]">Contact Us</h2>
          <p className="text-sm leading-7 text-[#1A3B7A]">
            For privacy-related questions or requests, please contact us
            through our website.
          </p>
          <a
            href="/contact"
            className="mt-4 inline-flex font-semibold text-[#087BFF] underline underline-offset-4 transition-colors hover:text-[#E000D8]"
          >
            Visit Contact Page
          </a>
        </div>
      </section>
    </main>
  );
}
