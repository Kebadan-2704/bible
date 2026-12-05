"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X, Pause, Play } from "lucide-react";
import { universityGalleryItems, type GalleryPhoto } from "@/data/gallery";
import { cn } from "@/lib/utils";

type CategoryFilter = "All" | GalleryPhoto["category"];

const FILTER_OPTIONS: Array<{ label: string; value: CategoryFilter }> = [
  { label: "All Archives", value: "All" },
  { label: "Campus & Convocations", value: "Campus & Convocations" },
  { label: "Seminars & Sanctuary", value: "Seminars & Sanctuary" },
  { label: "Published Theological Works", value: "Published Theological Works" },
];

export function GalleryInteractiveSection() {
  const prefersReduced = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [lightboxItem, setLightboxItem] = useState<GalleryPhoto | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const stageItems = universityGalleryItems.filter((item) => item.aspect === "landscape");
  const filteredItems =
    activeCategory === "All"
      ? universityGalleryItems
      : universityGalleryItems.filter((item) => item.category === activeCategory);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, duration: 28 },
    prefersReduced
      ? []
      : [
          Autoplay({
            delay: 4200,
            stopOnInteraction: false,
            stopOnMouseEnter: true,
          }),
        ]
  );

  useEffect(() => {
    if (!lightboxItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxItem]);

  const togglePlay = () => {
    const next = !isPlaying;
    setIsPlaying(next);
    const plugin = emblaApi?.plugins()?.autoplay as
      | { play: () => void; stop: () => void }
      | undefined;
    if (plugin) {
      if (next) plugin.play();
      else plugin.stop();
    }
  };

  return (
    <div className="space-y-12 mb-16">
      {/* Auto-Scrolling Highlight Carousel Stage */}
      <div className="rounded-3xl bg-navy-950 border border-gold-400/50 p-4 sm:p-6 shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-gold-300 block">
              Featured Visual Slideshow
            </span>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-white">
              Campus, Convocations &amp; Sanctuary Highlights
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => emblaApi?.scrollPrev()}
              aria-label="Previous slide"
              className="w-10 h-10 rounded-xl bg-navy-900 hover:bg-navy-800 border border-gold-400/40 text-gold-300 flex items-center justify-center"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause carousel autoplay" : "Resume carousel autoplay"}
              className="w-10 h-10 rounded-xl bg-navy-900 hover:bg-navy-800 border border-gold-400/40 text-gold-300 flex items-center justify-center"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => emblaApi?.scrollNext()}
              aria-label="Next slide"
              className="w-10 h-10 rounded-xl bg-navy-900 hover:bg-navy-800 border border-gold-400/40 text-gold-300 flex items-center justify-center"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div ref={emblaRef} className="overflow-hidden rounded-2xl">
          <div className="flex -ml-4">
            {stageItems.map((slide) => (
              <div
                key={slide.id}
                className="pl-4 flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] min-w-0"
              >
                <button
                  type="button"
                  onClick={() => setLightboxItem(slide)}
                  className="group w-full text-left rounded-2xl overflow-hidden bg-navy-900 border border-gold-400/30 hover:border-gold-400 transition-colors"
                >
                  <div className="relative aspect-[3/2] bg-navy-950 overflow-hidden">
                    <Image
                      src={slide.src}
                      alt={slide.title}
                      fill
                      loading="eager"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 440px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-lg bg-navy-950/80 text-gold-300 flex items-center justify-center border border-gold-400/40">
                      <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="p-3.5">
                    <p className="font-serif font-bold text-sm text-white group-hover:text-gold-300 truncate">
                      {slide.title}
                    </p>
                    <p className="text-xs text-slate-300 truncate mt-0.5">{slide.caption}</p>
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Category Filter Pills with Framer Motion Shared Layout Indicator */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {FILTER_OPTIONS.map((opt) => {
          const isActive = activeCategory === opt.value;
          const count =
            opt.value === "All"
              ? universityGalleryItems.length
              : universityGalleryItems.filter((i) => i.category === opt.value).length;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => setActiveCategory(opt.value)}
              className={cn(
                "relative px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors min-h-[44px]",
                isActive
                  ? "text-navy-950"
                  : "bg-white text-navy-900 border border-slate-300 hover:border-gold-400"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="gallery-active-filter"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-xl bg-gold-500 border border-gold-400 shadow-gold"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">
                {opt.label} ({count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Interactive Filterable Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <motion.figure
            key={item.id}
            layout={!prefersReduced}
            whileHover={prefersReduced ? undefined : { y: -4 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:border-gold-400 hover:shadow-md transition-[border-color,box-shadow] duration-200 flex flex-col"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(item)}
              aria-label={`Inspect enlarged item: ${item.title}`}
              className="group relative aspect-[3/2] bg-navy-950 overflow-hidden w-full text-left focus:outline-none"
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                loading="eager"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className={cn(
                  "group-hover:scale-105 transition-transform duration-300",
                  item.aspect === "portrait" ? "object-contain p-2 bg-slate-900" : "object-cover"
                )}
              />
              <span className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-navy-950/85 text-gold-300 border border-gold-400/50 flex items-center justify-center opacity-90 group-hover:opacity-100">
                <Expand className="w-4 h-4" aria-hidden="true" />
              </span>
            </button>
            <figcaption className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-gold-800 block mb-1">
                  {item.category}
                </span>
                <h3 className="font-serif font-bold text-base text-navy-950">{item.title}</h3>
                <p className="text-xs text-slate-700 mt-1.5 leading-relaxed">{item.caption}</p>
              </div>
            </figcaption>
          </motion.figure>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            className="fixed inset-0 z-50 bg-navy-950/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={prefersReduced ? false : { scale: 0.94, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={prefersReduced ? undefined : { scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-3xl overflow-hidden bg-navy-900 border border-gold-400/60 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close photo preview"
                className="absolute top-3 right-3 z-20 w-11 h-11 rounded-full bg-navy-950/90 hover:bg-navy-900 text-gold-300 border border-gold-400/50 flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
              <div
                className={cn(
                  "relative w-full bg-navy-950",
                  lightboxItem.aspect === "portrait" ? "aspect-[3/4] max-h-[70vh] mx-auto" : "aspect-[3/2]"
                )}
              >
                <Image
                  src={lightboxItem.src}
                  alt={lightboxItem.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-contain"
                />
              </div>
              <div className="p-5 sm:p-6 bg-navy-950 border-t border-gold-500/30">
                <span className="text-xs font-bold uppercase tracking-wider text-gold-300">
                  {lightboxItem.category}
                </span>
                <h3 className="font-serif text-xl font-bold text-white mt-1">
                  {lightboxItem.title}
                </h3>
                <p className="text-sm text-slate-300 mt-1">{lightboxItem.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
