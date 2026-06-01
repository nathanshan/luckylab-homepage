import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Copy, Mail, ShieldCheck } from "lucide-react";
import { PageShell } from "@/app/components/page-shell";
import { SectionReveal } from "@/app/components/section-reveal";
import {
  buildCards,
  focusCards,
  site,
  trends,
  visionCards,
} from "@/app/lib/site";

function PrimaryLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#F7F8FF] px-6 py-3 text-sm font-semibold text-[#080B18] shadow-[0_18px_54px_rgba(245,211,107,0.18)] transition hover:bg-[#fff8dc] hover:shadow-[0_22px_70px_rgba(245,211,107,0.26)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5D36B]"
    >
      {children}
      <ArrowRight size={16} aria-hidden />
    </a>
  );
}

function SecondaryLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#8B5CF6]/30 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition hover:border-[#F5D36B]/38 hover:bg-white/[0.08] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5D36B]"
    >
      {children}
    </Link>
  );
}

export default function Home() {
  return (
    <PageShell>
      <main>
        <section className="relative isolate flex min-h-[calc(100svh-88px)] overflow-hidden pt-16">
          <div className="site-grid absolute inset-0 opacity-45" aria-hidden />
          <div className="noise-layer absolute inset-0" aria-hidden />
          <Image
            src="/images/hero-portal.png"
            alt="A glowing rounded portal doorway with a gold star and AI light paths"
            fill
            priority
            sizes="100vw"
            className="absolute inset-0 -z-20 object-cover object-[65%_50%] opacity-90 lg:object-[74%_50%]"
          />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#080B18_0%,rgba(8,11,24,0.96)_25%,rgba(8,11,24,0.56)_54%,rgba(8,11,24,0.08)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-b from-transparent to-[#080B18]" />

          <div className="section-shell relative z-10 flex items-center py-4 sm:py-6 lg:py-6">
            <SectionReveal className="max-w-4xl">
              <p className="mb-6 max-w-xl text-sm font-medium leading-7 text-slate-300">
                {site.legalName} is an AI technology company building AI-native
                products for the future of social, content, and entertainment.
              </p>
              <h1 className="max-w-[46rem] text-[clamp(3rem,6.2vw,5.2rem)] font-semibold leading-[0.94] tracking-normal text-[#F7F8FF]">
                AI for a More Imaginative World
              </h1>
              <p className="mt-8 max-w-2xl text-xl leading-8 text-[#F7F8FF]/88 sm:text-2xl sm:leading-9">
                Building the AI-native future of social, content, and entertainment.
              </p>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                Lucky AI Lab INC is an AI technology company exploring how
                artificial intelligence can create new forms of connection,
                creativity, storytelling, and entertainment for the next
                generation of digital experiences.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <PrimaryLink href={site.mailto}>Contact Us</PrimaryLink>
                <SecondaryLink href="/#vision">Learn More</SecondaryLink>
              </div>
            </SectionReveal>
          </div>
        </section>

        <section
          id="vision"
          className="relative scroll-mt-24 pt-0 pb-24 sm:pt-0 sm:pb-32"
        >
          <div className="section-shell">
            <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
              <div>
                <h2 className="max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-6xl">
                  A new era of human imagination is beginning.
                </h2>
              </div>
              <div className="space-y-5 text-base leading-8 text-slate-300 sm:text-lg">
                <p>
                  Artificial intelligence is changing how people create,
                  connect, play, and experience stories. We believe the next
                  wave of AI will not only improve productivity, but also
                  expand the emotional, social, and imaginative dimensions of
                  human life.
                </p>
                <p>
                  Lucky AI Lab is building toward this future, where AI becomes
                  a creative companion, a social medium, and a new engine for
                  entertainment.
                </p>
              </div>
            </div>

            <div className="mt-14 grid gap-4 md:grid-cols-3">
              {visionCards.map((card, index) => {
                const Icon = card.icon;

                return (
                  <SectionReveal key={card.title} delay={index * 0.08}>
                    <article className="glass-panel h-full rounded-[2rem] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#F5D36B]/28">
                      {Icon ? (
                        <div className="mb-8 inline-flex size-11 items-center justify-center rounded-full bg-[#8B5CF6]/12 text-[#F5D36B]">
                          <Icon size={20} aria-hidden />
                        </div>
                      ) : null}
                      <h3 className="text-2xl font-semibold text-white">{card.title}</h3>
                      <p className="mt-3 text-base leading-7 text-slate-300">
                        {card.body}
                      </p>
                    </article>
                  </SectionReveal>
                );
              })}
            </div>
          </div>
        </section>

        <section id="focus" className="scroll-mt-24 py-24 sm:py-32">
          <div className="section-shell">
            <SectionReveal className="max-w-3xl">
              <h2 className="text-4xl font-semibold text-white sm:text-6xl">
                Our Focus
              </h2>
              <p className="mt-5 text-lg leading-8 text-slate-300">
                We are focused on three AI-native frontiers.
              </p>
            </SectionReveal>

            <div className="mt-14 grid gap-5 lg:grid-cols-3">
              {focusCards.map((card, index) => {
                const Icon = card.icon;

                return (
                  <SectionReveal key={card.title} delay={index * 0.08}>
                    <article className="group glass-panel h-full overflow-hidden rounded-[2rem]">
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <Image
                          src={card.image ?? ""}
                          alt={card.imageAlt ?? ""}
                          fill
                          sizes="(min-width: 1024px) 33vw, 100vw"
                          className="object-cover opacity-82 transition duration-700 group-hover:scale-[1.04] group-hover:opacity-100"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#080B18]" />
                      </div>
                      <div className="p-7">
                        <div className="mb-5 inline-flex size-10 items-center justify-center rounded-full border border-[#8B5CF6]/22 bg-white/[0.05] text-[#F5D36B]">
                          {Icon ? <Icon size={18} aria-hidden /> : null}
                        </div>
                        <h3 className="text-2xl font-semibold text-white">{card.title}</h3>
                        <p className="mt-3 text-base leading-7 text-slate-300">
                          {card.body}
                        </p>
                      </div>
                    </article>
                  </SectionReveal>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-24 sm:py-32">
          <div className="section-shell">
            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <SectionReveal>
                <h2 className="text-4xl font-semibold leading-tight text-white sm:text-6xl">
                  Building AI-native experiences from the ground up.
                </h2>
                <div className="mt-7 space-y-5 text-base leading-8 text-slate-300 sm:text-lg">
                  <p>
                    Lucky AI Lab is exploring products and technologies that
                    turn imagination into interactive, multimodal, and
                    emotionally engaging experiences.
                  </p>
                  <p>
                    Instead of simply adding AI to existing formats, we are
                    designing experiences that are native to the capabilities of
                    modern AI models: dynamic, personalized, generative, and
                    participatory.
                  </p>
                </div>
              </SectionReveal>

              <SectionReveal className="grid gap-4 sm:grid-cols-2">
                {buildCards.map((card) => {
                  const Icon = card.icon;

                  return (
                    <article
                      key={card.title}
                      className="rounded-[1.5rem] border border-white/10 bg-white/[0.035] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#F5D36B]/22 hover:bg-white/[0.055]"
                    >
                      <div className="mb-6 inline-flex size-10 items-center justify-center rounded-full bg-[#8B5CF6]/12 text-[#F5D36B]">
                        {Icon ? <Icon size={18} aria-hidden /> : null}
                      </div>
                      <h3 className="text-lg font-semibold text-white">{card.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-slate-300">
                        {card.body}
                      </p>
                    </article>
                  );
                })}
              </SectionReveal>
            </div>
          </div>
        </section>

        <section className="py-24 sm:py-32">
          <div className="section-shell">
            <div className="glass-panel overflow-hidden rounded-[2.25rem]">
              <div className="grid gap-0 lg:grid-cols-[1fr_0.9fr]">
                <SectionReveal className="p-7 sm:p-10 lg:p-12">
                  <h2 className="text-4xl font-semibold text-white sm:text-6xl">
                    Why Now
                  </h2>
                  <div className="mt-7 space-y-5 text-base leading-8 text-slate-300 sm:text-lg">
                    <p>
                      AI models are becoming capable of understanding language,
                      generating media, simulating characters, and creating
                      interactive experiences at a scale that was not possible
                      before.
                    </p>
                    <p>
                      This creates a new opportunity: social, content, and
                      entertainment products can be rebuilt around intelligence,
                      personalization, and imagination from day one.
                    </p>
                    <p>Lucky AI Lab exists to explore this shift.</p>
                  </div>
                </SectionReveal>

                <div className="relative min-h-[420px] border-t border-white/10 lg:border-l lg:border-t-0">
                  <Image
                    src="/images/story-worlds-portal.png"
                    alt="A Lucky Portal opening into layered cinematic story worlds"
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="object-cover opacity-78"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080B18] via-transparent to-transparent" />
                </div>
              </div>

              <div className="grid border-t border-white/10 lg:grid-cols-3">
                {trends.map((trend) => (
                  <article
                    key={trend.title}
                    className="border-b border-white/10 p-7 last:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0"
                  >
                    <p className="text-sm font-medium text-[#F5D36B]/85">
                      Structural shift
                    </p>
                    <h3 className="mt-3 text-xl font-semibold text-white">
                      {trend.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate-300">
                      {trend.body}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="company" className="scroll-mt-24 py-24 sm:py-32">
          <div className="section-shell">
            <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
              <SectionReveal>
                <h2 className="text-4xl font-semibold text-white sm:text-6xl">
                  About Lucky AI Lab
                </h2>
                <div className="mt-7 space-y-5 text-base leading-8 text-slate-300 sm:text-lg">
                  <p>
                    Lucky AI Lab INC is an AI technology company exploring the
                    next generation of AI-native social, content, and
                    entertainment experiences.
                  </p>
                  <p>
                    We believe AI will unlock new ways for people to imagine,
                    create, connect, and play, making the digital world more
                    expressive, emotional, and alive.
                  </p>
                </div>
              </SectionReveal>

              <SectionReveal className="glass-panel rounded-[2rem] p-7 sm:p-9">
                <dl className="grid gap-5">
                  {[
                    ["Company", site.legalName],
                    ["Website", site.domain],
                    [
                      "Business Focus",
                      "AI-native social, content, and entertainment",
                    ],
                    ["Contact", site.email],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="grid gap-2 border-b border-white/10 pb-5 last:border-b-0 last:pb-0 sm:grid-cols-[10rem_1fr]"
                    >
                      <dt className="text-sm text-slate-400">{label}</dt>
                      <dd className="text-base font-medium text-white">
                        {label === "Contact" ? (
                          <a
                            href={site.mailto}
                            className="break-all transition hover:text-[#F5D36B]"
                          >
                            {value}
                          </a>
                        ) : (
                          value
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </SectionReveal>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="section-shell">
            <SectionReveal className="rounded-[2.25rem] border border-white/12 bg-[linear-gradient(135deg,rgba(247,248,255,0.12),rgba(139,92,246,0.08),rgba(245,211,107,0.045))] p-7 shadow-[0_32px_120px_rgba(0,0,0,0.34)] sm:p-10 lg:p-12">
              <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                  <h2 className="text-3xl font-semibold text-white sm:text-5xl">
                    Need support or want to get in touch?
                  </h2>
                  <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
                    For product support, partnership, investment,
                    privacy-related requests, or general inquiries, contact
                    Lucky AI Lab at{" "}
                    <a className="text-[#F5D36B] transition hover:text-white" href={site.mailto}>
                      {site.email}
                    </a>
                    .
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <PrimaryLink href={site.mailto}>Contact Us</PrimaryLink>
                  <SecondaryLink href="/support">Support</SecondaryLink>
                </div>
              </div>
            </SectionReveal>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 py-24 sm:py-32">
          <div className="section-shell">
            <SectionReveal className="mx-auto max-w-4xl text-center">
              <div className="mx-auto mb-8 flex size-14 items-center justify-center rounded-full border border-[#8B5CF6]/28 bg-white/[0.05] text-[#F5D36B]">
                <Mail size={22} aria-hidden />
              </div>
              <h2 className="text-4xl font-semibold leading-tight text-white sm:text-6xl">
                Let&apos;s build a more imaginative world with AI.
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                We are open to conversations with investors, partners, creators,
                builders, and users who are interested in the future of
                AI-native social, content, and entertainment.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <PrimaryLink href={site.mailto}>Contact Lucky AI Lab</PrimaryLink>
                <a
                  href={site.mailto}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-slate-300 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5D36B]"
                >
                  <Copy size={16} aria-hidden />
                  <span className="break-all">{site.email}</span>
                </a>
              </div>
              <div className="soft-divider mx-auto mt-16 h-px max-w-lg" />
              <div className="mt-8 inline-flex items-center gap-2 text-sm text-slate-400">
                <ShieldCheck size={16} aria-hidden />
                Public support and privacy pages are available for review.
              </div>
            </SectionReveal>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
