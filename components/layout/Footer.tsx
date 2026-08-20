import Image from "next/image";
import { Mail } from "lucide-react";
import { siteConfig } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-brand-brown">
      <div className="container-max section-padding !py-12">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="flex items-center gap-4">
            <Image
              src="/images/logo.png"
              alt={siteConfig.name}
              width={56}
              height={56}
              className="h-14 w-14 rounded-lg object-contain"
            />
            <div>
              <p className="text-xl font-bold tracking-wide text-white">
                ENERGY YPMC
              </p>
              <p className="text-sm text-white/70">
                Powered by {siteConfig.poweredBy}
              </p>
            </div>
          </div>

          <div className="text-center md:text-right">
            <p className="text-sm font-medium text-white/90">
              {siteConfig.tagline}
            </p>
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="mt-2 inline-flex items-center gap-2 text-sm text-brand-green transition-colors hover:text-white"
            >
              <Mail size={16} />
              {siteConfig.contactEmail}
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-8 text-center">
          <p className="text-sm text-white/50">
            &copy; {new Date().getFullYear()} {siteConfig.fullName}. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
