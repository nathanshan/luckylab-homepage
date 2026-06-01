import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PageShell } from "@/app/components/page-shell";
import { SectionReveal } from "@/app/components/section-reveal";
import { site } from "@/app/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Lucky AI Lab INC.",
  alternates: {
    canonical: "/privacy",
  },
};

const sections = [
  {
    title: "Introduction",
    body: [
      "This Privacy Policy describes how Lucky AI Lab INC handles information collected through our website, communications, and products or services where this policy is referenced.",
      "At this stage, our public website is designed to share company information and provide contact, support, and privacy request channels. If future products or services collect additional categories of information, this policy will be updated to reflect those practices before or when those products are made available.",
    ],
  },
  {
    title: "Information We Collect",
    body: [
      "Website usage information: when you visit our website, we may receive basic technical information such as pages viewed, browser type, device type, approximate location derived from IP address, referral source, and interaction events such as email link clicks or page visits.",
      "Communications information: if you contact us by email, we receive your email address, the content of your message, and any information you choose to include.",
      "Future product information: if a Lucky AI Lab product or service references this policy, the product may collect information needed to provide that service. The relevant product experience or policy update will describe the applicable data categories.",
    ],
  },
  {
    title: "How We Use Information",
    body: [
      "We use information to operate and maintain our website, respond to support and company inquiries, communicate with users, partners, investors, candidates, and other stakeholders, understand basic website usage, improve our services, protect against misuse, and comply with legal obligations.",
      "We do not sell personal information.",
    ],
  },
  {
    title: "How We Share Information",
    body: [
      "We may share information with service providers that help us operate our website, host our services, analyze website usage, or manage communications. These providers are expected to use information only as needed to provide services to us.",
      "We may also disclose information if required by law, legal process, security needs, fraud prevention, or to protect the rights, property, or safety of Lucky AI Lab, our users, or others.",
    ],
  },
  {
    title: "Data Retention",
    body: [
      "We retain personal information only for as long as reasonably necessary for the purposes described in this policy, including responding to inquiries, maintaining business records, improving services, resolving disputes, and complying with legal obligations.",
      "Email communications may be retained as part of ordinary business records unless deletion is requested and retention is not required for legal or legitimate business reasons.",
    ],
  },
  {
    title: "Data Access and Deletion Requests",
    body: [
      `You may request access to, correction of, or deletion of personal information by contacting us at ${site.email}. We may need to verify your request before responding.`,
      "If we cannot fulfill a request because of legal, security, or operational reasons, we will explain the reason where appropriate.",
    ],
  },
  {
    title: "Children's Privacy",
    body: [
      "Our website is not directed to children under 13, and we do not knowingly collect personal information from children under 13 through this website.",
      "If you believe a child has provided personal information to us, please contact us so we can take appropriate steps.",
    ],
  },
  {
    title: "International Users",
    body: [
      "Lucky AI Lab may process information in the United States or other jurisdictions where our service providers operate. Data protection laws may differ from those in your country or region.",
      "By contacting us or using our website, you understand that information may be processed in these jurisdictions as described in this policy.",
    ],
  },
  {
    title: "Changes to This Policy",
    body: [
      "We may update this Privacy Policy from time to time to reflect changes in our website, communications, products, services, legal requirements, or business practices.",
      "When we update this policy, we will revise the last updated date on this page.",
    ],
  },
  {
    title: "Contact Us",
    body: [
      `For privacy-related questions or requests, contact Lucky AI Lab INC at ${site.email}.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <PageShell>
      <main className="pt-16">
        <section className="relative overflow-hidden py-24 sm:py-32">
          <div className="site-grid absolute inset-0 opacity-35" aria-hidden />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_74%_12%,rgba(190,205,255,0.13),transparent_28rem)]" />
          <div className="section-shell relative">
            <SectionReveal className="max-w-4xl">
              <Link
                href="/"
                className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5D36B]"
              >
                <ArrowLeft size={16} aria-hidden />
                Back to homepage
              </Link>
              <h1 className="text-5xl font-semibold leading-tight text-white sm:text-7xl">
                Privacy Policy
              </h1>
              <div className="mt-7 grid gap-3 text-base leading-7 text-slate-300 sm:grid-cols-3">
                <p>
                  <span className="block text-sm text-slate-500">Company</span>
                  {site.legalName}
                </p>
                <p>
                  <span className="block text-sm text-slate-500">
                    Last updated
                  </span>
                  June 1, 2026
                </p>
                <p>
                  <span className="block text-sm text-slate-500">Contact</span>
                  <a className="break-all text-[#F5D36B] hover:text-white" href={site.mailto}>
                    {site.email}
                  </a>
                </p>
              </div>
            </SectionReveal>
          </div>
        </section>

        <section className="pb-24 sm:pb-32">
          <div className="section-shell">
            <SectionReveal className="glass-panel rounded-[2rem] p-6 sm:p-9 lg:p-12">
              <div className="mx-auto max-w-4xl">
                {sections.map((section, index) => (
                  <section
                    key={section.title}
                    className="border-b border-white/10 py-8 first:pt-0 last:border-b-0 last:pb-0"
                  >
                    <h2 className="text-2xl font-semibold text-white">
                      {index + 1}. {section.title}
                    </h2>
                    <div className="mt-5 space-y-4 text-base leading-8 text-slate-300">
                      {section.body.map((paragraph) => (
                        <p key={paragraph}>
                          {paragraph.includes(site.email) ? (
                            <>
                              {paragraph.split(site.email)[0]}
                              <a
                                href={site.mailto}
                                className="break-all text-[#F5D36B] transition hover:text-white"
                              >
                                {site.email}
                              </a>
                              {paragraph.split(site.email).slice(1).join(site.email)}
                            </>
                          ) : (
                            paragraph
                          )}
                        </p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </SectionReveal>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
