import Image from "next/image";
import {
  Check,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { engagementContent, siteConfig } from "@/lib/constants";
import { ButtonLink } from "@/components/ui/Button";

export function Engagement() {
  return (
    <section id="engagement" className="relative section-padding bg-brand-dark text-white overflow-hidden">
      {/* Background ambient light */}
      <div className="pointer-events-none absolute top-1/3 -right-40 h-[500px] w-[500px] rounded-full bg-brand-green/10 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-[450px] w-[450px] rounded-full bg-brand-cyan/10 blur-[140px]" />

      <div className="container-max relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Copy & Checklist */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-green/40 bg-brand-green/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-green-accent backdrop-blur-md">
              {engagementContent.eyebrow}
            </div>

            <h2 className="text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.6rem] lg:leading-tight">
              {engagementContent.title}
            </h2>

            <p className="text-balance text-base leading-relaxed text-gray-300 sm:text-lg">
              {engagementContent.subtitle}
            </p>

            <p className="text-sm font-semibold uppercase tracking-wider text-brand-green-accent">
              Each participant will have a benefit of:
            </p>

            {/* Custom checkmark list */}
            <ul className="space-y-4 pt-1">
              {engagementContent.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3.5 group">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1e1642] border border-white/20 text-brand-green-accent group-hover:border-brand-green/50 transition-colors">
                    <Check size={14} className="stroke-[3]" />
                  </div>
                  <span className="text-base font-medium leading-snug text-gray-200">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-4">
              <ButtonLink
                href={siteConfig.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="cyan"
                className="group px-7 py-3.5 text-sm font-bold shadow-glow-cyan"
              >
                <ArrowRight
                  size={16}
                  className="mr-2 transition-transform group-hover:-translate-x-1"
                />
                Apply for Cohort 3.0
              </ButtonLink>
            </div>
          </div>

          {/* Right Column: Visual Mockup with Floating UI overlays (Image 3 style) */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Main Image */}
              <div className="relative h-[420px] sm:h-[480px] w-full overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
                <Image
                  src="/images/carousel.jpg"
                  alt="Young Energy Professionals Mentoring Circle Engagement"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/30 to-transparent" />
              </div>

              {/* Floating Top Chat Card */}
              <div className="absolute -top-6 -left-4 right-4 sm:-top-8 sm:-left-8 sm:right-auto sm:max-w-md rounded-2xl border border-white/15 bg-brand-navy/95 p-4 shadow-2xl backdrop-blur-xl transition-transform duration-300 hover:scale-[1.02]">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-green/20 text-brand-green-accent font-bold text-sm border border-brand-green/40">
                    FD
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-bold text-white truncate">
                        {engagementContent.chatMockup.mentorName}
                      </p>
                      <span className="text-[10px] text-white/50">1-on-1 Mentor</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-gray-200">
                      &quot;{engagementContent.chatMockup.message}&quot;
                    </p>
                    <p className="mt-1.5 text-[10px] text-brand-green-accent font-medium">
                      {engagementContent.chatMockup.sentTime}
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Bottom Engagement Tracker Card */}
              <div className="absolute -bottom-6 -right-4 left-4 sm:-bottom-8 sm:-right-8 sm:left-auto sm:w-80 rounded-2xl border border-white/15 bg-brand-cardDark/95 p-4 shadow-2xl backdrop-blur-xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <div className="flex items-center gap-2">
                    <Sparkles size={14} className="text-brand-green-accent" />
                    <span className="text-xs font-bold text-white">
                      Easy Engagement!
                    </span>
                  </div>
                  <span className="rounded bg-brand-green/20 px-2 py-0.5 text-[10px] font-bold text-brand-green-accent uppercase">
                    Active
                  </span>
                </div>

                <div className="mt-3 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-400">Curriculum Focus:</span>
                    <span className="font-semibold text-white">Cohort 3.0</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {engagementContent.engagementCard.focusAreas.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-medium text-gray-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-gray-300">
                    <span>Starts Sept. 20, 2026</span>
                    <span className="font-bold text-brand-cyan">3 Months</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
