import { Users, GraduationCap, TrendingUp, Star } from "lucide-react";
import { audienceContent } from "@/lib/constants";

const icons = [GraduationCap, TrendingUp, Users, Star];

export function TargetAudience() {
  return (
    <section id="audience" className="relative section-padding bg-brand-midnight text-white overflow-hidden">
      <div className="container-max relative">
        <div className="mx-auto max-w-3xl text-center mb-14">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-green/40 bg-brand-green/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-green-accent">
            {audienceContent.eyebrow}
          </div>
          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {audienceContent.title}
          </h2>
          <p className="mt-4 text-balance text-base leading-relaxed text-gray-300 sm:text-lg">
            {audienceContent.subtitle}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {audienceContent.criteria.map((item, index) => {
            const Icon = icons[index] || Users;
            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-white/10 bg-brand-cardDark/80 p-6 text-center backdrop-blur-md transition-all duration-300 hover:border-brand-green/40 hover:shadow-glow hover:-translate-y-1"
              >
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-green/15 text-brand-green-accent border border-brand-green/30 group-hover:scale-110 transition-transform">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-xs leading-relaxed text-gray-300">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
