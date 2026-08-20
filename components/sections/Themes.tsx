import {
  TrendingUp,
  Building2,
  User,
  Wallet,
  Lightbulb,
  Award,
} from "lucide-react";
import { themes } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";

const icons = [TrendingUp, Building2, User, Wallet, Lightbulb, Award];

export function Themes() {
  return (
    <section id="themes" className="section-padding bg-white">
      <div className="container-max">
        <SectionHeading
          label="Curriculum"
          title={themes.title}
          subtitle={themes.subtitle}
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {themes.items.map((item, index) => {
            const Icon = icons[index];
            return (
              <Card key={item.title}>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-green/10">
                  <Icon className="h-6 w-6 text-brand-green" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-brand-charcoal">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-600">
                  {item.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
