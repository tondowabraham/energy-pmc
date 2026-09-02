import {
  Calendar,
  Monitor,
  UserCheck,
  ArrowUpRight,
  Lightbulb,
} from "lucide-react";
import { programStructure } from "@/lib/constants";

const icons = [Calendar, Monitor, UserCheck, Lightbulb, ArrowUpRight];

export function ProgramStructure() {
  return (
    <section id="program" className="relative section-padding bg-brand-midnight text-white overflow-hidden">
      <div className="pointer-events-none absolute top-1/4 right-0 h-[400px] w-[400px] rounded-full bg-brand-green/10 blur-[120px]" />

      <div className="container-max relative">
        <div className="mx-auto max-w-3xl text-center mb-14">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-green/40 bg-brand-green/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-green-accent">
            {programStructure.eyebrow}
          </div>
          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {programStructure.title}
          </h2>
          <p className="mt-4 text-balance text-base leading-relaxed text-gray-300 sm:text-lg">
            {programStructure.subtitle}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programStructure.items.map((item, index) => {
            const Icon = icons[index] || Lightbulb;
            const isLast = index === programStructure.items.length - 1;
            return (
              <div
                key={item.title}
                className={`group rounded-2xl border border-white/10 bg-brand-cardDark/80 p-8 backdrop-blur-md transition-all duration-300 hover:border-brand-green/40 hover:shadow-glow hover:-translate-y-1 ${
                  isLast ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-green/15 text-brand-green-accent border border-brand-green/30 group-hover:scale-110 transition-transform">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="leading-relaxed text-gray-300 text-sm">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
