import Image from "next/image";
import { Mail } from "lucide-react";
import { siteConfig, footerLinks } from "@/lib/constants";
import { ButtonLink } from "@/components/ui/Button";

export function Footer() {
  return (
    <footer className="relative bg-[#090614] text-white border-t border-white/10 overflow-hidden">
      {/* Subtle top glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-40 w-full max-w-4xl bg-brand-green/10 blur-[100px]" />

      <div className="container-max px-4 pt-16 pb-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 pb-12 border-b border-white/10">
          {/* Brand & Mission Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 p-1">
                <Image
                  src="/images/logo.png"
                  alt={siteConfig.name}
                  width={40}
                  height={40}
                  className="h-9 w-9 object-contain"
                />
              </div>
              <div>
                <span className="text-lg font-extrabold tracking-wide text-white">
                  ENERGY YPMC
                </span>
                <span className="ml-2 rounded-full border border-brand-green/40 bg-brand-green/20 px-2 py-0.5 text-[10px] font-bold text-brand-green-accent">
                  COHORT 3.0
                </span>
                <p className="text-xs text-white/50">
                  Powered by {siteConfig.poweredBy}
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-gray-400 max-w-sm">
              {siteConfig.heroSubtext}
            </p>

            <div className="pt-2">
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-green-accent hover:text-white transition-colors"
              >
                <Mail size={16} />
                {siteConfig.contactEmail}
              </a>
            </div>
          </div>

          {/* Quick Links Column 1 */}
          <div className="lg:col-span-3 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-white/60">
              Platform & Program
            </p>
            <ul className="space-y-2.5">
              {footerLinks.platform.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-brand-green-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Column 2 */}
          <div className="lg:col-span-4 space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-white/60">
              Cohort 3.0 Induction
            </p>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
              <p className="text-xs text-gray-300">
                Enrollment is open for young professionals with 0–6 years experience.
              </p>
              <div className="mt-2 text-sm font-bold text-brand-green-accent">
                Starts September 20, 2026
              </div>
              <div className="mt-3">
                <ButtonLink
                  href={siteConfig.applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  className="w-full text-center text-xs py-2.5 font-bold uppercase tracking-wider"
                >
                  Apply Now
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left text-xs text-white/40">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.fullName}. All rights reserved.
          </p>
          <p>
            Powered by{" "}
            <span className="text-white/70 font-semibold">
              {siteConfig.poweredBy}
            </span>{" "}
            • Non-profit Talent Development Initiative
          </p>
        </div>

        {/* Attribution Line */}
        <div className="mt-4 pt-4 border-t border-white/5 text-center text-xs text-white/40">
          <p>
            Made with 💙 by{" "}
            <a
              href="https://bluemind.cloud/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white/70 hover:text-brand-green-accent transition-colors underline underline-offset-2"
            >
              Bluemind Technologies
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
