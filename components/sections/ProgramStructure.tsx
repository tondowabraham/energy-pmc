import {
  Calendar,
  Monitor,
  UserCheck,
  ArrowUpRight,
  Lightbulb,
} from "lucide-react";
import { programStructure } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";

const icons = [Calendar, Monitor, UserCheck, ArrowUpRight, Lightbulb];

export function ProgramStructure() {
  return (
    <section id="program" className="section-padding bg-brand-cream">
      <div className="container-max">
        <SectionHeading
          label="Program"
          title={programStructure.title}
          subtitle={programStructure.subtitle}
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programStructure.items.map((item, index) => {
            const Icon = icons[index];
            const isLast = index === programStructure.items.length - 1;
            return (
              <Card
                key={item.title}
                className={isLast ? "sm:col-span-2 lg:col-span-1" : ""}
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-green/10">
                  <Icon className="h-6 w-6 text-brand-green" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-brand-charcoal">
                  {item.title}
                </h3>
                <p className="leading-relaxed text-gray-600">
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
