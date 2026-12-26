"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import {
  BUDGET_OPTIONS,
  SERVICE_OPTIONS,
  TIMELINE_OPTIONS,
} from "@/lib/validation";

interface InquiryFormProps {
  sourcePage: "contact" | "quote";
  defaultService?: string;
  multiStep?: boolean;
}

export function InquiryForm({
  sourcePage,
  defaultService = "",
  multiStep = false,
}: InquiryFormProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [formLoadedAt] = useState<number>(() => Date.now());
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [service, setService] = useState(defaultService);
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [description, setDescription] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [successData, setSuccessData] = useState<{
    inquiryId: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (defaultService) setService(defaultService);
  }, [defaultService]);

  const canAdvanceStep1 = Boolean(service && budget && timeline);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setFieldErrors({});
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          company,
          websiteUrl,
          service,
          budget,
          timeline,
          description,
          sourcePage,
          company_website_hp: honeypot,
          formLoadedAt,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "Check the highlighted fields and try again");
        if (data.fieldErrors && typeof data.fieldErrors === "object") {
          setFieldErrors(data.fieldErrors);
        }
      } else {
        setSuccessData({
          inquiryId: data.inquiryId,
          message: data.message,
        });
      }
    } catch {
      setErrorMsg("Network error while submitting your inquiry so please try again");
    } finally {
      setSubmitting(false);
    }
  }

  if (successData) {
    return (
      <div
        className="rounded-[6px] border border-cobalt/30 bg-cobalt/5 p-8"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-4">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-cobalt" aria-hidden="true" />
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-cobalt uppercase">
              Inquiry Recorded &middot; Ref {successData.inquiryId}
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-bold text-ink">
              We have received your project details
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">
              {successData.message}
            </p>
            <button
              type="button"
              onClick={() => {
                setSuccessData(null);
                setStep(1);
                setFullName("");
                setEmail("");
                setCompany("");
                setWebsiteUrl("");
                setDescription("");
              }}
              className="mt-6 text-[13.5px] font-semibold text-cobalt underline underline-offset-4 hover:text-ink"
            >
              Submit another inquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  const inputClass =
    "mt-2 w-full rounded-[4px] border border-ink/18 bg-paper/45 px-4 py-3.5 text-[15px] text-ink transition-colors focus:border-cobalt focus:bg-white focus:outline-none";

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {/* Hidden Honeypot for Spam Protection */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company_website_hp">Leave blank</label>
        <input
          id="company_website_hp"
          name="company_website_hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {multiStep && (
        <div className="flex items-center gap-3 border-b border-ink/10 pb-5">
          <button
            type="button"
            onClick={() => setStep(1)}
            className={`rounded-[4px] px-3.5 py-1.5 font-mono text-[11.5px] font-semibold uppercase transition-colors ${
              step === 1 ? "bg-obsidian text-white" : "bg-paper text-ink-muted"
            }`}
          >
            01 · Scope &amp; Budget
          </button>
          <span className="h-[1px] w-6 bg-ink/15" aria-hidden="true" />
          <button
            type="button"
            onClick={() => canAdvanceStep1 && setStep(2)}
            className={`rounded-[4px] px-3.5 py-1.5 font-mono text-[11.5px] font-semibold uppercase transition-colors ${
              step === 2 ? "bg-obsidian text-white" : "bg-paper text-ink-muted"
            }`}
          >
            02 · Contact &amp; Brief
          </button>
        </div>
      )}

      {(!multiStep || step === 1) && (
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="service" className="block text-[13.5px] font-semibold text-ink">
              Service required *
            </label>
            <select
              id="service"
              required
              aria-invalid={Boolean(fieldErrors.service)}
              value={service}
              onChange={(e) => setService(e.target.value)}
              className={inputClass}
            >
              <option value="">Select a service category</option>
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            {fieldErrors.service?.[0] && (
              <p className="mt-1.5 text-[13px] text-red-700">{fieldErrors.service[0]}</p>
            )}
          </div>

          <div>
            <label htmlFor="budget" className="block text-[13.5px] font-semibold text-ink">
              Estimated budget *
            </label>
            <select
              id="budget"
              required
              aria-invalid={Boolean(fieldErrors.budget)}
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className={inputClass}
            >
              <option value="">Select a budget range</option>
              {BUDGET_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            {fieldErrors.budget?.[0] && (
              <p className="mt-1.5 text-[13px] text-red-700">{fieldErrors.budget[0]}</p>
            )}
          </div>

          <div>
            <label htmlFor="timeline" className="block text-[13.5px] font-semibold text-ink">
              Target timeline *
            </label>
            <select
              id="timeline"
              required
              aria-invalid={Boolean(fieldErrors.timeline)}
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              className={inputClass}
            >
              <option value="">Select target timeline</option>
              {TIMELINE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            {fieldErrors.timeline?.[0] && (
              <p className="mt-1.5 text-[13px] text-red-700">{fieldErrors.timeline[0]}</p>
            )}
          </div>
        </div>
      )}

      {multiStep && step === 1 && (
        <button
          type="button"
          disabled={!canAdvanceStep1}
          onClick={() => setStep(2)}
          className="btn-studio inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-[4px] bg-obsidian px-8 text-[14px] font-semibold text-white hover:bg-cobalt disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
        >
          Continue to Contact Details
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      )}

      {(!multiStep || step === 2) && (
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="fullName" className="block text-[13.5px] font-semibold text-ink">
                Full name *
              </label>
              <input
                id="fullName"
                type="text"
                required
                aria-invalid={Boolean(fieldErrors.fullName)}
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                className={inputClass}
              />
              {fieldErrors.fullName?.[0] && (
                <p className="mt-1.5 text-[13px] text-red-700">{fieldErrors.fullName[0]}</p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-[13.5px] font-semibold text-ink">
                Business email *
              </label>
              <input
                id="email"
                type="email"
                required
                aria-invalid={Boolean(fieldErrors.email)}
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className={inputClass}
              />
              {fieldErrors.email?.[0] && (
                <p className="mt-1.5 text-[13px] text-red-700">{fieldErrors.email[0]}</p>
              )}
            </div>

            <div>
              <label htmlFor="company" className="block text-[13.5px] font-semibold text-ink">
                Company name (optional)
              </label>
              <input
                id="company"
                type="text"
                autoComplete="organization"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Your company or organization"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="websiteUrl" className="block text-[13.5px] font-semibold text-ink">
                Website URL (optional)
              </label>
              <input
                id="websiteUrl"
                type="url"
                aria-invalid={Boolean(fieldErrors.websiteUrl)}
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                placeholder="https://yourcompany.com"
                className={inputClass}
              />
              {fieldErrors.websiteUrl?.[0] && (
                <p className="mt-1.5 text-[13px] text-red-700">{fieldErrors.websiteUrl[0]}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="description" className="block text-[13.5px] font-semibold text-ink">
                Project brief *
              </label>
              <textarea
                id="description"
                required
                aria-invalid={Boolean(fieldErrors.description)}
                rows={5}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what you need built along with key deliverables and existing tools or target launch dates"
                className={inputClass}
              />
              {fieldErrors.description?.[0] && (
                <p className="mt-1.5 text-[13px] text-red-700">{fieldErrors.description[0]}</p>
              )}
            </div>
          </div>

          {errorMsg && (
            <div className="flex items-start gap-3 rounded-[4px] border border-red-200 bg-red-50 p-4 text-[14px] text-red-700" role="alert">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-4">
            {multiStep && (
              <button
                type="button"
                onClick={() => setStep(1)}
                className="min-h-[52px] rounded-[4px] border border-ink/20 px-6 text-[14px] font-semibold text-ink hover:border-ink"
              >
                Back
              </button>
            )}
            <button
              type="submit"
              disabled={submitting}
              className="btn-studio inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-[4px] bg-cobalt px-8 text-[14.5px] font-semibold text-white hover:bg-cobalt-bright disabled:cursor-wait disabled:opacity-75 sm:flex-initial"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Sending Project Brief
                </>
              ) : (
                <>
                  Send Project Brief
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
          <p className="text-[14px] leading-relaxed text-ink-subtle">
            Every brief is reviewed directly before a response is sent so you receive a clear scope summary and realistic timeline with no automated sales sequences
          </p>
        </>
      )}
    </form>
  );
}

