import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { heroStats, siteConfig } from "@/lib/constants";
import { ButtonLink } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-[72px]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-green/5 via-transparent to-transparent" />

      <div className="container-max relative px-4 pb-8 pt-16 sm:px-6 lg:px-8 lg:pt-24 lg:pb-12">
        <div className="mx-auto max-w-4xl text-center">
          <span className="eyebrow">Young Professional Mentoring Program</span>

          <h1 className="section-title mx-auto max-w-3xl">
            {siteConfig.heroHeadline}
          </h1>

          <p className="section-subtitle mx-auto max-w-2xl">
            {siteConfig.heroSubtext}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ButtonLink href="#apply" className="group px-8 py-3.5">
              Apply Now
              <ArrowRight
                size={18}
                className="ml-2 transition-transform group-hover:translate-x-1"
              />
            </ButtonLink>
            <ButtonLink href="#platform" variant="outline" className="px-8 py-3.5">
              Explore Program
            </ButtonLink>
          </div>
        </div>
      </div>

      {/* MentorcliQ-style stats carousel bar */}
      <div className="border-y border-gray-100 bg-brand-cream">
        <div className="container-max px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3 md:gap-12">
            {heroStats.map((stat) => (
              <div key={stat.label} className="text-center md:text-left">
                <div className="flex items-baseline justify-center gap-2 md:justify-start">
                  <span className="stat-number">{stat.value}</span>
                  {stat.unit && (
                    <span className="text-xl font-semibold text-brand-charcoal">
                      {stat.unit}
                    </span>
                  )}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-gray-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hero visual */}
      <div className="container-max px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-2xl shadow-card">
          <Image
            src="/images/hero-logo.png"
            alt={siteConfig.fullName}
            width={1200}
            height={400}
            className="h-auto w-full bg-brand-charcoal object-contain p-8 sm:p-12"
            priority
          />
        </div>
      </div>
    </section>
  );
}
