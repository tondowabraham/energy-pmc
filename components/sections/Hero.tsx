import Image from "next/image";
import { ArrowRight, Play, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/lib/constants";
import { ButtonLink } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-brand-dark pt-[100px] pb-20 lg:pt-[130px] lg:pb-28">
      {/* Background ambient lighting effects */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full bg-brand-green/15 blur-[140px]" />
      <div className="pointer-events-none absolute top-1/4 -right-40 h-[650px] w-[650px] rounded-full bg-brand-cyan/15 blur-[150px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-[500px] w-[500px] rounded-full bg-[#6E32F0]/10 blur-[160px]" />

      <div className="container-max relative px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8 xl:gap-12">
          {/* Left Column: Headline & Core Narrative */}
          <div className="lg:col-span-7">
            {/* Pill Eyebrow Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-green/40 bg-brand-green/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-green-accent shadow-sm backdrop-blur-md">
              <span className="flex h-2 w-2 rounded-full bg-brand-green-accent animate-pulse" />
              Young Professional Mentoring Initiative &bull; Cohort 3.0
            </div>

            {/* Main Title */}
            <h1 className="text-balance text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.12]">
              Industry Leading Mentoring for Young Energy Professionals
            </h1>

            {/* Flyer Subtext */}
            <p className="mt-6 text-balance text-lg leading-relaxed text-gray-300 sm:text-xl">
              A 3-month mentoring initiative with a faculty of highly skilled
              leaders in energy and technology. Designed to illuminate corporate
              success, nurture personal development, and fuel sustainable career
              growth.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <ButtonLink
                href={siteConfig.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="cyan"
                className="group px-8 py-4 text-base font-bold uppercase tracking-wider shadow-glow-cyan"
              >
                Apply for Cohort 3.0
                <ArrowRight
                  size={18}
                  className="ml-2 transition-transform group-hover:translate-x-1"
                />
              </ButtonLink>
              <ButtonLink
                href="#platform"
                variant="outline-light"
                className="px-8 py-4 text-base font-semibold"
              >
                Explore Platform
              </ButtonLink>
            </div>

            {/* Feature Checkpoints */}
            <div className="mt-10 grid grid-cols-1 gap-3 pt-6 border-t border-white/10 sm:grid-cols-3">
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <CheckCircle2 size={16} className="text-brand-green-accent shrink-0" />
                <span>Hybrid Format</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <CheckCircle2 size={16} className="text-brand-green-accent shrink-0" />
                <span>1-on-1 Matching</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <CheckCircle2 size={16} className="text-brand-green-accent shrink-0" />
                <span>0–6 Yrs Experience</span>
              </div>
            </div>
          </div>

          {/* Right Column: MentorcliQ-Style Bento Grid */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-4">
              {/* Card 1: Video / Story Card */}
              <div className="group relative col-span-2 overflow-hidden rounded-3xl border border-white/15 bg-brand-navy/70 p-1 shadow-2xl backdrop-blur-xl transition-all duration-300 hover:border-brand-green/40 hover:shadow-glow">
                <div className="relative h-60 w-full overflow-hidden rounded-[22px] sm:h-72">
                  <Image
                    src="/images/faculty-cohort.jpg"
                    alt="Energy YPMC Faculty and Mentees"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-brand-dark/40 to-transparent" />

                  {/* Play button overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/30 bg-white/20 text-white shadow-lg backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-green group-hover:border-brand-green">
                      <Play size={22} className="fill-white ml-0.5" />
                    </div>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="rounded-md bg-brand-green/90 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                      Faculty & Mentee Circle
                    </span>
                    <p className="mt-2 text-sm font-semibold text-white">
                      See why participants and faculty mentors champion Energy YPMC
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 2: 1-on-1 Matching Stat Card */}
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#160f33]/85 p-6 shadow-xl backdrop-blur-xl transition-all duration-300 hover:border-brand-green/30">
                <div className="text-3xl font-extrabold tracking-tight text-brand-green-accent sm:text-4xl">
                  1-on-1
                </div>
                <p className="mt-2 text-xs font-medium leading-relaxed text-gray-300">
                  Personalized mentor-mentee matching for every selected candidate
                </p>
              </div>

              {/* Card 3: Cohort Duration */}
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#160f33]/85 p-6 shadow-xl backdrop-blur-xl transition-all duration-300 hover:border-brand-cyan/30">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold tracking-tight text-brand-cyan sm:text-4xl">
                    3
                  </span>
                  <span className="text-sm font-bold uppercase text-white/70">
                    Months
                  </span>
                </div>
                <p className="mt-2 text-xs font-medium leading-relaxed text-gray-300">
                  Intensive mentoring per cohort with tailored development roadmaps
                </p>
              </div>

              {/* Card 4: Cohort 3.0 Start Date Banner */}
              <div className="col-span-2 flex items-center justify-between rounded-3xl border border-brand-green/30 bg-gradient-to-r from-brand-green/15 via-[#1b143c] to-brand-cyan/15 p-5 shadow-xl backdrop-blur-xl">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-brand-green-accent">
                    Cohort 3.0 Starts:
                  </span>
                  <p className="text-lg font-bold text-white sm:text-xl">
                    September 20, 2026
                  </p>
                  <p className="text-xs text-gray-400">
                    Powered by {siteConfig.poweredBy}
                  </p>
                </div>
                <div className="flex flex-col items-center justify-center rounded-2xl bg-brand-green px-4 py-2.5 font-bold text-white shadow-md">
                  <span className="text-[10px] tracking-wider uppercase">SEPT.</span>
                  <span className="text-2xl font-extrabold leading-none">20</span>
                  <span className="text-[10px] opacity-80">2026</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
