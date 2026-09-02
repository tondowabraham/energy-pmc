import { trustedBy } from "@/lib/constants";

export function TrustedBy() {
  const items = [...trustedBy.partners, ...trustedBy.partners];

  return (
    <section className="relative border-y border-white/10 bg-[#120d26] py-8 overflow-hidden">
      <div className="container-max px-4 sm:px-6 lg:px-8">
        <p className="mb-6 text-center text-xs font-bold uppercase tracking-widest text-white/50">
          {trustedBy.title}
        </p>

        {/* Marquee with fade masks */}
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
          <div className="marquee-track flex w-max items-center gap-12 sm:gap-16">
            {items.map((partner, i) => (
              <div
                key={`${partner}-${i}`}
                className="flex items-center gap-3 whitespace-nowrap text-sm sm:text-base font-semibold text-white/70 transition-colors hover:text-brand-green-accent"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-brand-green/60" />
                <span>{partner}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
