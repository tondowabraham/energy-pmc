import Image from "next/image";
import { Sparkles } from "lucide-react";
import { aboutContent, siteConfig } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section id="about" className="section-padding bg-brand-cream">
      <div className="container-max">
        <SectionHeading
          label="About"
          title={aboutContent.title}
          subtitle={aboutContent.subtitle}
        />

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-6">
            {aboutContent.paragraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 40)}
                className="text-lg leading-relaxed text-gray-600"
              >
                {paragraph}
              </p>
            ))}

            <div className="flex items-start gap-4 rounded-2xl border border-brand-green/20 bg-white p-6 shadow-sm">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-green/10">
                <Sparkles className="h-6 w-6 text-brand-green" />
              </div>
              <div>
                <p className="font-semibold text-brand-charcoal">
                  Powered by {siteConfig.poweredBy}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-gray-600">
                  {siteConfig.poweredByTagline}
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-green-gradient opacity-10 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src="/images/faculty-grid.jpg"
                alt="Energy YPMC mentors"
                width={800}
                height={450}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
