import React from "react";
import Link from "next/link";
import Image from "next/image";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { LText } from "@/components/ui/LocalizedText";
import { HeroCampusSection } from "@/components/home/HeroCampusSection";
import { StatsStrip } from "@/components/home/StatsStrip";
import { AffiliationsStrip } from "@/components/home/AffiliationsStrip";
import { AutoScrollGalleryShowcase } from "@/components/graphics/AutoScrollGalleryShowcase";
import { SacredCanvasBackdrop } from "@/components/graphics/SacredCanvasBackdrop";
import { EditorialReveal, GsapStaggerGrid } from "@/components/motion/MotionPrimitives";
import { institutionConfig } from "@/data/config";
import { allDegreesOffered, ordinanceCourses, schoolsAndDivisions } from "@/data/academics";
import { biblicalMinistryModules } from "@/data/curriculum";
import { buildDegreeEnquiryHref } from "@/data/enrolmentOptions";
import { governingCouncil } from "@/data/governance";
import { administrativeCentres } from "@/data/centres";
import {
  GraduationCap,
  BookOpen,
  ArrowRight,
  MapPin,
  Users,
  CheckCircle,
  Printer,
  Download,
  ScrollText,
} from "lucide-react";

export default function HomePage() {
  const featuredModules = biblicalMinistryModules.slice(0, 3);
  const featuredDegrees = allDegreesOffered.slice(0, 6);
  const hqCentre =
    administrativeCentres.find((c) => c.isHeadquarters) || administrativeCentres[0];

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. AUTO-SCROLLING MULTI-PHOTO COLLEGE CAMPUS HERO */}
      <HeroCampusSection
        degreeCount={allDegreesOffered.length}
        moduleCount={biblicalMinistryModules.length}
      />

      {/* 2. AUTHORITY STATS STRIP */}
      <StatsStrip />

      {/* 3. THEOLOGICAL FOUNDATION & SPLIT VISUAL ACADEMIC SCHOOLS */}
      <section className="py-16 sm:py-20 bg-ivory">
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-100 border border-gold-400 text-gold-900 text-xs font-bold uppercase tracking-wider">
                <span>Theological Foundation</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl xl:text-[42px] font-bold text-navy-950 leading-tight">
                Rooted in Scripture, Dedicated to Kingdom Ministry
              </h2>
              <p className="text-slate-700 text-base sm:text-lg leading-relaxed max-w-2xl">
                <LText
                  en="University of Trinity International is committed to Biblical truth, academic excellence, and Kingdom service. Legally constituted under the Christian Legal Rites and Traditions, our programmes prepare servant leaders for ministerial ordinations, pastoral chaplaincy, and biblical exegesis."
                  ta="யுனிவர்சிட்டி ஆஃப் டிரினிட்டி இன்டர்நேஷனல் வேதாகம சத்தியம், கல்வித் தரம் மற்றும் திருச்சபை சேவைக்கு அர்ப்பணிக்கப்பட்டுள்ளது."
                />
              </p>
              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-gold-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-sm text-slate-800">
                    <strong className="text-navy-950 font-bold">Ecclesiastical Integrity:</strong>{" "}
                    Structured under the Christian Legal Rites and Traditions for ministerial excellence.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-gold-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-sm text-slate-800">
                    <strong className="text-navy-950 font-bold">Modular &amp; Multi-Centre:</strong>{" "}
                    Headquartered at YGM – Bangalore with {administrativeCentres.length} centres across India, Malaysia, and Georgia (USA).
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-gold-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-sm text-slate-800">
                    <strong className="text-navy-950 font-bold">Original Languages:</strong>{" "}
                    Exegetical instruction in Biblical Hebrew, Aramaic, and Koine Greek.
                  </p>
                </div>
              </div>
              <div className="pt-4">
                <Button href="/about" variant="primary" icon={<ArrowRight className="w-4 h-4" />}>
                  Learn More About Our Heritage
                </Button>
              </div>
            </div>

            {/* School / Division Visual Cards */}
            <div className="lg:col-span-6 space-y-5">
              {schoolsAndDivisions.map((division) => {
                const isBiblicalStudies = division.id === "school-of-biblical-studies";
                const divisionImg = isBiblicalStudies
                  ? "/images/scriptural-languages.jpg"
                  : "/images/gallery/seminar-teaching.jpg";
                const divisionAlt = isBiblicalStudies
                  ? "Parchment scrolls, calligraphy pen, and ancient biblical study manuscripts"
                  : "Seminary faculty leading live theological lecture and ministerial training for Church Ministry Education";
                return (
                  <div
                    key={division.id}
                    className="rounded-2xl bg-white border border-slate-300 shadow-card hover:border-gold-400 hover:shadow-hover transition-[border-color,box-shadow] duration-200 overflow-hidden"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-12">
                      <div className="sm:col-span-5 relative aspect-[3/2] sm:aspect-auto bg-navy-950">
                        <Image
                          src={divisionImg}
                          alt={divisionAlt}
                          width={1200}
                          height={800}
                          sizes="(max-width: 640px) 100vw, 240px"
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between mb-2.5">
                            <span className="text-xs font-bold uppercase tracking-wider text-gold-900 bg-gold-100 px-2.5 py-1 rounded-full border border-gold-300">
                              {division.badge}
                            </span>
                            <BookOpen className="w-4 h-4 text-navy-800" aria-hidden="true" />
                          </div>
                          <h3 className="font-serif text-lg sm:text-xl font-bold text-navy-950">
                            {division.name}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-700 mt-1.5 leading-relaxed">
                            {division.description}
                          </p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-slate-100">
                          <Link
                            href="/academics#schools"
                            className="text-xs font-bold font-sans text-navy-900 hover:text-gold-800 inline-flex items-center gap-1 min-h-[36px] px-1 rounded"
                          >
                            <span>Explore Curricula</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. DEGREES & ORDINANCE TRACKS SECTION */}
      <section className="py-16 sm:py-20 bg-white border-y border-slate-200">
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
          <SectionHeader
            badge="Ecclesiastical Qualifications"
            title="Degrees & Ministerial Programmes"
            subtitle="Conferred under the Christian Legal Rites and Traditions across Bachelor's, Master's, Doctoral, and Ordinance pathways."
          />

          <GsapStaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredDegrees.map((deg) => (
              <div key={deg.code} data-stagger-item className="flex">
                <Card borderGold className="w-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="navy">{deg.level}</Badge>
                    <span className="text-xs font-bold text-gold-800">{deg.duration}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-navy-950">{deg.code}</h3>
                  <p className="text-xs font-bold text-gold-800 uppercase tracking-wider mb-2">
                    {deg.title}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {deg.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href="/academics"
                    className="text-xs font-bold font-sans text-navy-900 hover:text-gold-800 inline-flex items-center gap-1 min-h-[36px] px-1 rounded"
                  >
                    <span>View Syllabus</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href={buildDegreeEnquiryHref(deg.code)}
                    className="text-xs font-bold text-gold-800 hover:text-gold-950 min-h-[36px] px-2 inline-flex items-center rounded"
                  >
                    Enrol →
                  </Link>
                </div>
                </Card>
              </div>
            ))}
          </GsapStaggerGrid>

          {/* Dedicated Ordinance Tracks Callout Ribbon */}
          <div className="mt-10 rounded-2xl bg-navy-950 text-white border border-gold-400/50 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-md">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gold-300">
                <ScrollText className="w-4 h-4 text-gold-400 shrink-0" aria-hidden="true" />
                <span>Holy Orders &amp; Ministerial Commissioning</span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
                {ordinanceCourses.length} Ecclesiastical Ordinance Tracks
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                Structured preparation for{" "}
                <strong className="text-gold-300">
                  {ordinanceCourses.map((o) => o.title.replace(" Track", "")).join(" • ")}
                </strong>{" "}
                ordained service under Council oversight.
              </p>
            </div>
            <Button
              href="/academics"
              variant="gold"
              className="shrink-0"
              icon={<GraduationCap className="w-4 h-4" />}
            >
              View All {allDegreesOffered.length} Degrees &amp; Ordinance Tracks
            </Button>
          </div>
        </div>
      </section>

      {/* 5. FEATURED CURRICULUM MODULES */}
      <section className="py-16 sm:py-20 bg-ivory">
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
          <SectionHeader
            badge="Biblical Ministry Studies"
            title="Curriculum & Course Highlights"
            subtitle="Core theological progression across biblical exegesis, world religions, ethics, counselling, doctrines, and biblical theologies."
          />

          <GsapStaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredModules.map((mod) => (
              <div
                key={mod.id}
                data-stagger-item
                className="bg-white rounded-2xl p-6 border border-slate-300 hover:border-gold-400 shadow-card hover:shadow-hover md:hover:-translate-y-0.5 transition-[border-color,box-shadow,transform] duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span
                      className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border whitespace-nowrap ${mod.badgeBg}`}
                    >
                      Module {mod.id}
                    </span>
                    <span className="text-xs text-slate-800 font-bold">{mod.shortTitle}</span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-navy-950 mb-2">{mod.title}</h3>

                  <p className="text-xs sm:text-sm text-slate-700 mb-4 leading-relaxed">
                    {mod.description}
                  </p>

                  <div className="space-y-1.5 pt-2 border-t border-slate-100">
                    <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
                      Included Topics:
                    </span>
                    <ul className="text-xs text-slate-800 font-medium space-y-1.5">
                      {mod.topics.map((topic, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-gold-700 shrink-0 mt-1.5"
                            aria-hidden="true"
                          />
                          <span>{topic.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <Link
                    href={`/curriculum#module-${mod.id}`}
                    className="text-xs font-bold font-sans text-navy-900 hover:text-gold-800 inline-flex items-center gap-1 min-h-[36px] px-1 rounded"
                  >
                    <span>Inspect Module Topics</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </GsapStaggerGrid>

          <div className="mt-10 text-center">
            <Button href="/curriculum" variant="gold" icon={<BookOpen className="w-4 h-4" />}>
              Explore Full 7-Module Curriculum Details
            </Button>
          </div>
        </div>
      </section>

      {/* 5B. INTERACTIVE CAMPUS PANORAMA & AUTO-SCROLLING CONVOCATION MARQUEE */}
      <AutoScrollGalleryShowcase />

      {/* 6. PILLARS OF STUDY & EDITORIAL GALLERY */}
      <section className="py-12 sm:py-16 bg-slate-50 border-t border-slate-200">
        <EditorialReveal className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-800 block mb-1">
              Visualising Our Calling
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-950">
              Pillars of Study &amp; Ministerial Formation
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                href: "/about",
                src: "/images/trinity-campus.jpg",
                alt: "University of Trinity International classical stone campus architecture and manicured lawn",
                title: "Trinity Campus & Heritage",
                sub: "Christian Legal Rites & Traditions",
              },
              {
                href: "/academics/ancient-languages",
                src: "/images/scriptural-languages.jpg",
                alt: "Rolled parchment scrolls, brass loupe, and calligraphy stylus for biblical languages",
                title: "Biblical Languages",
                sub: "Hebrew, Aramaic & Koine Greek",
              },
              {
                href: "/curriculum",
                src: "/images/ministry-modules.jpg",
                alt: "Seven classic leather-bound theology volumes beneath a brass study lamp",
                title: "7 Ministry Modules",
                sub: "Doctrines, Ethics & Counselling",
              },
              {
                href: "/doctoral",
                src: "/images/doctoral-research.jpg",
                alt: "Clothbound doctoral thesis monograph, fountain pen, and archival seminary folios",
                title: "Doctoral Research",
                sub: "D.P., Ph.D. & Sacred Scholarship",
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-2xl overflow-hidden bg-white border border-slate-300 shadow-sm hover:border-gold-400 hover:shadow-md transition-[border-color,box-shadow] duration-200 flex flex-col"
              >
                <div className="relative aspect-[3/2] bg-navy-950 overflow-hidden">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={1200}
                    height={800}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-serif font-bold text-base text-navy-950 group-hover:text-gold-800 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-700 mt-0.5">{item.sub}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-sm font-bold text-navy-900 hover:text-gold-800 underline decoration-gold-500 underline-offset-4 min-h-[44px] px-3"
            >
              Explore Campus &amp; Convocation Gallery →
            </Link>
          </div>
        </EditorialReveal>
      </section>

      {/* 7. GOVERNING COUNCIL LEADERSHIP */}
      <section className="py-16 sm:py-20 bg-white border-y border-slate-200">
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
          <SectionHeader
            badge="Council Oversight"
            title="Great Governing Council Leaders"
            subtitle="Leaders and executive directors stewarding institutional governance, biblical scholarship, and pastoral formation."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-navy-950 bg-gradient-to-b from-navy-950 to-navy-900 text-white border border-gold-400 shadow-xl flex flex-col items-center text-center">
              <div className="relative w-28 sm:w-32 aspect-[4/5] rounded-2xl overflow-hidden border-2 border-gold-400 shadow-gold mb-4 bg-navy-900">
                <Image
                  src={governingCouncil.founderChairman.photoUrl}
                  alt={`${governingCouncil.founderChairman.name}, ${governingCouncil.founderChairman.title}`}
                  fill
                  sizes="128px"
                  className="object-cover object-top"
                />
              </div>
              <span className="text-xs uppercase tracking-wider text-gold-300 font-bold mb-1">
                {governingCouncil.founderChairman.title}
              </span>
              <h3 className="font-serif text-lg font-bold text-white">
                {governingCouncil.founderChairman.name}
              </h3>
              <p className="text-xs text-gold-200 font-medium mt-1 leading-snug">
                {governingCouncil.founderChairman.credentials}
              </p>
              <p className="text-xs text-slate-200 mt-3 leading-relaxed text-left">
                {governingCouncil.founderChairman.description}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-300 shadow-card hover:border-gold-400 flex flex-col items-center text-center">
              <div className="relative w-28 sm:w-32 aspect-[4/5] rounded-2xl overflow-hidden border-2 border-slate-300 shadow-sm mb-4 bg-slate-100">
                <Image
                  src={governingCouncil.generalSecretary.photoUrl}
                  alt={`${governingCouncil.generalSecretary.name}, ${governingCouncil.generalSecretary.title}`}
                  fill
                  sizes="128px"
                  className="object-cover object-top"
                />
              </div>
              <span className="text-xs uppercase tracking-wider text-navy-900 font-bold mb-1">
                {governingCouncil.generalSecretary.title}
              </span>
              <h3 className="font-serif text-lg font-bold text-navy-950">
                {governingCouncil.generalSecretary.name}
              </h3>
              <p className="text-xs text-slate-700 font-semibold mt-1 leading-snug">
                {governingCouncil.generalSecretary.credentials}
              </p>
              <p className="text-xs text-slate-700 mt-3 leading-relaxed text-left">
                {governingCouncil.generalSecretary.description}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-300 shadow-card hover:border-gold-400 flex flex-col items-center text-center">
              <div className="relative w-28 sm:w-32 aspect-[4/5] rounded-2xl overflow-hidden border-2 border-slate-300 shadow-sm mb-4 bg-slate-100">
                <Image
                  src={governingCouncil.viceChairman.photoUrl}
                  alt={`${governingCouncil.viceChairman.name}, ${governingCouncil.viceChairman.title}`}
                  fill
                  sizes="128px"
                  className="object-cover object-top"
                />
              </div>
              <span className="text-xs uppercase tracking-wider text-navy-900 font-bold mb-1">
                {governingCouncil.viceChairman.title}
              </span>
              <h3 className="font-serif text-lg font-bold text-navy-950">
                {governingCouncil.viceChairman.name}
              </h3>
              <p className="text-xs text-slate-700 font-semibold mt-1 leading-snug">
                {governingCouncil.viceChairman.credentials}
              </p>
              <p className="text-xs text-slate-700 mt-3 leading-relaxed text-left">
                {governingCouncil.viceChairman.description}
              </p>
            </div>
          </div>

          <div className="mt-10 text-center">
            <Button href="/governance" variant="outline" icon={<Users className="w-4 h-4" />}>
              Meet Grand Council, Women&apos;s Wing &amp; Youth Wing
            </Button>
          </div>
        </div>
      </section>

      {/* 8. AFFILIATED BY STRIP */}
      <AffiliationsStrip />

      {/* 9. HEAD QUARTERS YGM – BANGALORE & ADMINISTRATIVE CENTRES */}
      <section className="py-16 sm:py-20 bg-ivory">
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
          <SectionHeader
            badge="Geographical Reach"
            title="Head Quarters & Administrative Centres"
            subtitle="Central coordination from Head Quarters YGM – Bangalore across regional Indian offices and overseas liaison hubs."
          />

          {/* Flagship HQ Card + Global Network Illustration */}
          <div className="bg-navy-950 text-white rounded-3xl border border-gold-400/60 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center mb-8">
            <div className="lg:col-span-7 p-7 sm:p-10 space-y-4">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-gold-500 text-navy-950 inline-block">
                Head Quarters
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                {hqCentre.name}
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed max-w-xl">
                {hqCentre.description}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Button href={`/contact?centre=${hqCentre.id}`} variant="gold" size="sm">
                  Enquire with YGM – Bangalore HQ
                </Button>
                <Link
                  href="/centres"
                  className="text-xs font-bold text-gold-300 hover:text-white underline min-h-[36px] inline-flex items-center px-1"
                >
                  Inspect Full Network Directory →
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-gold-400/40 bg-navy-950">
                <Image
                  src="/images/global-network.jpg"
                  alt="Antique terrestrial globe and brass compass symbolizing YGM Bangalore Headquarters and global administrative centres"
                  width={1200}
                  height={800}
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="w-full aspect-[3/2] object-cover"
                />
              </div>
            </div>
          </div>

          {/* All 8 Administrative Centres (Balanced 4x2 Desktop / 2x4 Tablet Grid) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {administrativeCentres.map((centre) => (
              <div
                key={centre.id}
                className="p-5 rounded-2xl bg-white border border-slate-300 hover:border-gold-400 shadow-sm transition-[border-color,box-shadow] duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                      {centre.region}
                    </span>
                    {centre.isHeadquarters && (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-gold-100 text-gold-900 border border-gold-300">
                        HQ
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-4 h-4 text-gold-700 shrink-0" aria-hidden="true" />
                    <h3 className="font-serif text-base font-bold text-navy-950">{centre.name}</h3>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed mb-3">{centre.description}</p>
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <Link
                    href={`/contact?centre=${centre.id}`}
                    className="text-xs font-bold text-navy-900 hover:text-gold-800 inline-flex items-center gap-1 min-h-[32px]"
                  >
                    <span>Enquire with Centre →</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. DIGITAL PROSPECTUS & ARCHIVAL DOWNLOAD SUMMARY */}
      <section className="py-12 bg-slate-50 border-t border-slate-200">
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
          <div className="bg-white rounded-2xl border border-slate-300 shadow-sm p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold text-gold-800 uppercase tracking-wider block">
                Official Programme Catalogue
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-950">
                Digital Prospectus &amp; Printable Overview
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                Access the consolidated summary of all {allDegreesOffered.length} theological degree tracks, 7 ministerial modules, and trust registrations for church councils or personal reference.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href="/trinity-programme-overview.pdf"
                download="University-of-Trinity-International-Programme-Overview.pdf"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-gold-500 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-950 font-sans font-extrabold text-xs uppercase tracking-wider hover:brightness-105 shadow-gold min-h-[44px]"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
              <Button href="/prospectus" variant="outline" icon={<Printer className="w-4 h-4" />}>
                Open Print View
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 11. SANCTUARY INVITATION CTA BANNER */}
      <section className="bg-navy-950 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950 text-white py-16 sm:py-20 border-t border-gold-500/40 relative overflow-hidden">
        <Image
          src="/images/gallery/convocation-auditorium.jpg"
          alt=""
          aria-hidden="true"
          fill
          sizes="(max-width: 768px) 640px, 1200px"
          className="object-cover object-center opacity-20 pointer-events-none select-none"
        />
        <div className="absolute inset-0 pointer-events-none opacity-70" aria-hidden="true">
          <SacredCanvasBackdrop variant="sanctuary-rays" />
        </div>
        <div
          className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/75 to-navy-950/90 pointer-events-none"
          aria-hidden="true"
        />
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20 text-center relative z-10">
          <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-wider text-gold-300 mb-2">
            Beloved Servants of Jesus Christ — Please Come and Join Us
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl xl:text-5xl font-extrabold text-white mb-4">
            Begin Your Theological Journey Today
          </h2>
          <p className="text-sm sm:text-base xl:text-lg text-slate-200 max-w-3xl mx-auto leading-relaxed mb-8 text-center">
            Whether you are called to pastoral shepherding, church planting, theological research, or biblical language exegesis, University of Trinity International offers structured formation under Christian Legal Rites and Traditions.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-3xl mx-auto">
            <Button
              href="/admissions#apply"
              variant="gold"
              size="lg"
              className="w-full sm:w-auto"
              icon={<ArrowRight className="w-5 h-5" />}
            >
              Submit Admissions Enquiry
            </Button>
            <Button
              href="/contact"
              variant="outline"
              size="lg"
              className="border-white/50 text-white hover:bg-white/10 w-full sm:w-auto"
            >
              Contact YGM – Bangalore HQ
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
