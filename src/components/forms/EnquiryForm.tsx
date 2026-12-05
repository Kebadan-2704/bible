"use client";

import React, { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useForm, FieldErrors } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, AlertCircle, Loader2, Send, Mail, Copy, Check } from "lucide-react";
import { enquirySchema, EnquiryFormData, EnquiryType, ENQUIRY_TYPES } from "@/lib/enquirySchema";
import { administrativeCentres, centreSlugToFormOption } from "@/data/centres";
import { PROGRAMME_GROUPS, resolveProgrammeParam } from "@/data/enrolmentOptions";
import { institutionConfig } from "@/data/config";
import { enDictionary } from "@/lib/i18n";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
          theme?: "light" | "dark" | "auto";
        }
      ) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId?: string) => void;
    };
  }
}

const TURNSTILE_SITE_KEY = (process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "").trim();

interface EnquiryFormProps {
  defaultPurpose?: EnquiryType;
}

const VALID_TYPE_SET = new Set<string>(ENQUIRY_TYPES);

const EnquiryFormInner: React.FC<EnquiryFormProps> = ({ defaultPurpose = "admissions" }) => {
  const searchParams = useSearchParams();
  const t = enDictionary;
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<EnquiryFormData>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      enquiryType: defaultPurpose,
      fullName: "",
      email: "",
      phone: "",
      programmeLevel: "",
      studyLanguage: "",
      centrePreference: "",
      callingDescription: "",
      website: "",
      turnstileToken: "",
    },
  });

  const errorAlertRef = useRef<HTMLDivElement>(null);
  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const watchedPurpose = watch("enquiryType");
  const watchedValues = watch();

  const activeType = watch("enquiryType");

  // Pre-fill centrePreference & enquiryType from verified URL query params
  useEffect(() => {
    const centreSlug = searchParams.get("centre")?.trim().toLowerCase();
    if (centreSlug && centreSlugToFormOption[centreSlug]) {
      setValue("centrePreference", centreSlugToFormOption[centreSlug], { shouldDirty: false });
    }

    const typeParam = searchParams.get("type")?.trim().toLowerCase();
    if (typeParam && VALID_TYPE_SET.has(typeParam)) {
      setValue("enquiryType", typeParam as EnquiryType, { shouldDirty: false });
    }

    const programmeParam = searchParams.get("programme");
    const matchedProgramme = resolveProgrammeParam(programmeParam);
    if (matchedProgramme) {
      setValue("programmeLevel", matchedProgramme, { shouldDirty: false });
    }

    if (centreSlug || typeParam || matchedProgramme) {
      setStatus("idle");
      setErrorMessage("");
    }
  }, [searchParams, setValue]);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !turnstileContainerRef.current) return;
    let cancelled = false;

    const mountWidget = () => {
      if (cancelled || !turnstileContainerRef.current || !window.turnstile) return;
      if (turnstileWidgetIdRef.current) return;
      turnstileWidgetIdRef.current = window.turnstile.render(turnstileContainerRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        theme: "light",
        callback: (token) => setValue("turnstileToken", token, { shouldValidate: true }),
        "expired-callback": () => setValue("turnstileToken", "", { shouldValidate: false }),
        "error-callback": () => setValue("turnstileToken", "", { shouldValidate: false }),
      });
    };

    if (window.turnstile) {
      mountWidget();
    } else {
      const scriptId = "tiu-turnstile-script";
      let script = document.getElementById(scriptId) as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement("script");
        script.id = scriptId;
        script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
      }
      script.addEventListener("load", mountWidget);
      return () => {
        cancelled = true;
        script?.removeEventListener("load", mountWidget);
        if (turnstileWidgetIdRef.current && window.turnstile) {
          window.turnstile.remove(turnstileWidgetIdRef.current);
          turnstileWidgetIdRef.current = null;
        }
      };
    }

    return () => {
      cancelled = true;
      if (turnstileWidgetIdRef.current && window.turnstile) {
        window.turnstile.remove(turnstileWidgetIdRef.current);
        turnstileWidgetIdRef.current = null;
      }
    };
  }, [setValue]);

  useEffect(() => {
    if (status === "error") {
      errorAlertRef.current?.focus();
      errorAlertRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [status]);

  const handleInvalidSubmit = (fieldErrors: FieldErrors<EnquiryFormData>) => {
    const firstKey = Object.keys(fieldErrors)[0];
    if (!firstKey || typeof document === "undefined") return;
    const el =
      document.getElementById(firstKey) ??
      (document.querySelector(`[name="${firstKey}"]`) as HTMLElement | null);
    if (el) {
      el.focus({ preventScroll: true });
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const onSubmit = async (data: EnquiryFormData) => {
    setStatus("submitting");
    setErrorMessage("");
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const resData = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;

      if (!response.ok || !resData?.success) {
        throw new Error(
          resData?.message || "Unable to complete enquiry delivery. Please contact our secretariat directly by email."
        );
      }

      setStatus("success");
      setStatusMessage(
        resData.message ||
          "Thank you for reaching out to University of Trinity International. Our secretariat will respond shortly."
      );
      reset({
        enquiryType: data.enquiryType,
        fullName: "",
        email: "",
        phone: "",
        programmeLevel: "",
        studyLanguage: "",
        centrePreference: data.centrePreference,
        callingDescription: "",
        website: "",
        turnstileToken: "",
      });
      if (turnstileWidgetIdRef.current && window.turnstile) {
        window.turnstile.reset(turnstileWidgetIdRef.current);
      }
    } catch (err: unknown) {
      setStatus("error");
      if (err instanceof Error) {
        setErrorMessage(err.message);
      } else {
        setErrorMessage("An unexpected error occurred. Please email admissions@trinityinternationaluniversity.edu.in directly.");
      }
    }
  };

  const isAdmissionsOrProgramme =
    activeType === "admissions" || activeType === "programme_info";

  const formHeading =
    activeType === "admissions" ? t.form.admissionsTitle : t.form.title;

  const translateErr = (msg?: string): string | undefined => msg;

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-300 p-6 sm:p-10 relative overflow-hidden">
      <div
        className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600"
        aria-hidden="true"
      />

      <div className="mb-7">
        <span className="text-xs font-bold tracking-wider text-gold-800 uppercase block">
          {t.form.eyebrow}
        </span>
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-navy-950 mt-1">
          {formHeading}
        </h3>
        <p className="text-sm text-slate-700 mt-2">{t.form.subtitle}</p>
      </div>

      {status === "success" ? (
        <div
          role="status"
          aria-live="polite"
          className="p-8 rounded-xl bg-emerald-50 border border-emerald-300 text-center space-y-4 tiu-panel-enter"
        >
          <CheckCircle2 className="w-12 h-12 text-emerald-700 mx-auto" aria-hidden="true" />
          <h4 className="font-serif text-2xl font-bold text-emerald-950">
            {t.form.successTitle}
          </h4>
          <p className="text-sm text-emerald-950 max-w-md mx-auto font-medium">{statusMessage}</p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="px-5 py-2.5 text-xs font-bold text-emerald-950 bg-emerald-200 hover:bg-emerald-300 rounded-lg transition-colors min-h-[44px]"
          >
            {t.form.submitAnother}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit, handleInvalidSubmit)} className="space-y-5" noValidate>
          {status === "error" && (
            <div
              ref={errorAlertRef}
              role="alert"
              aria-live="assertive"
              tabIndex={-1}
              className="p-4 sm:p-5 rounded-lg bg-rose-50 border border-rose-300 text-rose-950 text-sm space-y-3 focus:outline-none focus:ring-2 focus:ring-rose-500"
            >
              <div className="flex items-start gap-3 font-medium">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-700" aria-hidden="true" />
                <div className="space-y-1.5">
                  <p>{errorMessage}</p>
                  <p className="text-xs text-rose-900/90 leading-relaxed">
                    You can also send your filled details directly to{" "}
                    <a
                      href={`mailto:${institutionConfig.contact.admissionsEmail}`}
                      className="underline font-semibold text-rose-950 hover:text-navy-900"
                    >
                      {institutionConfig.contact.admissionsEmail}
                    </a>
                    .
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 pl-8">
                <a
                  href={`mailto:${institutionConfig.contact.admissionsEmail}?subject=${encodeURIComponent(
                    `[TIU Enquiry] ${watchedValues.enquiryType || "admissions"} — ${watchedValues.fullName || "Applicant"}`
                  )}&body=${encodeURIComponent(
                    [
                      `Enquiry Purpose: ${watchedValues.enquiryType || "N/A"}`,
                      `Full Name: ${watchedValues.fullName || "N/A"}`,
                      `Email: ${watchedValues.email || "N/A"}`,
                      `Telephone / WhatsApp: ${watchedValues.phone || "N/A"}`,
                      `Programme: ${watchedValues.programmeLevel || "Not specified"}`,
                      `Study Language: ${watchedValues.studyLanguage || "Not specified"}`,
                      `Centre Preference: ${watchedValues.centrePreference || "Any Official Centre"}`,
                      "",
                      "Calling & Message:",
                      watchedValues.callingDescription || "",
                    ].join("\n")
                  )}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-navy-900 text-white text-xs font-semibold hover:bg-navy-800 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  Open Draft in Email App
                </a>
                <button
                  type="button"
                  onClick={() => {
                    const summary = [
                      `Enquiry Purpose: ${watchedValues.enquiryType || "N/A"}`,
                      `Full Name: ${watchedValues.fullName || "N/A"}`,
                      `Email: ${watchedValues.email || "N/A"}`,
                      `Telephone / WhatsApp: ${watchedValues.phone || "N/A"}`,
                      `Programme: ${watchedValues.programmeLevel || "Not specified"}`,
                      `Study Language: ${watchedValues.studyLanguage || "Not specified"}`,
                      `Centre Preference: ${watchedValues.centrePreference || "Any Official Centre"}`,
                      `Message: ${watchedValues.callingDescription || ""}`,
                    ].join("\n");
                    navigator.clipboard
                      ?.writeText(summary)
                      .then(() => {
                        setCopiedSummary(true);
                        setTimeout(() => setCopiedSummary(false), 3000);
                      })
                      .catch(() => {});
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white border border-rose-300 text-rose-950 text-xs font-semibold hover:bg-rose-100/70 transition-colors"
                >
                  {copiedSummary ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                      Form Details Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Copy Form Details
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Anti-spam Honeypot (hidden cleanly from keyboard & screen readers) */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="tiu-website-hp">Leave this field empty</label>
            <input
              id="tiu-website-hp"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              {...register("website")}
            />
          </div>

          {/* Enquiry Purpose Selector (TIU-023) */}
          <div>
            <label htmlFor="enquiryType" className="block text-xs font-bold text-navy-950 mb-1.5">
              {t.form.purposeLabel} <span className="text-rose-700">*</span>
            </label>
            <select
              id="enquiryType"
              {...register("enquiryType")}
              className="w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-lg border border-slate-500 focus:border-gold-600 focus:ring-2 focus:ring-gold-200 transition-colors text-navy-950 bg-white font-medium"
            >
              <option value="admissions">{t.form.purposes.admissions}</option>
              <option value="programme_info">{t.form.purposes.programme_info}</option>
              <option value="credential_verification">{t.form.purposes.credential_verification}</option>
              <option value="documentation">{t.form.purposes.documentation}</option>
              <option value="general">{t.form.purposes.general}</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Full Name */}
            <div>
              <label htmlFor="fullName" className="block text-xs font-bold text-navy-950 mb-1.5">
                {t.form.fullNameLabel} <span className="text-rose-700">*</span>
              </label>
              <input
                id="fullName"
                type="text"
                autoComplete="name"
                maxLength={150}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? "fullName-error" : undefined}
                {...register("fullName")}
                placeholder={t.form.fullNamePlaceholder}
                className="w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-lg border border-slate-500 focus:border-gold-600 focus:ring-2 focus:ring-gold-200 transition-colors text-navy-950 placeholder:text-slate-600 bg-white"
              />
              {errors.fullName && (
                <p id="fullName-error" className="text-xs text-rose-700 font-semibold mt-1">
                  {translateErr(errors.fullName.message)}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-xs font-bold text-navy-950 mb-1.5">
                {t.form.emailLabel} <span className="text-rose-700">*</span>
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                maxLength={254}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                {...register("email")}
                placeholder={t.form.emailPlaceholder}
                className="w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-lg border border-slate-500 focus:border-gold-600 focus:ring-2 focus:ring-gold-200 transition-colors text-navy-950 placeholder:text-slate-600 bg-white"
              />
              {errors.email && (
                <p id="email-error" className="text-xs text-rose-700 font-semibold mt-1">
                  {translateErr(errors.email.message)}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Phone Number */}
            <div>
              <label htmlFor="phone" className="block text-xs font-bold text-navy-950 mb-1.5">
                {t.form.phoneLabel} <span className="text-rose-700">*</span>
              </label>
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                maxLength={30}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "phone-error" : undefined}
                {...register("phone")}
                placeholder={t.form.phonePlaceholder}
                className="w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-lg border border-slate-500 focus:border-gold-600 focus:ring-2 focus:ring-gold-200 transition-colors text-navy-950 placeholder:text-slate-600 bg-white"
              />
              {errors.phone && (
                <p id="phone-error" className="text-xs text-rose-700 font-semibold mt-1">
                  {translateErr(errors.phone.message)}
                </p>
              )}
            </div>

            {/* Programme Level (shown primarily for admissions & syllabus enquiries) */}
            {isAdmissionsOrProgramme ? (
              <div>
                <label htmlFor="programmeLevel" className="block text-xs font-bold text-navy-950 mb-1.5">
                  {t.form.programmeLabel} <span className="text-rose-700">*</span>
                </label>
                <select
                  id="programmeLevel"
                  aria-invalid={Boolean(errors.programmeLevel)}
                  aria-describedby={errors.programmeLevel ? "programmeLevel-error" : undefined}
                  {...register("programmeLevel")}
                  className="w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-lg border border-slate-500 focus:border-gold-600 focus:ring-2 focus:ring-gold-200 transition-colors text-navy-950 bg-white"
                >
                  <option value="">Select a programme or track</option>
                  {PROGRAMME_GROUPS.map((group) => (
                    <optgroup key={group.label} label={group.label}>
                      {group.options.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
                {errors.programmeLevel && (
                  <p id="programmeLevel-error" className="text-xs text-rose-700 font-semibold mt-1">
                    {translateErr(errors.programmeLevel.message)}
                  </p>
                )}
              </div>
            ) : (
              <div className="flex items-end pb-1">
                <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-200 w-full">
                  Academic programme selection is optional for{" "}
                  <strong>{t.form.purposes[activeType]}</strong> requests.
                </p>
              </div>
            )}
          </div>

          {(watchedPurpose === "admissions" || watchedPurpose === "programme_info") && (
            <div>
              <label htmlFor="studyLanguage" className="block text-xs font-bold text-navy-950 mb-1.5">
                Preferred Study Language
              </label>
              <select
                id="studyLanguage"
                {...register("studyLanguage")}
                className="w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-lg border border-slate-500 focus:border-gold-600 focus:ring-2 focus:ring-gold-200 transition-colors text-navy-950 bg-white scroll-mt-28"
              >
                <option value="">No preference / Either medium</option>
                <option value="english">English</option>
                <option value="tamil">Tamil</option>
                <option value="bilingual">Bilingual (English &amp; Tamil)</option>
              </select>
            </div>
          )}

          {/* Preferred Administrative Centre */}
          <div>
            <label htmlFor="centrePreference" className="block text-xs font-bold text-navy-950 mb-1.5">
              {t.form.centreLabel}{" "}
              {activeType === "admissions" && <span className="text-rose-700">*</span>}
            </label>
            <select
              id="centrePreference"
              aria-invalid={Boolean(errors.centrePreference)}
              aria-describedby={errors.centrePreference ? "centrePreference-error" : undefined}
              {...register("centrePreference")}
              className="w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-lg border border-slate-500 focus:border-gold-600 focus:ring-2 focus:ring-gold-200 transition-colors text-navy-950 bg-white"
            >
              <option value="">{t.form.centreSelectPrompt}</option>
              {administrativeCentres.map((centre) => (
                <option key={centre.id} value={centre.contactOptionValue}>
                  {centre.name}
                </option>
              ))}
              <option value="Online / Modular Distance Learning">
                Online / Modular Distance Learning
              </option>
            </select>
            {errors.centrePreference && (
              <p id="centrePreference-error" className="text-xs text-rose-700 font-semibold mt-1">
                {translateErr(errors.centrePreference.message)}
              </p>
            )}
          </div>

          {/* Statement / Enquiry Message */}
          <div>
            <label htmlFor="callingDescription" className="block text-xs font-bold text-navy-950 mb-1.5">
              {activeType === "admissions"
                ? t.form.statementLabelAdmissions
                : t.form.statementLabelOther}{" "}
              <span className="text-rose-700">*</span>
            </label>
            <textarea
              id="callingDescription"
              rows={4}
              maxLength={2000}
              aria-invalid={Boolean(errors.callingDescription)}
              aria-describedby={errors.callingDescription ? "callingDescription-error" : undefined}
              {...register("callingDescription")}
              placeholder={
                activeType === "admissions"
                  ? t.form.statementPlaceholderAdmissions
                  : t.form.statementPlaceholderOther
              }
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-500 focus:border-gold-600 focus:ring-2 focus:ring-gold-200 transition-colors text-navy-950 placeholder:text-slate-600 bg-white"
            />
            {errors.callingDescription && (
              <p id="callingDescription-error" className="text-xs text-rose-700 font-semibold mt-1">
                {translateErr(errors.callingDescription.message)}
              </p>
            )}
          </div>

          {TURNSTILE_SITE_KEY && (
            <div className="pt-1">
              <div ref={turnstileContainerRef} className="min-h-[65px]" />
              {errors.turnstileToken && (
                <p className="text-xs text-rose-700 font-semibold mt-1">
                  Please complete the verification challenge before submitting.
                </p>
              )}
            </div>
          )}

          <div className="pt-2">
            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full py-3.5 px-6 rounded-lg font-sans font-extrabold text-sm uppercase tracking-wider bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500 text-navy-950 hover:brightness-105 shadow-gold transition-transform duration-150 hover:scale-[1.01] flex items-center justify-center gap-2 disabled:opacity-60 min-h-[48px] border border-gold-300"
            >
              {status === "submitting" ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>{t.form.submittingText}</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {activeType === "admissions"
                      ? t.form.submitButtonAdmissions
                      : t.form.submitButtonOther}
                  </span>
                </>
              )}
            </button>
          </div>

          <p className="text-xs text-slate-600 text-center">{t.form.privacyNote}</p>
        </form>
      )}
    </div>
  );
};

export const EnquiryForm: React.FC<EnquiryFormProps> = ({ defaultPurpose }) => {
  return (
    <Suspense
      fallback={
        <div className="bg-white rounded-2xl shadow-xl border border-slate-300 p-8 text-sm text-slate-600">
          Loading enquiry form...
        </div>
      }
    >
      <EnquiryFormInner defaultPurpose={defaultPurpose} />
    </Suspense>
  );
};

export default EnquiryForm;
