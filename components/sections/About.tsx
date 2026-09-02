import Image from "next/image";
import { Sparkles } from "lucide-react";
import { aboutContent, siteConfig } from "@/lib/constants";

export function About() {
  return (
    <section id="about" className="relative section-padding bg-brand-midnight text-white overflow-hidden border-t border-white/5">
      <div className="pointer-events-none absolute -top-20 right-10 h-96 w-96 rounded-full bg-brand-green/10 blur-[130px]" />

      <div className="container-max relative">
        <div className="mx-auto max-w-3xl text-center mb-14">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-green/40 bg-brand-green/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-green-accent">
            {aboutContent.eyebrow}
          </div>
          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {aboutContent.title}
          </h2>
          <p className="mt-4 text-balance text-base leading-relaxed text-gray-300 sm:text-lg">
            {aboutContent.subtitle}
          </p>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Mission & Details */}
          <div className="lg:col-span-6 space-y-6">
            {aboutContent.paragraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 40)}
                className="text-base leading-relaxed text-gray-300 sm:text-lg"
              >
                {paragraph}
              </p>
            ))}

            {/* Powered by Twee360 Card */}
            <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-brand-cardDark/90 p-6 shadow-xl backdrop-blur-md">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-green/15 text-brand-green-accent border border-brand-green/30">
                <Sparkles className="h-6 w-6" />
              </div>
              <div>
                <p className="font-bold text-white text-base">
                  Powered by {siteConfig.poweredBy}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-gray-300">
                  {siteConfig.poweredByTagline}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Visual Showcase */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-brand-navy/60 p-2 shadow-2xl backdrop-blur-xl">
              <div className="relative h-[320px] sm:h-[400px] w-full overflow-hidden rounded-2xl">
                <Image
                  src="/images/faculty-grid.jpg"
                  alt="Energy YPMC Community and Mentors"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/10 bg-brand-dark/80 p-3.5 backdrop-blur-md">
                  <p className="text-xs font-semibold text-white">
                    Energy Young Professional Mentoring Circle &bull; Cohort 3.0
                  </p>
                  <p className="text-[11px] text-brand-green-accent font-medium mt-0.5">
                    Empowering ambitious leaders across energy & technology
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
