import React from "react";
import { Metadata } from "next";
import Image from "next/image";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { LText } from "@/components/ui/LocalizedText";
import { governingCouncil, Leader } from "@/data/governance";
import { Crown, Feather, Users, Shield, Globe, Sparkles, GraduationCap } from "lucide-react";

export const metadata: Metadata = {
  title: "Grand Council, Wings & Leadership",
  description:
    "Governing Council of University of Trinity International: Founder & Chairman Dr. S. Sundarabharathi, Executive Directors, International Malaysia Coordinators, Women's Wing, and Youth Wing.",
  alternates: { canonical: "/governance" },
};

function PortraitAvatar({
  leader,
  sizeClass = "w-full aspect-[4/5]",
  roundedClass = "rounded-2xl",
}: {
  leader: Leader;
  sizeClass?: string;
  roundedClass?: string;
}) {
  if (leader.photoUrl) {
    return (
      <div
        className={`relative ${sizeClass} ${roundedClass} overflow-hidden border border-gold-300/80 bg-[#FAF7F0] shadow-sm`}
      >
        <Image
          src={leader.photoUrl}
          alt={`${leader.name} — ${leader.title}`}
          fill
          sizes="(max-width: 640px) 75vw, (max-width: 1024px) 38vw, 280px"
          className="object-cover object-top"
        />
      </div>
    );
  }
  return (
    <div
      className={`${sizeClass} ${roundedClass} bg-navy-50 border border-gold-300 flex items-center justify-center font-serif text-2xl font-bold text-navy-900 shadow-sm`}
      aria-hidden="true"
    >
      {leader.initials}
    </div>
  );
}

