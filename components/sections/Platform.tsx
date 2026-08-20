import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { platformContent } from "@/lib/constants";

export function Platform() {
  return (
    <section id="platform" className="section-padding bg-white">
      <div className="container-max">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">{platformContent.eyebrow}</span>
          <h2 className="section-title">{platformContent.title}</h2>
          <p className="section-subtitle">{platformContent.subtitle}</p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {platformContent.cards.map((card) => (
            <div key={card.title} className="platform-card group">
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-6">
                  <span className="rounded-full bg-brand-green px-3 py-1 text-xs font-semibold text-white">
                    {card.badge}
                  </span>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-brand-charcoal">
                  {card.title}
                </h3>
                <p className="mt-3 leading-relaxed text-gray-600">
                  {card.description}
                </p>
                <a
                  href={card.href}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-green transition-colors hover:text-brand-green-dark"
                >
                  {card.cta}
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
