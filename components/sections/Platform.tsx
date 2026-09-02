"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { platformContent } from "@/lib/constants";
import { ButtonLink } from "@/components/ui/Button";

export function Platform() {
  const [activeTab, setActiveTab] = useState(0);
  const current = platformContent.tabs[activeTab];

  return (
    <section id="platform" className="relative section-padding bg-brand-midnight text-white overflow-hidden">
      {/* Background glow */}
      <div className="pointer-events-none absolute top-1/2 -left-40 h-[500px] w-[500px] rounded-full bg-brand-green/10 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-brand-cyan/10 blur-[140px]" />

      <div className="container-max relative">
        {/* Centered Heading (Image 2 style) */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-cyan/40 bg-brand-cyan/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-cyan backdrop-blur-md">
            {platformContent.eyebrow}
          </div>

          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {platformContent.title}
          </h2>

          <p className="mt-4 text-balance text-base leading-relaxed text-gray-300 sm:text-lg">
            {platformContent.subtitle}
          </p>

          {/* Twin CTAs (Image 2 style) */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <ButtonLink
              href="#apply"
              variant="cyan"
              className="group px-7 py-3.5 text-sm font-bold shadow-glow-cyan"
            >
              <ArrowRight
                size={16}
                className="mr-2 transition-transform group-hover:-translate-x-1"
              />
              Explore Mentoring
            </ButtonLink>
            <ButtonLink
              href="#themes"
              variant="outline-light"
              className="px-7 py-3.5 text-sm font-semibold"
            >
              Explore Curriculum
            </ButtonLink>
          </div>
        </div>

        {/* Tab Navigation Controls */}
        <div className="mt-14 flex flex-wrap justify-center gap-3">
          {platformContent.tabs.map((tab, idx) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(idx)}
              className={`flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 ${
                activeTab === idx
                  ? "border border-brand-green/50 bg-brand-green/20 text-white shadow-glow"
                  : "border border-white/10 bg-white/5 text-gray-400 hover:border-white/20 hover:text-white"
              }`}
            >
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content Display */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-brand-cardDark/80 p-6 shadow-2xl backdrop-blur-xl sm:p-10 lg:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Info */}
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-block rounded-full bg-brand-green/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-green-accent">
                {current.badge}
              </span>

              <h3 className="text-2xl font-bold text-white sm:text-3xl">
                {current.title}
              </h3>

              <p className="text-base leading-relaxed text-gray-300">
                {current.description}
              </p>

              <ul className="space-y-3 pt-2">
                {current.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-green/20 text-brand-green-accent">
                      <CheckCircle2 size={14} />
                    </div>
                    <span className="text-sm leading-relaxed text-gray-200">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="pt-4">
                <ButtonLink
                  href="#apply"
                  variant="primary"
                  className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider"
                >
                  Join This Track
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </ButtonLink>
              </div>
            </div>

            {/* Right Image */}
            <div className="lg:col-span-6">
              <div className="relative h-72 sm:h-96 w-full overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
                <Image
                  src={current.image}
                  alt={current.title}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl border border-white/10 bg-brand-dark/80 p-3 backdrop-blur-md">
                  <span className="text-xs font-semibold text-white">
                    {current.badge} &bull; Cohort 3.0
                  </span>
                  <span className="text-[10px] uppercase font-bold text-brand-green-accent">
                    Active Enrollment
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
