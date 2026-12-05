import React from "react";
import { Metadata } from "next";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { LText } from "@/components/ui/LocalizedText";
import { institutionConfig } from "@/data/config";
import { FileText, Mail, Info } from "lucide-react";

export const metadata: Metadata = {
  title: "Accreditations & Legal Standing",
  description:
    "Institutional accreditation policy, legal constitution under Christian legal rites, and statutory trust documentation for University of Trinity International.",
  alternates: { canonical: "/accreditations" },
};

export default function AccreditationsPage() {
  const { accreditations, registeredUnder, legalNote, registrations } = institutionConfig;

  return (
    <div className="bg-ivory min-h-screen py-12 sm:py-20">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
        <SectionHeader
          level="h1"
          badge={<LText en="Ecclesiastical Standing" ta="நிறுவன தகுதி & அறக்கட்டளை" />}
          title={<LText en="Institutional Accreditations" ta="நிறுவன அங்கீகார நிலை" />}
          subtitle="Clerical rites, trust registration status, and ecclesiastical documentation policies."
        />

        {accreditations.length === 0 ? (
          <div className="space-y-8">
            <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-card space-y-8">
              <div className="text-center space-y-3 max-w-2xl mx-auto">
                <div className="w-16 h-16 rounded-full bg-gold-50 border border-gold-300 flex items-center justify-center text-gold-700 mx-auto">
                  <FileText className="w-8 h-8" aria-hidden="true" />
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-950">
                  Trust Registration &amp; Ecclesiastical Charter
                </h2>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Trust deeds, registration certificates under {registeredUnder}, and institutional charter documentation are maintained at our central registry and furnished upon formal written request to authorized church bodies, presbyteries, and prospective students.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-gold-800">
                    Tamil Nadu Charter
                  </span>
                  <h3 className="font-serif text-lg font-bold text-navy-950">
                    Regd. No. {registrations.tamilNadu.number}
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Registered under {registeredUnder} ({registrations.tamilNadu.year}).
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-gold-800">
                    Karnataka Charter
                  </span>
                  <h3 className="font-serif text-lg font-bold text-navy-950">
                    Regd. No. {registrations.karnataka.number}
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Registered under {registeredUnder} ({registrations.karnataka.year}).
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-gold-800">
                    Academic Scope
                  </span>
                  <h3 className="font-serif text-lg font-bold text-navy-950">
                    Religious Qualifications
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Ecclesiastical and theological degrees for Christian ministry, distinct from UGC secular degrees.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-amber-50 border border-amber-300 text-xs sm:text-sm text-amber-950 max-w-3xl mx-auto leading-relaxed text-center">
                <strong>Statutory &amp; Religious Disclosure:</strong> {legalNote}
              </div>

              <div className="flex flex-wrap justify-center gap-3">
                <Button
                  href="/contact?type=documentation"
                  variant="primary"
                  icon={<Mail className="w-4 h-4" />}
                >
                  Request Institutional Documentation Pack
                </Button>
                <Button href="/disclaimer" variant="outline">
                  Read Full Statutory Disclaimer
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {accreditations.map((item) => (
              <div key={item.id} className="p-6 bg-white rounded-2xl border border-slate-200">
                <h3 className="font-serif text-xl font-bold text-navy-950">{item.title}</h3>
                <p className="text-xs text-slate-700">
                  {item.issuer} • {item.year}
                </p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-12 p-6 rounded-2xl bg-gold-50 border border-gold-300 flex items-start gap-4">
          <Info className="w-5 h-5 text-gold-800 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-xs sm:text-sm text-slate-700 leading-relaxed space-y-1">
            <h3 className="font-serif font-bold text-navy-950 text-sm sm:text-base">
              Theological Qualifications Policy
            </h3>
            <p>
              University of Trinity International operates exclusively as a Christian ecclesiastical institution. All academic programmes and awards are religious qualifications designed for Christian pastoral service, evangelism, and church ministry.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
