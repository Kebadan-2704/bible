import React from "react";
import { Metadata } from "next";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { LText } from "@/components/ui/LocalizedText";
import { institutionConfig } from "@/data/config";
import { Award, Mail, Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "Certificates & Awards Verification",
  description:
    "Graduate credential verification desk, institutional charters, and award records for University of Trinity International.",
  alternates: { canonical: "/certificates-and-awards" },
};

export default function CertificatesAndAwardsPage() {
  const { certificatesAndAwards, legalNote, registrations } = institutionConfig;

  return (
    <div className="bg-ivory min-h-screen py-12 sm:py-20">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
        <SectionHeader
          level="h1"
          badge={<LText en="Institutional Records" ta="நிறுவன ஆவணப் பதிவேடு" />}
          title={<LText en="Certificates & Awards" ta="சான்றிதழ்கள் & விருதுகள்" />}
          subtitle="Clerical recognitions, trust certifications, and graduate credential verification requests."
        />

        {certificatesAndAwards.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-card space-y-8">
            <div className="text-center space-y-3 max-w-2xl mx-auto">
              <div className="w-16 h-16 rounded-full bg-gold-50 border border-gold-300 flex items-center justify-center text-gold-700 mx-auto">
                <Award className="w-8 h-8" aria-hidden="true" />
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-950">
                Graduate Verification &amp; Official Seal Records
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                Public graduate transcripts are withheld from public listing for candidate privacy. Institutional charter records, convocation awards, and graduate verification transcripts are maintained at our YGM – Bangalore headquarters and authenticated directly for sponsoring presbyteries and church bodies.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-gold-800">Step 01</span>
                <h3 className="font-serif text-base font-bold text-navy-950">Candidate Identity</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Include full graduate name, clerical title, and exact year or session of conferral.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-gold-800">Step 02</span>
                <h3 className="font-serif text-base font-bold text-navy-950">Award &amp; Reference</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Specify degree, diploma, or ordinance credential code and certificate register number if held.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-gold-800">Step 03</span>
                <h3 className="font-serif text-base font-bold text-navy-950">Registry Authentication</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Sponsoring church or employer identity is verified before the Central Secretariat issues written confirmation.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 max-w-3xl mx-auto leading-relaxed text-center">
              <strong>Institutional Notice:</strong> {legalNote}
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <Button
                href="/contact?type=credential_verification"
                variant="primary"
                icon={<Mail className="w-4 h-4" />}
              >
                Submit Credential Verification Request
              </Button>
              <Button href="/accreditations" variant="outline">
                Inspect Trust Standing
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {certificatesAndAwards.map((item) => (
              <div key={item.id} className="p-6 bg-white rounded-2xl border border-slate-200">
                <h3 className="font-serif text-xl font-bold text-navy-950">{item.title}</h3>
                <p className="text-xs text-slate-700">
                  {item.issuer} • {item.year}
                </p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-12 p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-start gap-4">
          <Shield className="w-6 h-6 text-gold-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-xs sm:text-sm text-slate-700 space-y-1 leading-relaxed">
            <h3 className="font-serif font-bold text-navy-950 text-sm sm:text-base">
              Graduate Verification &amp; Seal Authenticity
            </h3>
            <p>
              University of Trinity International maintains archival records of degrees and ministerial certificates issued under our statutory trust charters (Tamil Nadu Reg. No. {registrations.tamilNadu.number}, Karnataka Reg. No. {registrations.karnataka.number}). Presbyteries, mission boards, and church councils may submit candidate details directly through our verification desk.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
