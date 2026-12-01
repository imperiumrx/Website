"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowRight, Check, Paperclip, ShieldAlert } from "lucide-react";
import { CATEGORIES } from "@/content/site";

type Errors = Record<string, string>;

export function TipForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [pending, setPending] = useState(false);
  const [reference, setReference] = useState<string | null>(null);
  const [descriptionLength, setDescriptionLength] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const startedAtRef = useRef<number>(0);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (reference) successRef.current?.focus();
  }, [reference]);

  function focusFirstError(nextErrors: Errors) {
    window.requestAnimationFrame(() => {
      const key = Object.keys(nextErrors)[0];
      if (!key || key === "form") {
        errorRef.current?.focus();
        return;
      }

      formRef.current?.querySelector<HTMLElement>(`[name="${key}"]`)?.focus();
    });
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setErrors({});

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.set("startedAt", String(startedAtRef.current || Date.now()));

    try {
      const response = await fetch("/api/tips", { method: "POST", body: formData });
      const data = (await response.json()) as {
        ok: boolean;
        reference?: string;
        error?: string;
        errors?: Errors;
      };

      if (!response.ok || !data.ok) {
        const nextErrors = data.errors ?? {
          form: data.error ?? "Submission failed. Please try again.",
        };
        setErrors(nextErrors);
        focusFirstError(nextErrors);
        setPending(false);
        return;
      }

      setReference(data.reference ?? "received");
      formRef.current?.reset();
      setDescriptionLength(0);
    } catch {
      const nextErrors = { form: "Network error. Please try again." };
      setErrors(nextErrors);
      focusFirstError(nextErrors);
    } finally {
      setPending(false);
    }
  }

  if (reference) {
    return (
      <div className="border border-alert/50 bg-alert-soft/30 p-8 sm:p-10">
        <p className="sr-only" role="status" aria-live="polite">
          Submission received. Reference {reference}.
        </p>
        <div className="flex h-10 w-10 items-center justify-center border border-alert text-alert">
          <Check size={20} aria-hidden="true" />
        </div>
        <h2
          ref={successRef}
          tabIndex={-1}
          className="mt-6 font-display text-2xl font-bold uppercase tracking-[-0.02em] text-paper outline-none sm:text-3xl"
        >
          Submission received.
        </h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
          An editor will review it before any publication. Keep this reference if you need to ask
          about your submission.
        </p>
        <p className="mt-6 border border-line bg-ink px-4 py-3 font-mono text-xs tracking-[0.08em] text-paper">
          REF / {reference}
        </p>
        <button
          type="button"
          className="btn-ghost mt-8"
          onClick={() => {
            setReference(null);
            startedAtRef.current = Date.now();
            window.setTimeout(() => document.getElementById("subject")?.focus(), 0);
          }}
        >
          Submit another tip <ArrowRight size={14} aria-hidden="true" />
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      className="border border-line bg-surface"
      noValidate
      aria-busy={pending}
    >
      <div className="border-b border-line px-5 py-4 sm:px-8">
        <p className="eyebrow">Tip intake / editor review only</p>
      </div>

      <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-2">
        <Field label="Subject" htmlFor="subject" error={errors.subject} required>
          <input
            id="subject"
            name="subject"
            type="text"
            className="field"
            placeholder="What is this about?"
            required
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "subject-error" : undefined}
          />
        </Field>

        <Field label="Institution name" htmlFor="institution" error={errors.institution} required>
          <input
            id="institution"
            name="institution"
            type="text"
            className="field"
            placeholder="Or 'not applicable'"
            required
            aria-invalid={Boolean(errors.institution)}
            aria-describedby={errors.institution ? "institution-error" : undefined}
          />
        </Field>

        <Field label="Category" htmlFor="category" error={errors.category} required>
          <select
            id="category"
            name="category"
            className="field"
            defaultValue=""
            required
            aria-invalid={Boolean(errors.category)}
            aria-describedby={errors.category ? "category-error" : undefined}
          >
            <option value="" disabled>
              Select a category
            </option>
            {CATEGORIES.map((category) => (
              <option key={category.slug} value={category.slug}>
                {category.label}
              </option>
            ))}
          </select>
        </Field>

        <Field
          label="Preferred contact method (optional)"
          htmlFor="preferredContact"
          error={errors.preferredContact}
        >
          <input
            id="preferredContact"
            name="preferredContact"
            type="text"
            className="field"
            placeholder="Email, Signal, or 'do not contact'"
            aria-invalid={Boolean(errors.preferredContact)}
            aria-describedby={errors.preferredContact ? "preferredContact-error" : undefined}
          />
        </Field>

        <div className="lg:col-span-2">
          <Field label="Description" htmlFor="description" error={errors.description} required>
            <textarea
              id="description"
              name="description"
              rows={8}
              maxLength={5000}
              className="field resize-y"
              required
              placeholder="Describe what happened, what you know, and how you know it. Do not include names or personal details that are not necessary."
              onChange={(event) => setDescriptionLength(event.target.value.length)}
              aria-invalid={Boolean(errors.description)}
              aria-describedby={
                errors.description ? "description-error description-count" : "description-count"
              }
            />
            <p id="description-count" className="mt-2 font-mono text-[10px] text-muted">
              {descriptionLength} / 5000 characters
            </p>
          </Field>
        </div>

        <div className="lg:col-span-2">
          <label htmlFor="documents" className="field-label flex items-center gap-2">
            <Paperclip size={13} aria-hidden="true" /> Supporting documents (optional)
          </label>
          <input
            id="documents"
            name="documents"
            type="file"
            multiple
            accept=".pdf,.png,.jpg,.jpeg,.webp,.txt,.csv,.docx"
            className="block w-full border border-dashed border-line bg-ink px-4 py-3 text-xs text-muted file:mr-4 file:border-0 file:bg-alert file:px-4 file:py-2 file:font-mono file:text-[10px] file:uppercase file:tracking-[0.12em] file:text-white"
            aria-invalid={Boolean(errors.documents)}
            aria-describedby={errors.documents ? "documents-help documents-error" : "documents-help"}
          />
          <p id="documents-help" className="mt-2 text-xs leading-relaxed text-muted">
            Up to 3 files, 5 MB each, 10 MB total. PDF, image, text, CSV or DOCX. Redact names and
            personal details before uploading.
          </p>
          {errors.documents && (
            <p id="documents-error" className="mt-2 text-xs text-[#ff7a7a]">
              {errors.documents}
            </p>
          )}
        </div>
      </div>

      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {errors.form && (
        <div
          ref={errorRef}
          tabIndex={-1}
          role="alert"
          className="mx-5 mb-6 flex items-start gap-2 border border-alert/50 bg-alert-soft/30 p-4 text-sm text-[#ff9a9a] outline-none sm:mx-8"
        >
          <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
          {errors.form}
        </div>
      )}

      <div className="flex flex-col gap-5 border-t border-line px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex items-start gap-3 text-xs leading-relaxed text-muted">
          <ShieldAlert size={16} className="mt-0.5 shrink-0 text-alert" aria-hidden="true" />
          <p className="max-w-lg">
            We do not promise absolute anonymity or end-to-end encryption. See the{" "}
            <Link href="/privacy" className="text-paper underline decoration-alert underline-offset-4">
              privacy policy
            </Link>{" "}
            for what happens to your submission.
          </p>
        </div>
        <button type="submit" className="btn-primary shrink-0" disabled={pending}>
          {pending ? "Sending…" : "Send to editors"} <ArrowRight size={14} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="field-label">
        {label} {required && <span className="text-alert">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} className="mt-2 text-xs text-[#ff7a7a]">
          {error}
        </p>
      )}
    </div>
  );
}
