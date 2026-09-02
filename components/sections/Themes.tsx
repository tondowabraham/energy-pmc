import {
  TrendingUp,
  Building2,
  User,
  Wallet,
  Lightbulb,
  Zap,
} from "lucide-react";
import { themes } from "@/lib/constants";

const icons = [TrendingUp, Building2, User, Wallet, Lightbulb, Zap];

export function Themes() {
  return (
    <section id="themes" className="relative section-padding bg-brand-dark text-white overflow-hidden">
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-[500px] w-[500px] rounded-full bg-brand-cyan/10 blur-[140px]" />

      <div className="container-max relative">
        <div className="mx-auto max-w-3xl text-center mb-14">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-cyan/40 bg-brand-cyan/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-cyan">
            {themes.eyebrow}
          </div>
          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {themes.title}
          </h2>
          <p className="mt-4 text-balance text-base leading-relaxed text-gray-300 sm:text-lg">
            {themes.subtitle}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {themes.items.map((item, index) => {
            const Icon = icons[index] || Lightbulb;
            const number = String(index + 1).padStart(2, "0");
            return (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-brand-cardDark/80 p-8 backdrop-blur-md transition-all duration-300 hover:border-brand-green/40 hover:shadow-glow hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-green/15 text-brand-green-accent border border-brand-green/30 group-hover:scale-110 transition-transform">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="text-2xl font-black text-white/20 group-hover:text-brand-green-accent/40 transition-colors">
                    {number}
                  </span>
                </div>

                <h3 className="mb-3 text-lg font-bold text-white group-hover:text-brand-green-accent transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-300">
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
