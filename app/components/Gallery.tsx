"use client";

import { useEffect, useRef, useState } from "react";

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  span: string; // Tailwind grid span classes
}

const galleryImages: GalleryImage[] = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80",
    alt: "A perfectly brewed latte with intricate art on top",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
    alt: "Cozy café corner with warm lighting and rustic decor",
    span: "",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&q=80",
    alt: "Freshly baked pastries displayed on a wooden board",
    span: "",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1504630083234-14187a9df0f5?w=600&q=80",
    alt: "Steaming chai in a clay kulhad with spices",
    span: "",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80",
    alt: "Friends laughing over coffee at a sunlit table",
    span: "md:col-span-2",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=600&q=80",
    alt: "Beautiful café interior with hanging plants and Edison bulbs",
    span: "",
  },
];

export default function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#FFF8F0] overflow-hidden"
    >
      {/* Subtle background accent */}
      <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full bg-[#FFCCBC]/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-[#FFE0B2]/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-sm font-semibold tracking-widest uppercase text-[#BF360C] mb-3">
            Our Space
          </span>

          <h2 className="font-[var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl font-bold text-[#3E2723] leading-tight">
            A Glimpse Into Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#BF360C] via-[#E64A19] to-[#FF8A65]">
              Cozy World
            </span>
          </h2>

          {/* Decorative divider */}
          <div className="flex items-center justify-center gap-3 mt-5">
            <span className="block w-12 h-px bg-gradient-to-r from-transparent to-[#FFAB91]" />
            <span className="text-[#FFAB91] text-lg">✦</span>
            <span className="block w-12 h-px bg-gradient-to-l from-transparent to-[#FFAB91]" />
          </div>

          <p className="mt-5 text-[#5D4037] text-base sm:text-lg max-w-xl mx-auto leading-relaxed font-light">
            Warm lights, aromatic brews, and moments worth cherishing — take a
            peek at the Chai Pe Chal experience.
          </p>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[240px] sm:auto-rows-[280px]">
          {galleryImages.map((img, index) => (
            <div
              key={img.id}
              className={`group relative overflow-hidden rounded-2xl shadow-md shadow-[#3E2723]/5 cursor-pointer ${img.span}`}
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(32px)",
                transition: `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`,
              }}
            >
              {/* Image */}
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#3E2723]/70 via-[#3E2723]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 ease-out" />

              {/* Caption on hover */}
              <div className="absolute inset-x-0 bottom-0 p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400 ease-out">
                <p className="text-white text-sm font-medium drop-shadow-lg line-clamp-2">
                  {img.alt}
                </p>
              </div>

              {/* Corner accent */}
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                  />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
