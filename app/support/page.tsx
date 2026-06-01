import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail, MessageSquareText } from "lucide-react";
import { PageShell } from "@/app/components/page-shell";
import { SectionReveal } from "@/app/components/section-reveal";
import { site, supportCategories } from "@/app/lib/site";

export const metadata: Metadata = {
  title: "Support",
  description:
    "Contact Lucky AI Lab for product support, partnership, investment, privacy-related requests, and general inquiries.",
  alternates: {
    canonical: "/support",
  },
};

export default function SupportPage() {
  return (
    <PageShell>
      <main className="pt-16">
        <section className="relative overflow-hidden py-24 sm:py-32">
          <div className="site-grid absolute inset-0 opacity-35" aria-hidden />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_16%,rgba(155,211,236,0.16),transparent_30rem)]" />
          <div className="section-shell relative">
            <SectionReveal className="max-w-3xl">
              <Link
                href="/"
                className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5D36B]"
              >
                <ArrowLeft size={16} aria-hidden />
                Back to homepage
              </Link>
              <h1 className="text-5xl font-semibold leading-tight text-white sm:text-7xl">
                Support
              </h1>
              <p className="mt-7 text-lg leading-8 text-slate-300 sm:text-xl">
                Lucky AI Lab provides support for users, partners, and
                stakeholders through our official contact email.
              </p>
              <p className="mt-5 text-base leading-8 text-slate-300 sm:text-lg">
                If you need help with our products, services, account access,
                privacy requests, partnerships, investment inquiries, or general
                company questions, please contact us at{" "}
                <a className="text-[#F5D36B] transition hover:text-white" href={site.mailto}>
                  {site.email}
                </a>
                .
              </p>
            </SectionReveal>
          </div>
        </section>

        <section className="pb-24 sm:pb-32">
          <div className="section-shell grid gap-8 lg:grid-cols-[1fr_0.82fr]">
            <SectionReveal className="glass-panel rounded-[2rem] p-7 sm:p-9">
              <div className="mb-8 flex size-12 items-center justify-center rounded-full bg-[#8B5CF6]/12 text-[#F5D36B]">
                <MessageSquareText size={22} aria-hidden />
              </div>
              <h2 className="text-3xl font-semibold text-white">Support categories</h2>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {supportCategories.map((category) => (
                  <div
                    key={category}
                    className="rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-4 text-sm font-medium text-slate-200"
                  >
                    {category}
                  </div>
                ))}
              </div>
            </SectionReveal>

            <SectionReveal className="rounded-[2rem] border border-[#F5D36B]/18 bg-[linear-gradient(145deg,rgba(247,248,255,0.12),rgba(139,92,246,0.06),rgba(245,211,107,0.045))] p-7 sm:p-9">
              <div className="mb-8 flex size-12 items-center justify-center rounded-full bg-[#F7F8FF] text-[#080B18]">
                <Mail size={22} aria-hidden />
              </div>
              <h2 className="text-3xl font-semibold text-white">Contact Lucky AI Lab</h2>
              <p className="mt-5 text-base leading-8 text-slate-300">
                For support, partnership, investment, privacy-related requests,
                or general inquiries, contact our team by email.
              </p>
              <a
                href={site.mailto}
                className="mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#F7F8FF] px-6 py-3 text-center text-sm font-semibold text-[#080B18] transition hover:bg-[#fff8dc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5D36B]"
              >
                {site.email}
              </a>
              <p className="mt-5 text-sm leading-6 text-slate-400">
                This page can be used as the public Support URL for Lucky AI Lab
                services and App Store Connect listings.
              </p>
            </SectionReveal>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
