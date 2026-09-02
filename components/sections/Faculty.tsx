import Image from "next/image";
import { facultyContent } from "@/lib/constants";

export function Faculty() {
  return (
    <section id="faculty" className="relative section-padding bg-brand-dark text-white overflow-hidden border-t border-white/5">
      <div className="pointer-events-none absolute top-1/3 -right-40 h-[500px] w-[500px] rounded-full bg-brand-green/10 blur-[130px]" />

      <div className="container-max relative">
        <div className="mx-auto max-w-3xl text-center mb-14">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-green/40 bg-brand-green/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-green-accent">
            {facultyContent.eyebrow}
          </div>

          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {facultyContent.title}
          </h2>

          <p className="mt-4 text-balance text-base leading-relaxed text-gray-300 sm:text-lg">
            {facultyContent.subtitle}
          </p>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-gray-400">
            {facultyContent.description}
          </p>
        </div>

        {/* Big Faculty Visual Showcase */}
        <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-brand-navy/60 p-2 shadow-2xl backdrop-blur-xl">
          <div className="relative h-[340px] sm:h-[480px] lg:h-[540px] w-full overflow-hidden rounded-2xl">
            <Image
              src="/images/faculty-cohort.jpg"
              alt="Energy YPMC Faculty and Mentees at Industry Summit"
              fill
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-brand-dark/30 to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="rounded-full bg-brand-green px-3 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-md">
                  Energy YPMC Faculty & Leadership
                </span>
                <p className="mt-2 text-lg font-bold text-white sm:text-xl">
                  Executives, Engineers & Industry Pioneers
                </p>
                <p className="text-xs text-gray-300">
                  Guiding Cohort 3.0 participants across Africa and international energy institutions
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="rounded-lg border border-white/15 bg-brand-dark/80 px-3 py-1 text-[11px] font-semibold text-gray-200 backdrop-blur-md">
                  ⚡ Renewables
                </span>
                <span className="rounded-lg border border-white/15 bg-brand-dark/80 px-3 py-1 text-[11px] font-semibold text-gray-200 backdrop-blur-md">
                  🛢️ Oil & Gas
                </span>
                <span className="rounded-lg border border-white/15 bg-brand-dark/80 px-3 py-1 text-[11px] font-semibold text-gray-200 backdrop-blur-md">
                  💡 Power & Utilities
                </span>
                <span className="rounded-lg border border-white/15 bg-brand-dark/80 px-3 py-1 text-[11px] font-semibold text-gray-200 backdrop-blur-md">
                  📈 Energy Finance
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
