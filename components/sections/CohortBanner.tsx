import { CheckCircle, ArrowRight, Sparkles } from "lucide-react";
import { cohortBannerContent, siteConfig } from "@/lib/constants";
import { ButtonLink } from "@/components/ui/Button";

export function CohortBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#120d26] to-brand-dark py-14 border-y border-white/10">
      <div className="container-max px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-brand-green/30 bg-gradient-to-r from-brand-cardDark via-[#191138] to-[#120d26] p-8 shadow-2xl backdrop-blur-xl sm:p-12">
          {/* Ambient glow inside */}
          <div className="pointer-events-none absolute top-0 right-0 h-64 w-64 rounded-full bg-brand-green/15 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full bg-brand-cyan/15 blur-3xl" />

          <div className="relative grid items-center gap-8 lg:grid-cols-12">
            {/* Left Content */}
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-green/40 bg-brand-green/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-green-accent">
                <Sparkles size={13} />
                {cohortBannerContent.badge}
              </div>

              <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
                {cohortBannerContent.title}
              </h2>

              <p className="text-base text-gray-300 max-w-2xl leading-relaxed">
                {cohortBannerContent.subtitle}
              </p>

              {/* Badges list */}
              <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
                {cohortBannerContent.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-gray-200"
                  >
                    <CheckCircle size={14} className="text-brand-green-accent shrink-0" />
                    <span className="truncate">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Big Date Callout & CTA */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-end justify-center gap-4">
              <div className="flex items-center gap-4 rounded-2xl border border-brand-green/40 bg-[#1e1442] p-5 shadow-glow">
                <div className="flex flex-col items-center justify-center rounded-xl bg-gradient-to-b from-brand-green to-brand-green-dark px-4 py-2 font-bold text-white shadow-md">
                  <span className="text-[11px] uppercase tracking-wider">
                    {cohortBannerContent.startDateBadge.month}
                  </span>
                  <span className="text-3xl font-extrabold leading-none">
                    {cohortBannerContent.startDateBadge.day}
                  </span>
                  <span className="text-[10px] opacity-80">
                    {cohortBannerContent.startDateBadge.year}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-brand-green-accent">
                    {cohortBannerContent.startDateBadge.label}
                  </span>
                  <p className="text-lg font-bold text-white">September 20</p>
                  <p className="text-xs text-gray-300">Cohort 3.0 Induction</p>
                </div>
              </div>

              <ButtonLink
                href={siteConfig.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                className="w-full sm:w-auto px-8 py-3.5 text-sm font-bold uppercase tracking-wider"
              >
                Enroll for Cohort 3.0
                <ArrowRight size={16} className="ml-2" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
