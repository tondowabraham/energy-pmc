import { trustedBy } from "@/lib/constants";

export function TrustedBy() {
  const items = [...trustedBy.partners, ...trustedBy.partners];

  return (
    <section className="border-b border-gray-100 bg-white py-10">
      <div className="container-max px-4 sm:px-6 lg:px-8">
        <p className="mb-8 text-center text-sm font-semibold uppercase tracking-wider text-gray-400">
          {trustedBy.title}
        </p>
        <div className="relative overflow-hidden">
          <div className="marquee-track flex w-max items-center gap-16">
            {items.map((partner, i) => (
              <span
                key={`${partner}-${i}`}
                className="whitespace-nowrap text-lg font-semibold text-gray-300 transition-colors hover:text-brand-green"
              >
                {partner}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
