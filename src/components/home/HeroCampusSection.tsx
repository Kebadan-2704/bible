"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import {
  GraduationCap,
  ArrowRight,
  ShieldCheck,
  Download,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Images,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SacredCanvasBackdrop } from "@/components/graphics/SacredCanvasBackdrop";
import { institutionConfig } from "@/data/config";
import { cn } from "@/lib/utils";

interface HeroSlide {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
}

const HERO_CAMPUS_SLIDES: HeroSlide[] = [
  {
    src: "/images/trinity-campus.jpg",
    alt: "University of Trinity International Collegiate Gothic campus building and manicured sanctuary quadrangle",
    title: "Trinity Campus Sanctuary",
    subtitle: "Collegiate Quad & Main Auditorium",
  },
  {
    src: "/images/gallery/convocation-auditorium.jpg",
    alt: "Convocation assembly hall with faculty leaders and graduating scholars at University of Trinity International",
    title: "Convocation Assembly Hall",
    subtitle: "Clergy Commissioning & Graduates",
  },
  {
    src: "/images/gallery/sanctuary-chapel.jpg",
    alt: "Quiet sunlit chapel sanctuary and devotional nave prepared for worship and ordination services",
    title: "Sanctuary Chapel & Nave",
    subtitle: "Chapel Devotions & Holy Orders",
  },
  {
    src: "/images/gallery/seminar-teaching.jpg",
    alt: "Modular theological lecture seminar with pastors and biblical instructors in session",
    title: "Modular Lecture Seminars",
    subtitle: "Scriptural Exegesis & Praxis",
  },
  {
    src: "/images/gallery/theology-library.jpg",
    alt: "University theological reference library shelves holding commentaries, histories, and language lexicons",
    title: "Theological Archive Library",
    subtitle: "Hebrew, Greek & Historical Folios",
  },
];

interface HeroCampusSectionProps {
  degreeCount: number;
  moduleCount: number;
}

