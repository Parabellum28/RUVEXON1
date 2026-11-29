"use client";

import { ChangeEvent, FormEvent, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, FileText, Paperclip, Trash2 } from "lucide-react";
import { careerPrograms } from "@/data/careers";

const MAX_RESUME_BYTES = 4 * 1024 * 1024;
const allowedMimeTypes: Record<string, string[]> = {
  pdf: ["application/pdf", "application/octet-stream"],
  doc: ["application/msword", "application/x-ole-storage", "application/octet-stream"],
  docx: [
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/zip",
    "application/octet-stream",
  ],
};

type ApplicationValues = {
  fullName: string;
  email: string;
  phone: string;
  programSlug: string;
  institute: string;
};

export default function CareerApplicationForm({ initialProgramSlug }: { initialProgramSlug: string }) {
  const [values, setValues] = useState<ApplicationValues>({
    fullName: "",
    email: "",
    phone: "",
    programSlug: initialProgramSlug,
    institute: "",
  });
  const [resume, setResume] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedProgramName, setSubmittedProgramName] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const submittingRef = useRef(false);
  const selectedProgram = careerPrograms.find((program) => program.slug === values.programSlug);

  function updateField(event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = event.currentTarget;
    setValues((current) => ({ ...current, [name]: value }));
    setError("");
  }

  function chooseResume(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    if (!file) return;

    const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
    if (!Object.prototype.hasOwnProperty.call(allowedMimeTypes, extension)) {
      setResume(null);
      setFileError("Choose a PDF, DOC or DOCX resume.");
      event.currentTarget.value = "";
      return;
    }
    if (!allowedMimeTypes[extension].includes(file.type.toLowerCase())) {
      setResume(null);
      setFileError("The selected file type does not match its format. Choose a PDF, DOC or DOCX resume.");
      event.currentTarget.value = "";
      return;
    }
    if (file.size === 0 || file.size > MAX_RESUME_BYTES) {
      setResume(null);
      setFileError(file.size === 0 ? "The selected file is empty." : "Resume files must be 4 MB or smaller.");
      event.currentTarget.value = "";
      return;
    }

    setResume(file);
    setFileError("");
    setError("");
  }

  function removeResume() {
    setResume(null);
    setFileError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function submitApplication(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current) return;
    setError("");

    if (!resume) {
      setFileError("Upload your resume before submitting.");
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);
    const body = new FormData(event.currentTarget);
    body.set("resume", resume);
    try {
      const response = await fetch("/api/careers/apply", { method: "POST", body });
      const result: unknown = await response.json();
      if (!response.ok || !result || typeof result !== "object" || !("ok" in result) || result.ok !== true) {
        const message = result && typeof result === "object" && "error" in result && typeof result.error === "string"
          ? result.error
          : "We could not submit your application. Please try again.";
        setError(message);
        return;
      }

      setSubmittedProgramName(selectedProgram?.title ?? "the selected program");
      setSubmitted(true);
      setValues({ fullName: "", email: "", phone: "", programSlug: initialProgramSlug, institute: "" });
      setResume(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch {
      setError("We could not reach the application service. Check your connection and try again.");
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <section className="career-form-success" role="status" aria-live="polite">
        <span className="career-success-icon"><Check size={23} /></span>
        <span className="eyebrow">APPLICATION SUBMITTED</span>
        <h2>Thank you for applying.</h2>
        <p>Your application for <strong>{submittedProgramName}</strong> has been submitted successfully. The recruitment team has received your details and resume.</p>
        <Link className="button button-primary" href="/careers">Return to Careers <ArrowRight size={16} /></Link>
      </section>
    );
  }

  return (
    <form className="career-application-form" onSubmit={submitApplication} aria-busy={submitting}>
      <div className="career-form-heading">
        <span className="eyebrow">APPLICATION DETAILS</span>
        <h2>Tell us about yourself.</h2>
        <p>Fields marked <span aria-hidden="true">*</span> are required.</p>
      </div>
      <fieldset className="career-form-fields" disabled={submitting}>
        <legend className="visually-hidden">Internship application information</legend>
        <label htmlFor="career-full-name">Full Name <span aria-hidden="true">*</span>
          <input id="career-full-name" name="fullName" type="text" autoComplete="name" minLength={2} maxLength={100} value={values.fullName} onChange={updateField} required />
        </label>
        <label htmlFor="career-email">Email Address <span aria-hidden="true">*</span>
          <input id="career-email" name="email" type="email" autoComplete="email" maxLength={254} value={values.email} onChange={updateField} required />
        </label>
        <label htmlFor="career-phone">Phone Number <span aria-hidden="true">*</span>
          <input id="career-phone" name="phone" type="tel" autoComplete="tel" minLength={7} maxLength={24} pattern="\+?[0-9][0-9\s\(\)\.\-]{5,23}" value={values.phone} onChange={updateField} required />
        </label>
        <label htmlFor="career-program">Which Program Are You Interested In? <span aria-hidden="true">*</span>
          <select id="career-program" name="programSlug" value={values.programSlug} onChange={updateField} required>
            {careerPrograms.map((program) => <option value={program.slug} key={program.slug}>{program.title}</option>)}
          </select>
        </label>
        <p className="career-selected-program" aria-live="polite">Selected program: <strong>{selectedProgram?.title}</strong></p>
        <label htmlFor="career-institute">Name of Your Institute <span aria-hidden="true">*</span>
          <input id="career-institute" name="institute" type="text" autoComplete="organization" minLength={2} maxLength={160} value={values.institute} onChange={updateField} required />
        </label>
        <div className="career-resume-field">
          <span className="career-field-label" id="career-resume-label">Upload Resume <span aria-hidden="true">*</span></span>
          <p id="career-resume-help">PDF, DOC or DOCX · Maximum 4 MB</p>
          <div className="career-file-picker">
            <input
              ref={fileInputRef}
              id="career-resume"
              name="resume"
              type="file"
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              aria-labelledby="career-resume-label"
              aria-describedby="career-resume-help career-file-error"
              aria-invalid={Boolean(fileError)}
              onChange={chooseResume}
              disabled={submitting}
            />
            <label htmlFor="career-resume"><Paperclip size={15} />{resume ? "Replace resume" : "Choose resume"}</label>
            {resume && (
              <span className="career-file-selected">
                <FileText size={16} aria-hidden="true" />
                <span title={resume.name}>{resume.name}</span>
                <button type="button" onClick={removeResume} aria-label={`Remove ${resume.name}`} disabled={submitting}><Trash2 size={15} /></button>
              </span>
            )}
          </div>
          <span className="career-file-error" id="career-file-error" role={fileError ? "alert" : undefined}>{fileError}</span>
        </div>
        <div className="career-honeypot" aria-hidden="true">
          <label htmlFor="career-website">Leave this field empty<input id="career-website" name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
      </fieldset>
      {error && <p className="career-form-error" role="alert">{error}</p>}
      <button className="button button-primary career-submit-button" type="submit" disabled={submitting}>
        {submitting ? "Submitting application…" : "Submit Application"} <ArrowRight size={16} />
      </button>
      <p className="career-form-privacy">Your details and resume are sent to the configured recruitment contact. Please do not include sensitive information unrelated to your application.</p>
    </form>
  );
}
