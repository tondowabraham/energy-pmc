"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, ArrowRight } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/constants";
import { ButtonLink } from "@/components/ui/Button";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-brand-dark/90 shadow-2xl backdrop-blur-xl"
          : "border-b border-white/5 bg-brand-dark/60 backdrop-blur-md"
      }`}
    >
      <nav className="container-max flex h-[76px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-white/10 p-1 shadow-inner backdrop-blur-md group-hover:border-brand-green/50 transition-colors">
            <Image
              src="/images/logo.png"
              alt={siteConfig.name}
              width={36}
              height={36}
              className="h-8 w-8 object-contain"
            />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-base font-extrabold tracking-wide text-white">
                ENERGY YPMC
              </span>
              <span className="rounded-full border border-brand-green/40 bg-brand-green/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-green-accent">
                3.0
              </span>
            </div>
            <span className="text-[10px] font-medium tracking-tight text-white/50">
              Powered by {siteConfig.poweredBy}
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-white/70 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <div className="hidden items-center gap-3 lg:flex">
          <ButtonLink
            href={siteConfig.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            className="group px-5 py-2.5 text-xs font-bold uppercase tracking-wider"
          >
            Apply for Cohort 3.0
            <ArrowRight
              size={15}
              className="ml-1.5 transition-transform group-hover:translate-x-1"
            />
          </ButtonLink>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-white lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile dropdown */}
      {open && (
        <div className="border-b border-white/10 bg-brand-dark/95 px-6 py-6 shadow-2xl backdrop-blur-2xl lg:hidden">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block text-base font-medium text-white/80 transition-colors hover:text-brand-green-accent"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-3 border-t border-white/10">
              <ButtonLink
                href={siteConfig.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                className="w-full text-center py-3 font-bold"
                onClick={() => setOpen(false)}
              >
                Apply for Cohort 3.0
              </ButtonLink>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
