import { objectives } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Objectives() {
  return (
    <section id="objectives" className="section-padding bg-green-gradient">
      <div className="container-max">
        <SectionHeading
          label="Goals"
          title={objectives.title}
          subtitle={objectives.subtitle}
          light
        />

        <div className="grid gap-8 lg:grid-cols-3">
          {objectives.items.map((item) => (
            <div
              key={item.number}
              className="group rounded-2xl border border-white/10 bg-white/10 p-8 backdrop-blur-sm transition-all duration-300 hover:border-white/30 hover:bg-white/15"
            >
              <span className="text-5xl font-bold text-brand-green">
                {item.number}
              </span>
              <h3 className="mt-4 text-xl font-bold text-white">
                {item.title}
              </h3>
              <p className="mt-3 leading-relaxed text-white/75">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
