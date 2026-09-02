import {
  ArrowRight,
  Sparkles,
  Mail,
  Calendar,
  CheckCircle2,
} from "lucide-react";
import { applyCtaContent, siteConfig, flyerBenefits } from "@/lib/constants";
import { ButtonLink } from "@/components/ui/Button";

export function ApplyCta() {
  return (
    <section id="apply" className="relative section-padding bg-brand-dark text-white overflow-hidden border-t border-white/10">
      {/* Background radial lighting */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-brand-green/15 blur-[160px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-brand-cyan/15 blur-[140px]" />

      <div className="container-max relative">
        <div className="relative overflow-hidden rounded-3xl border border-brand-green/40 bg-gradient-to-br from-brand-cardDark via-[#1b133b] to-[#120d26] p-8 shadow-2xl backdrop-blur-2xl sm:p-14 lg:p-16">
          <div className="mx-auto max-w-4xl text-center">
            {/* Eyebrow badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-green/40 bg-brand-green/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-green-accent shadow-sm">
              <Sparkles size={14} className="animate-spin" />
              {applyCtaContent.eyebrow}
            </div>

            {/* Headline */}
            <h2 className="text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-tight">
              {applyCtaContent.title}
            </h2>

            {/* Subtitle */}
            <p className="mx-auto mt-6 max-w-2xl text-balance text-base leading-relaxed text-gray-300 sm:text-lg">
              {applyCtaContent.subtitle}
            </p>

            {/* Flyer Start Date Callout Card */}
            <div className="my-8 inline-flex flex-wrap items-center justify-center gap-4 rounded-2xl border border-white/15 bg-white/5 px-6 py-4 backdrop-blur-md">
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-brand-green-accent" />
                <span className="text-sm font-bold text-white">
                  COHORT 3.0 STARTS:
                </span>
              </div>
              <span className="rounded-lg bg-brand-green px-3 py-1 text-sm font-extrabold text-white shadow-md">
                SEPTEMBER 20, 2026
              </span>
              <span className="text-xs text-gray-300">
                • Hybrid Format (0–6 Years Experience)
              </span>
            </div>

            {/* Core Flyer Benefits Chips */}
            <div className="mx-auto grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-2 text-left pt-2 pb-6">
              {flyerBenefits.map((b) => (
                <div
                  key={b.title}
                  className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-brand-dark/50 p-3"
                >
                  <CheckCircle2 size={16} className="text-brand-green-accent shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-white">{b.title}</p>
                    <p className="text-[11px] text-gray-300 leading-normal">{b.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Main Action CTAs */}
            <div className="mt-4 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <ButtonLink
                href={siteConfig.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="cyan"
                className="group w-full sm:w-auto px-10 py-4 text-base font-bold uppercase tracking-wider shadow-glow-cyan"
              >
                {applyCtaContent.ctaText}
                <ArrowRight
                  size={18}
                  className="ml-2 transition-transform group-hover:translate-x-1"
                />
              </ButtonLink>
              <ButtonLink
                href="#platform"
                variant="outline-light"
                className="w-full sm:w-auto px-8 py-4 text-base font-semibold"
              >
                {applyCtaContent.secondaryCta}
              </ButtonLink>
            </div>

            {/* Direct Support & Powered by Note */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 pt-8 border-t border-white/10 text-xs text-gray-400">
              <span>{applyCtaContent.emailPrompt}</span>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="inline-flex items-center gap-1.5 font-semibold text-brand-green-accent hover:text-white transition-colors"
              >
                <Mail size={14} />
                {siteConfig.contactEmail}
              </a>
              <span>• Powered by {siteConfig.poweredBy}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
