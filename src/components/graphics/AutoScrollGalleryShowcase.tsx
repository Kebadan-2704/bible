"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Expand,
  X,
  ArrowRight,
  Camera,
} from "lucide-react";
import { universityGalleryItems, type GalleryPhoto } from "@/data/gallery";
import { SacredCanvasBackdrop } from "@/components/graphics/SacredCanvasBackdrop";
import { cn } from "@/lib/utils";

const STAGE_PHOTOS = universityGalleryItems.filter((item) => item.aspect === "landscape");
const RIBBON_TOP = universityGalleryItems.slice(0, 7);
const RIBBON_BOTTOM = universityGalleryItems.slice(7, 14);

export function AutoScrollGalleryShowcase() {
  const prefersReduced = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isAutoPaused, setIsAutoPaused] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<GalleryPhoto | null>(null);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start", duration: 30 },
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

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  // Escape closes Lightbox
  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxItem]);

  const togglePlay = () => {
    const nextPaused = !isAutoPaused;
    setIsAutoPaused(nextPaused);
    const plugin = emblaApi?.plugins()?.autoplay as
      | { play: () => void; stop: () => void }
      | undefined;
    if (plugin) {
      if (nextPaused) plugin.stop();
      else plugin.play();
    }
  };

  const activePhoto = STAGE_PHOTOS[selectedIndex] || STAGE_PHOTOS[0];

  return (
    <section
      aria-label="Campus Life, Convocations and Publications Showcase"
      className="relative py-16 sm:py-20 bg-navy-950 text-white border-y border-gold-500/40 overflow-hidden"
    >
      {/* Animated Constellation & Sanctuary Light Canvas */}
      <div className="absolute inset-0 pointer-events-none opacity-65" aria-hidden="true">
        <SacredCanvasBackdrop variant="constellation" />
      </div>

      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
        {/* Header Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/15 border border-gold-400/50 text-gold-300 text-xs font-bold uppercase tracking-wider mb-3">
              <Camera className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Campus Panorama &amp; Convocation Life</span>
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-white">
              Campus, Convocations &amp; Living Legacy
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-2xl leading-relaxed">
              Experience moments from our solemn convocations, modular lecture halls, devotional sanctuary, library archives, and theological publications.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={togglePlay}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 border border-gold-400/50 text-xs font-bold uppercase tracking-wider text-gold-300 min-h-[44px] transition-colors"
            >
              {isAutoPaused ? (
                <>
                  <Play className="w-4 h-4" aria-hidden="true" />
                  <span>Resume Auto-Scroll</span>
                </>
              ) : (
                <>
                  <Pause className="w-4 h-4" aria-hidden="true" />
                  <span>Pause Auto-Scroll</span>
                </>
              )}
            </button>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-sans font-extrabold text-xs uppercase tracking-wider shadow-gold min-h-[44px] transition-colors"
            >
              <span>Full Photo Archive</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Embla Featured Auto-Scrolling Stage Carousel */}
        <div className="rounded-3xl border border-gold-400/50 bg-navy-950/95 backdrop-blur-md p-3 sm:p-5 shadow-2xl mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-8 relative rounded-2xl overflow-hidden bg-navy-950 border border-gold-400/30">
              <div ref={emblaRef} className="overflow-hidden w-full">
                <div className="flex">
                  {STAGE_PHOTOS.map((photo) => (
                    <div
                      key={photo.id}
                      className="relative flex-[0_0_100%] min-w-0 aspect-[3/2] sm:aspect-[16/10]"
                    >
                      <Image
                        src={photo.src}
                        alt={photo.title}
                        fill
                        loading="eager"
                        quality={75}
                        sizes="(max-width: 1024px) 100vw, 880px"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="absolute top-3 right-3 flex items-center gap-2 z-10">
                <button
                  type="button"
                  onClick={() => setLightboxItem(activePhoto)}
                  aria-label={`Inspect enlarged photo: ${activePhoto.title}`}
                  className="w-10 h-10 rounded-xl bg-navy-950/85 hover:bg-navy-900 text-gold-300 border border-gold-400/50 flex items-center justify-center shadow-lg transition-colors"
                >
                  <Expand className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col justify-between gap-4 p-2 sm:p-3">
              <div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-gold-500/20 text-gold-300 border border-gold-400/40 mb-3">
                  {activePhoto.category} ({selectedIndex + 1}/{STAGE_PHOTOS.length})
                </span>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePhoto.id}
                    initial={prefersReduced ? false : { y: 8 }}
                    animate={{ y: 0 }}
                    exit={prefersReduced ? undefined : { y: -6 }}
                    transition={{ duration: 0.25 }}
                  >
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-white leading-snug">
                      {activePhoto.title}
                    </h3>
                    <p className="text-sm text-slate-300 mt-2.5 leading-relaxed">
                      {activePhoto.caption}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Controls + Mini Selectable Filmstrip */}
              <div className="space-y-4">
                <div className="grid grid-cols-5 gap-2">
                  {STAGE_PHOTOS.slice(0, 5).map((thumb, idx) => (
                    <button
                      key={thumb.id}
                      type="button"
                      onClick={() => emblaApi?.scrollTo(idx)}
                      aria-label={`View ${thumb.title}`}
                      className={cn(
                        "relative aspect-[3/2] rounded-lg overflow-hidden border-2 min-h-[36px] transition-[border-color,transform] duration-150",
                        selectedIndex === idx
                          ? "border-gold-400 scale-[1.03] shadow-gold"
                          : "border-navy-700 opacity-75 hover:opacity-100"
                      )}
                    >
                      <Image
                        src={thumb.src}
                        alt={thumb.title}
                        fill
                        loading="eager"
                        quality={65}
                        sizes="100px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-navy-800">
                  <button
                    type="button"
                    onClick={() => emblaApi?.scrollPrev()}
                    aria-label="Previous gallery highlight"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-navy-800 hover:bg-navy-700 text-xs font-bold text-white border border-navy-700 min-h-[40px]"
                  >
                    <ChevronLeft className="w-4 h-4 text-gold-300" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxItem(activePhoto)}
                    className="text-xs font-bold text-gold-300 hover:text-white underline underline-offset-4 px-2 py-2 min-h-[40px]"
                  >
                    Enlarge Photo
                  </button>
                  <button
                    type="button"
                    onClick={() => emblaApi?.scrollNext()}
                    aria-label="Next gallery highlight"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-navy-800 hover:bg-navy-700 text-xs font-bold text-white border border-navy-700 min-h-[40px]"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4 text-gold-300" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dual Counter-Scrolling Multi-Photo Marquee Ribbons */}
        <div
          className={cn(
            "space-y-4 overflow-hidden select-none",
            isAutoPaused && "tiu-marquee-paused"
          )}
        >
          {/* Row 1: Leftward Continuous Smooth Auto-Scroll */}
          <div className="tiu-marquee-container overflow-hidden py-1">
            <div className="tiu-marquee-track gap-4">
              {[...RIBBON_TOP, ...RIBBON_TOP].map((item, idx) => (
                <button
                  key={`${item.id}-top-${idx}`}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  aria-label={`Open ${item.title}`}
                  className="group shrink-0 w-56 sm:w-64 rounded-xl overflow-hidden bg-navy-900 border border-navy-700 hover:border-gold-400 transition-colors text-left"
                >
                  <div className="relative aspect-[3/2] w-full overflow-hidden bg-navy-950">
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      loading="eager"
                      quality={70}
                      sizes="256px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="px-3 py-2.5">
                    <p className="font-serif text-xs font-bold text-white group-hover:text-gold-300 truncate">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-slate-300 truncate">{item.category}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Row 2: Rightward Counter-Scrolling Smooth Auto-Scroll */}
          <div className="tiu-marquee-container overflow-hidden py-1">
            <div className="tiu-marquee-track tiu-marquee-track-reverse gap-4">
              {[...RIBBON_BOTTOM, ...RIBBON_BOTTOM].map((item, idx) => (
                <button
                  key={`${item.id}-bot-${idx}`}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  aria-label={`Open ${item.title}`}
                  className="group shrink-0 w-52 sm:w-60 rounded-xl overflow-hidden bg-navy-900 border border-navy-700 hover:border-gold-400 transition-colors text-left"
                >
                  <div className="relative aspect-[3/2] w-full overflow-hidden bg-navy-950">
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      loading="eager"
                      quality={70}
                      sizes="240px"
                      className={cn(
                        "group-hover:scale-105 transition-transform duration-300",
                        item.aspect === "portrait" ? "object-contain p-1.5 bg-[#071535]" : "object-cover"
                      )}
                    />
                  </div>
                  <div className="px-3 py-2.5">
                    <p className="font-serif text-xs font-bold text-white group-hover:text-gold-300 truncate">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-slate-300 truncate">{item.category}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Animated Lightbox Modal */}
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
                aria-label="Close photo lightbox"
                className="absolute top-3 right-3 z-20 w-11 h-11 rounded-full bg-navy-950/90 hover:bg-navy-900 text-gold-300 border border-gold-400/50 flex items-center justify-center shadow-lg"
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
    </section>
  );
}
