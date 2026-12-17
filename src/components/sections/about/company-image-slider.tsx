"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const companyImages = [
  {
    src: "/images/about/site-inspection-delegation.jpg",
    alt: "S.N Group leadership and military engineering delegation at a site inspection",
  },
  {
    src: "/images/about/military-site-inspection.jpg",
    alt: "S.N Group team reviewing a military construction site",
  },
  {
    src: "/images/site-inspection-team.jpg",
    alt: "S.N Group engineering team at a project site",
  },
  {
    src: "/images/hero-modern-institutional-building-hd.jpg",
    alt: "Modern institutional building delivered by S.N Group",
  },
  {
    src: "/images/gallery/overhauling-hangar-216-mro.webp",
    alt: "Aircraft maintenance hangar built for the 216 MRO Unit",
  },
] as const;

export function CompanyImageSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % companyImages.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div
      aria-label="S.N Group photos"
      aria-roledescription="carousel"
      className="group relative aspect-4/3 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-[0_20px_60px_rgba(15,23,42,0.11)] sm:aspect-16/11 lg:aspect-auto lg:min-h-128"
      role="group"
    >
      {companyImages.map((image, index) => (
        <div
          aria-hidden={index !== activeIndex}
          className={cn(
            "absolute inset-0 transition-opacity duration-700",
            index === activeIndex ? "opacity-100" : "opacity-0",
          )}
          key={image.src}
        >
          <Image
            alt={image.alt}
            className="object-cover object-[center_30%] transition-transform duration-700 group-hover:scale-105"
            fill
            preload={index === 0}
            sizes="(min-width: 1024px) 47vw, 100vw"
            src={image.src}
          />
        </div>
      ))}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white/95 via-white/15 to-transparent" />
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 bg-gradient-to-r from-white/95 to-white/80 p-4 text-ink backdrop-blur-sm sm:p-5 lg:p-6">
        <p className="display-type max-w-xl text-sm font-extrabold leading-snug tracking-tight sm:text-lg lg:text-2xl">
          Built on integrity, quality, reliability, and long-term relationships.
        </p>
        <span className="shrink-0 text-xs font-bold tabular-nums text-cobalt">
          {String(activeIndex + 1).padStart(2, "0")} / {String(companyImages.length).padStart(2, "0")}
        </span>
      </div>
      <div aria-label="Choose photo" className="absolute bottom-20 left-4 flex gap-2 sm:bottom-24 sm:left-5 lg:bottom-28 lg:left-6" role="group">
        {companyImages.map((image, index) => (
          <button
            aria-label={`Show photo ${index + 1}`}
            aria-pressed={activeIndex === index}
            className={cn(
              "h-2 rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt",
              activeIndex === index ? "w-7 bg-cobalt" : "w-2 bg-white/80 hover:bg-white",
            )}
            key={image.src}
            onClick={() => setActiveIndex(index)}
            type="button"
          />
        ))}
      </div>
    </div>
  );
}