export default function GovernancePage() {
  const {
    founderChairman,
    generalSecretary,
    viceChairman,
    executiveDirectors,
    internationalCouncil,
    womensWing,
    youthWing,
  } = governingCouncil;

  return (
    <div className="bg-ivory min-h-screen py-12 sm:py-20">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
        <SectionHeader
          level="h1"
          badge={<LText en="Institutional Leadership" ta="தலைமை நிர்வாகம்" />}
          title={<LText en="Grand Council, Wings & Leadership" ta="தலைமை நிர்வாக சபை & பிரிவுகள்" />}
          subtitle="The executive presidium, Grand Council directors, international coordinators, Women's Wing, and Youth Wing stewarding academic excellence and pastoral formation."
        />

        {/* 1. Primary Executive Officers (3 Cards) */}
        <section className="mb-16">
          <div className="border-b border-slate-200 pb-3 mb-8">
            <h2 className="font-serif text-2xl font-bold text-navy-950 flex items-center gap-2">
              <Crown className="w-6 h-6 text-gold-700 shrink-0" aria-hidden="true" />
              <span>Executive Presidium</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Founder & Chairman */}
            <div className="bg-gradient-to-b from-navy-950 to-navy-900 text-white rounded-3xl p-7 border border-gold-400 shadow-xl flex flex-col items-center text-center relative overflow-hidden">
              <div className="w-40 mb-5">
                <PortraitAvatar leader={founderChairman} sizeClass="w-full aspect-[4/5]" />
              </div>

              <span className="text-xs font-bold uppercase tracking-widest text-gold-300 bg-gold-500/10 px-3 py-1 rounded-full border border-gold-400/40 mb-2">
                {founderChairman.title}
              </span>

              <h3 className="font-serif text-2xl font-bold text-white mb-2">
                {founderChairman.name}
              </h3>

              <div className="bg-navy-900/90 rounded-lg p-3 border border-gold-500/30 my-3 w-full">
                <span className="text-xs text-gold-300 uppercase tracking-wider block font-semibold">
                  Credentials:
                </span>
                <p className="text-xs font-medium text-gold-200 mt-1 leading-relaxed">
                  {founderChairman.credentials}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mt-2">
                {founderChairman.description}
              </p>
            </div>

            {/* General Secretary */}
            <div className="bg-white rounded-3xl p-7 border border-slate-200 hover:border-gold-400 shadow-card flex flex-col items-center text-center relative">
              <div className="w-40 mb-5">
                <PortraitAvatar leader={generalSecretary} sizeClass="w-full aspect-[4/5]" />
              </div>

              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-navy-900 bg-navy-50 px-3 py-1 rounded-full border border-navy-200 mb-2">
                <Feather className="w-3.5 h-3.5 text-navy-700" aria-hidden="true" />
                <span>{generalSecretary.title}</span>
              </div>

              <h3 className="font-serif text-2xl font-bold text-navy-950 mb-2">
                {generalSecretary.name}
              </h3>

              <div className="bg-slate-50 rounded-lg p-3 border border-slate-200 my-3 w-full">
                <span className="text-xs text-slate-700 uppercase tracking-wider block font-semibold">
                  Credentials:
                </span>
                <p className="text-xs font-medium text-navy-900 mt-1 leading-relaxed">
                  {generalSecretary.credentials}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mt-2">
                {generalSecretary.description}
              </p>
            </div>

            {/* Vice Chairman */}
            <div className="bg-white rounded-3xl p-7 border border-slate-200 hover:border-gold-400 shadow-card flex flex-col items-center text-center relative">
              <div className="w-40 mb-5">
                <PortraitAvatar leader={viceChairman} sizeClass="w-full aspect-[4/5]" />
              </div>

              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-navy-900 bg-navy-50 px-3 py-1 rounded-full border border-navy-200 mb-2">
                <Users className="w-3.5 h-3.5 text-navy-700" aria-hidden="true" />
                <span>{viceChairman.title}</span>
              </div>

              <h3 className="font-serif text-2xl font-bold text-navy-950 mb-2">
                {viceChairman.name}
              </h3>

              <div className="bg-slate-50 rounded-lg p-3 border border-slate-200 my-3 w-full">
                <span className="text-xs text-slate-700 uppercase tracking-wider block font-semibold">
                  Credentials:
                </span>
                <p className="text-xs font-medium text-navy-900 mt-1 leading-relaxed">
                  {viceChairman.credentials}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mt-2">
                {viceChairman.description}
              </p>
            </div>
          </div>
        </section>

        {/* 2. Grand Council — Executive Directors */}
        <section className="mb-16">
          <div className="border-b border-slate-200 pb-4 mb-8">
            <h2 className="font-serif text-2xl font-bold text-navy-950 flex items-center gap-2">
              <Shield className="w-6 h-6 text-gold-700 shrink-0" aria-hidden="true" />
              <span>Grand Council — Executive Directors</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 mt-1">
              Presbyters, theologians, and ministry leaders serving on the executive board.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {executiveDirectors.map((director) => (
              <div
                key={director.id}
                className="w-full sm:w-[calc(50%-0.75rem)] md:w-[calc(33.333%-1rem)] lg:w-[calc(25%-1.125rem)] flex"
              >
                <Card className="w-full flex flex-col items-center text-center p-5 hover:border-gold-400 transition-[border-color,box-shadow] duration-200">
                  <div className="w-full max-w-[220px] mb-4">
                    <PortraitAvatar leader={director} />
                  </div>

                  <span className="text-[11px] font-bold uppercase tracking-wider text-gold-900 bg-gold-100 px-2.5 py-0.5 rounded-full border border-gold-300 mb-2">
                    {director.title}
                  </span>

                  <h3 className="font-serif font-bold text-base text-navy-950 mb-1">
                    {director.name}
                  </h3>

                  {director.credentials && (
                    <p className="text-xs font-medium text-slate-700 leading-snug">
                      {director.credentials}
                    </p>
                  )}
                </Card>
              </div>
            ))}
          </div>
        </section>

        {/* 3. International Coordinators (Malaysia) */}
        <section className="mb-16">
          <div className="border-b border-slate-200 pb-4 mb-8">
            <h2 className="font-serif text-2xl font-bold text-navy-950 flex items-center gap-2">
              <Globe className="w-6 h-6 text-gold-700 shrink-0" aria-hidden="true" />
              <span>International Leadership (Malaysia)</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 mt-1">
              Regional coordinators representing theological and ministerial outreach in Malaysia.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {internationalCouncil.map((leader) => (
              <div
                key={leader.id}
                className="w-full sm:w-[calc(50%-0.75rem)] md:w-[calc(33.333%-1rem)] lg:w-[calc(25%-1.125rem)] flex"
              >
                <Card borderGold className="w-full flex flex-col items-center text-center p-5">
                  <div className="w-full max-w-[220px] mb-4">
                    <PortraitAvatar leader={leader} />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-navy-900 bg-navy-50 px-2.5 py-0.5 rounded-full border border-navy-200 mb-2">
                    {leader.location || leader.title}
                  </span>
                  <h3 className="font-serif font-bold text-base text-navy-950">{leader.name}</h3>
                </Card>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Women's Wing */}
        <section id="womens-wing" className="mb-16 scroll-mt-28">
          <div className="border-b border-slate-200 pb-4 mb-8">
            <h2 className="font-serif text-2xl font-bold text-navy-950 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-rose-700 shrink-0" aria-hidden="true" />
              <span>Women&apos;s Wing</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 mt-1">
              Distinguished women ministers, educators, and doctoral scholars advancing Christian education and mentorship.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {womensWing.map((member) => (
              <div
                key={member.id}
                className="w-full sm:w-[calc(50%-0.75rem)] md:w-[calc(33.333%-1rem)] lg:w-[calc(25%-1.125rem)] flex"
              >
                <Card className="w-full flex flex-col items-center text-center p-5 hover:border-gold-400 transition-[border-color,box-shadow] duration-200">
                  <div className="w-full max-w-[220px] mb-4">
                    <PortraitAvatar leader={member} />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-rose-900 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200 mb-2">
                    Women&apos;s Wing
                  </span>
                  <h3 className="font-serif font-bold text-base text-navy-950">{member.name}</h3>
                </Card>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Youth Wing */}
        <section id="youth-wing" className="mb-14 scroll-mt-28">
          <div className="border-b border-slate-200 pb-4 mb-8">
            <h2 className="font-serif text-2xl font-bold text-navy-950 flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-gold-700 shrink-0" aria-hidden="true" />
              <span>Youth Wing</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 mt-1">
              Emerging ministers, pastors, and coordinators mentoring youth congregations and campus fellowship.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {youthWing.map((member) => (
              <div
                key={member.id}
                className="w-full sm:w-[calc(50%-0.75rem)] md:w-[calc(33.333%-1rem)] lg:w-[calc(25%-1.125rem)] flex"
              >
                <Card className="w-full flex flex-col items-center text-center p-5 hover:border-gold-400 transition-[border-color,box-shadow] duration-200">
                  <div className="w-full max-w-[220px] mb-4">
                    <PortraitAvatar leader={member} />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-navy-900 bg-navy-50 px-2.5 py-0.5 rounded-full border border-navy-200 mb-2">
                    Youth Wing
                  </span>
                  <h3 className="font-serif font-bold text-base text-navy-950">{member.name}</h3>
                </Card>
              </div>
            ))}
          </div>
        </section>

        {/* Gallery Cross-Link */}
        <div className="text-center pt-4">
          <Button href="/gallery" variant="outline" size="lg">
            Explore Convocations, Seminars &amp; Published Works →
          </Button>
        </div>
      </div>
    </div>
  );
}
