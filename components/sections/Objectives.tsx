import { objectives } from "@/lib/constants";
import { Target, Compass, Lightbulb } from "lucide-react";

const pillarIcons = [Compass, Target, Lightbulb];

export function Objectives() {
  return (
    <section id="objectives" className="relative section-padding bg-gradient-to-b from-brand-midnight to-brand-dark text-white overflow-hidden border-t border-white/5">
      <div className="container-max relative">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-green/40 bg-brand-green/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-green-accent">
            {objectives.eyebrow}
          </div>
          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {objectives.title}
          </h2>
          <p className="mt-4 text-balance text-base leading-relaxed text-gray-300 sm:text-lg">
            {objectives.subtitle}
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {objectives.items.map((item, index) => {
            const Icon = pillarIcons[index] || Target;
            return (
              <div
                key={item.number}
                className="group relative flex flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-b from-[#1c153f]/90 to-[#120d29]/90 p-8 shadow-2xl backdrop-blur-xl transition-all duration-300 hover:border-brand-green/40 hover:shadow-glow hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-4xl font-black tracking-tight text-brand-green-accent">
                      {item.number}
                    </span>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-green/10 border border-brand-green/30 text-brand-green-accent group-hover:scale-110 transition-transform">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-gray-300">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-brand-green-accent font-semibold">
                  <span>Core Pillar {item.number}</span>
                  <span>Cohort 3.0</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