export function HeroCampusSection({ degreeCount, moduleCount }: HeroCampusSectionProps) {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, duration: 30 },
    prefersReduced
      ? []
      : [
          Autoplay({
            delay: 4800,
            stopOnInteraction: false,
            stopOnMouseEnter: true,
          }),
        ]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setActiveIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  const goToPrev = () => emblaApi?.scrollPrev();
  const goToNext = () => emblaApi?.scrollNext();

  const toggleAutoplay = () => {
    const nextState = !isPlaying;
    setIsPlaying(nextState);
    const autoplayPlugin = emblaApi?.plugins()?.autoplay as
      | { play: () => void; stop: () => void }
      | undefined;
    if (autoplayPlugin) {
      if (nextState) autoplayPlugin.play();
      else autoplayPlugin.stop();
    }
  };

  const currentSlide = HERO_CAMPUS_SLIDES[activeIndex] || HERO_CAMPUS_SLIDES[0];

  return (
    <section
      aria-label="University of Trinity International Campus & Vision"
      className="relative bg-[#FAF7F0] text-navy-950 overflow-hidden lg:min-h-[540px] xl:min-h-[565px] 2xl:min-h-[640px] flex flex-col lg:justify-center"
    >
      {/* Unified Auto-Scrolling Multi-Photo College Background (Mobile banner -> Full-Bleed Desktop Backdrop) */}
      <div className="relative h-56 sm:h-72 w-full lg:absolute lg:inset-0 lg:h-full overflow-hidden border-b-2 border-gold-400/70 lg:border-b-0 bg-[#182949]">
        <div ref={emblaRef} className="overflow-hidden w-full h-full">
          <div className="flex w-full h-full">
            {HERO_CAMPUS_SLIDES.map((slide, idx) => (
              <div
                key={slide.src}
                className="relative flex-[0_0_100%] h-full min-w-0 overflow-hidden"
              >
                <motion.div
                  animate={
                    prefersReduced
                      ? undefined
                      : activeIndex === idx
                      ? { scale: 1.04 }
                      : { scale: 1 }
                  }
                  transition={{ duration: 6, ease: "easeOut" }}
                  className="w-full h-full relative"
                >
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    priority={idx === 0}
                    loading={idx === 0 ? undefined : "eager"}
                    quality={idx === 0 ? 82 : 75}
                    sizes="(max-width: 768px) 100vw, (max-width: 1440px) 1440px, 1920px"
                    className="object-cover object-center lg:object-[70%_center] brightness-[1.03] contrast-[1.04] pointer-events-none select-none"
                  />
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Bottom Caption Overlay */}
        <div
          className="lg:hidden absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/15 to-transparent pointer-events-none"
          aria-hidden="true"
        />
        <div className="lg:hidden absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
          <div className="px-3 py-1.5 rounded-lg bg-navy-950/95 backdrop-blur-sm border border-gold-400/50 text-white min-w-0">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-gold-300">
              Campus View {activeIndex + 1} / {HERO_CAMPUS_SLIDES.length}
            </span>
            <span className="block font-serif text-xs font-bold truncate">
              {currentSlide.title}
            </span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous campus scene"
              className="w-9 h-9 rounded-lg bg-navy-950/95 text-gold-300 border border-gold-400/50 flex items-center justify-center hover:bg-navy-900"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Next campus scene"
              className="w-9 h-9 rounded-lg bg-navy-950/95 text-gold-300 border border-gold-400/50 flex items-center justify-center hover:bg-navy-900"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Desktop Sunlit Ivory Editorial Contrast Veil (keeps college campus rich & clearly visible behind) */}
        <div
          className="hidden lg:block absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(100deg, rgba(250, 247, 240, 0.95) 0%, rgba(250, 247, 240, 0.90) 36%, rgba(250, 247, 240, 0.62) 48%, rgba(250, 247, 240, 0.14) 61%, rgba(11, 31, 75, 0.14) 100%)",
          }}
          aria-hidden="true"
        />

        {/* Animated HTML5 Canvas Gold Dust & Sacred Architecture Halos */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none opacity-85" aria-hidden="true">
          <SacredCanvasBackdrop variant="hero-gold" />
        </div>

        <div
          className="hidden lg:block absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#061026]/55 via-[#061026]/20 to-transparent pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {/* HERO FOREGROUND EDITORIAL CANVAS & INTERACTIVE CONTROLS */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20 py-6 sm:py-8 xl:py-9 2xl:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-end">
          {/* Left Editorial Stage (Strict Contrast Zone) */}
          <div className="lg:col-span-7 2xl:col-span-6 text-center lg:text-left flex flex-col items-center lg:items-start tiu-hero-stagger">
            <div className="flex flex-col items-center lg:items-start mb-3.5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-navy-950 border border-gold-400/70 text-gold-300 text-xs sm:text-[13px] font-bold uppercase tracking-widest shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" aria-hidden="true" />
                <span>{institutionConfig.diocesanAffiliation}</span>
              </span>
              <span className="text-xs sm:text-sm text-slate-800 mt-1.5 font-semibold">
                {institutionConfig.subheading}
              </span>
            </div>

            <h1 className="font-serif text-[26px] sm:text-4xl lg:text-[44px] xl:text-[50px] 2xl:text-[60px] font-extrabold tracking-tight text-navy-950 leading-[1.22] sm:leading-[1.18] lg:leading-[1.16]">
              {institutionConfig.institutionName}
            </h1>

            <div className="w-24 h-1 bg-gold-500 rounded-full my-3.5" aria-hidden="true" />

            <p className="text-lg sm:text-xl 2xl:text-2xl text-gold-800 font-serif italic font-semibold max-w-2xl">
              &ldquo;{institutionConfig.tagline}&rdquo;
            </p>

            <p className="mt-2.5 text-sm sm:text-base 2xl:text-lg text-slate-800 max-w-2xl leading-relaxed font-medium">
              Empowering called ministers, pastors, and theological scholars with faithful doctrinal
              instruction, biblical languages (Hebrew, Aramaic &amp; Koine Greek), and ecclesiastical
              ordination from B.Th. to Ph.D.
            </p>

            {/* High-Contrast Conversion Actions */}
            <div className="mt-6 flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3.5 w-full sm:w-auto">
              <Button
                href="/academics"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto shadow-lg"
                icon={<GraduationCap className="w-5 h-5 text-gold-300" />}
              >
                Explore Programmes
              </Button>
              <Button
                href="/admissions#apply"
                variant="gold"
                size="lg"
                className="w-full sm:w-auto"
                icon={<ArrowRight className="w-5 h-5" />}
              >
                Apply Now
              </Button>
              <a
                href="/trinity-programme-overview.pdf"
                download="University-of-Trinity-International-Programme-Overview.pdf"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold text-navy-950 hover:text-gold-800 underline decoration-gold-600/70 min-h-[44px]"
              >
                <Download className="w-4 h-4 text-gold-700 shrink-0" aria-hidden="true" />
                <span>Overview PDF</span>
              </a>
            </div>

            {/* Statutory Trust & Headquarters Bar */}
            <div className="mt-5 pt-3.5 border-t border-gold-500/40 w-full flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1.5 text-xs sm:text-sm text-slate-800 font-semibold">
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <ShieldCheck className="w-4 h-4 text-gold-700 shrink-0" aria-hidden="true" />
                <span>Regd. Indian Trusts Act, 1882</span>
              </span>
              <span className="text-gold-700" aria-hidden="true">
                •
              </span>
              <span className="whitespace-nowrap">
                TN:{" "}
                <strong className="text-navy-950">
                  {institutionConfig.registrations.tamilNadu.number}
                </strong>
              </span>
              <span className="text-gold-700" aria-hidden="true">
                •
              </span>
              <span className="whitespace-nowrap">
                KA:{" "}
                <strong className="text-navy-950">
                  {institutionConfig.registrations.karnataka.number}
                </strong>
              </span>
              <span className="text-gold-700" aria-hidden="true">
                •
              </span>
              <span className="whitespace-nowrap">
                HQ: <strong className="text-navy-950">YGM – Bangalore</strong>
              </span>
            </div>
          </div>

          {/* Right Live Campus Scene Controller + Curriculum Spotlight Stack */}
          <div className="hidden lg:flex lg:col-span-5 2xl:col-span-6 flex-col items-end justify-end gap-3.5">
            {/* Live Auto-Scrolling Campus Background Controls */}
            <div className="bg-navy-950/95 backdrop-blur-md border border-gold-400/60 rounded-2xl p-3 shadow-2xl flex items-center gap-3 max-w-[430px] w-full">
              <div className="relative w-14 h-11 rounded-lg overflow-hidden border border-gold-400/50 shrink-0 bg-navy-900">
                <Image
                  src={currentSlide.src}
                  alt={currentSlide.title}
                  fill
                  loading="eager"
                  quality={70}
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-gold-300 flex items-center gap-1.5">
                  <Images className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    Campus View {activeIndex + 1}/{HERO_CAMPUS_SLIDES.length}
                  </span>
                </span>
                <p className="font-serif text-sm font-bold text-white truncate">
                  {currentSlide.title}
                </p>
                <p className="text-[11px] text-slate-300 truncate">{currentSlide.subtitle}</p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={goToPrev}
                  aria-label="Previous campus background photo"
                  className="w-9 h-9 rounded-lg bg-navy-900 hover:bg-navy-800 border border-gold-500/40 text-gold-300 flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={toggleAutoplay}
                  aria-label={isPlaying ? "Pause background slideshow" : "Play background slideshow"}
                  className="w-9 h-9 rounded-lg bg-navy-900 hover:bg-navy-800 border border-gold-500/40 text-gold-300 flex items-center justify-center transition-colors"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={goToNext}
                  aria-label="Next campus background photo"
                  className="w-9 h-9 rounded-lg bg-navy-900 hover:bg-navy-800 border border-gold-500/40 text-gold-300 flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Curriculum Spotlight Card */}
            <Link
              href="/curriculum"
              className="group max-w-[430px] w-full bg-white/95 hover:bg-white backdrop-blur-md border border-gold-400/80 hover:border-gold-500 rounded-2xl p-4 shadow-2xl transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 flex items-center gap-4"
            >
              <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-gold-400/60 bg-navy-950">
                <Image
                  src="/images/scriptural-languages.jpg"
                  alt="Ancient parchment scrolls and biblical language manuscripts"
                  fill
                  loading="eager"
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <span className="text-xs font-bold tracking-tight text-gold-800 block">
                  Scripture &amp; Ministry Core
                </span>
                <span className="font-serif text-base font-bold text-navy-950 group-hover:text-gold-800 block leading-snug mt-0.5">
                  {degreeCount} Degrees &amp; {moduleCount} Core Modules
                </span>
                <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-slate-700 mt-1">
                  <span>Hebrew, Aramaic &amp; Greek</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 text-gold-700 group-hover:translate-x-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
