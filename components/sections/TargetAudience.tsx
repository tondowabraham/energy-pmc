import { Users, GraduationCap, TrendingUp, Star } from "lucide-react";
import { audienceContent } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";

const icons = [GraduationCap, TrendingUp, Users, Star];

export function TargetAudience() {
  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <SectionHeading
          label="Who It's For"
          title={audienceContent.title}
          subtitle={audienceContent.subtitle}
        />

        <p className="mx-auto -mt-8 mb-12 max-w-3xl text-center text-lg leading-relaxed text-gray-600">
          {audienceContent.description}
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {audienceContent.criteria.map((item, index) => {
            const Icon = icons[index];
            return (
              <Card key={item} className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-green/10">
                  <Icon className="h-7 w-7 text-brand-green" />
                </div>
                <p className="font-medium leading-relaxed text-brand-charcoal">
                  {item}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
