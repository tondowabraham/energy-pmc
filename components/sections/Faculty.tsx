import Image from "next/image";
import { facultyContent } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Faculty() {
  return (
    <section id="faculty" className="section-padding bg-brand-cream">
      <div className="container-max">
        <SectionHeading
          label="Our Team"
          title={facultyContent.title}
          subtitle={facultyContent.subtitle}
        />

        <p className="mx-auto -mt-8 mb-12 max-w-3xl text-center text-lg leading-relaxed text-gray-600">
          {facultyContent.description}
        </p>

        <div className="overflow-hidden rounded-3xl shadow-2xl ring-1 ring-black/5">
          <Image
            src="/images/faculty-cohort.jpg"
            alt="Energy YPMC Cohort 2.0 Faculty"
            width={1920}
            height={1080}
            className="h-auto w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
