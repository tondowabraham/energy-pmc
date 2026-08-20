"use client";

import { FormEvent, useState } from "react";
import { CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { applyContent, experienceOptions } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

interface FormData {
  fullName: string;
  email: string;
  experience: string;
  role: string;
  motivation: string;
  linkedin: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  experience?: string;
  motivation?: string;
}

const initialForm: FormData = {
  fullName: "",
  email: "",
  experience: "",
  role: "",
  motivation: "",
  linkedin: "",
};

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};

  if (!data.fullName.trim()) {
    errors.fullName = "Full name is required";
  }

  if (!data.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Please enter a valid email address";
  }

  if (!data.experience) {
    errors.experience = "Please select your years of experience";
  }

  if (!data.motivation.trim()) {
    errors.motivation = "Please tell us why you want to join";
  } else if (data.motivation.trim().length < 20) {
    errors.motivation = "Please provide at least 20 characters";
  }

  return errors;
}

export function ApplyForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Something went wrong");
      }

      setStatus("success");
      setForm(initialForm);
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Failed to submit application"
      );
    }
  }

  return (
    <section id="apply" className="section-padding bg-brand-charcoal">
      <div className="container-max">
        <SectionHeading
          label="Join Us"
          title={applyContent.title}
          subtitle={applyContent.subtitle}
          light
        />

        <p className="mx-auto -mt-8 mb-12 max-w-2xl text-center text-lg text-white/70">
          {applyContent.description}
        </p>

        <div className="mx-auto max-w-2xl">
          {status === "success" ? (
            <div className="rounded-2xl bg-white p-10 text-center shadow-2xl">
              <CheckCircle className="mx-auto h-16 w-16 text-brand-green" />
              <h3 className="mt-4 text-2xl font-bold text-brand-charcoal">
                Application Submitted!
              </h3>
              <p className="mt-2 text-gray-600">
                Thank you for applying to Energy YPMC. We&apos;ll review your
                application and be in touch soon.
              </p>
              <Button
                className="mt-6"
                onClick={() => setStatus("idle")}
              >
                Submit Another Application
              </Button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-white p-8 shadow-2xl sm:p-10"
              noValidate
            >
              <div className="space-y-6">
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-2 block text-sm font-medium text-brand-charcoal"
                  >
                    Full Name <span className="text-brand-green">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    className={`input-field ${errors.fullName ? "border-red-400 focus:border-red-400 focus:ring-red-400/20" : ""}`}
                    placeholder="Your full name"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-sm text-red-500">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-brand-charcoal"
                  >
                    Email Address <span className="text-brand-green">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className={`input-field ${errors.email ? "border-red-400 focus:border-red-400 focus:ring-red-400/20" : ""}`}
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="experience"
                    className="mb-2 block text-sm font-medium text-brand-charcoal"
                  >
                    Years of Experience{" "}
                    <span className="text-brand-green">*</span>
                  </label>
                  <select
                    id="experience"
                    name="experience"
                    value={form.experience}
                    onChange={handleChange}
                    className={`input-field ${errors.experience ? "border-red-400 focus:border-red-400 focus:ring-red-400/20" : ""}`}
                  >
                    <option value="">Select experience level</option>
                    {experienceOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.experience && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.experience}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="role"
                    className="mb-2 block text-sm font-medium text-brand-charcoal"
                  >
                    Current Role / Company
                  </label>
                  <input
                    type="text"
                    id="role"
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="e.g. Graduate Engineer at Shell"
                  />
                </div>

                <div>
                  <label
                    htmlFor="motivation"
                    className="mb-2 block text-sm font-medium text-brand-charcoal"
                  >
                    Why do you want to join?{" "}
                    <span className="text-brand-green">*</span>
                  </label>
                  <textarea
                    id="motivation"
                    name="motivation"
                    value={form.motivation}
                    onChange={handleChange}
                    rows={4}
                    className={`input-field resize-none ${errors.motivation ? "border-red-400 focus:border-red-400 focus:ring-red-400/20" : ""}`}
                    placeholder="Tell us about your career goals and why Energy YPMC is right for you..."
                  />
                  {errors.motivation && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.motivation}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="linkedin"
                    className="mb-2 block text-sm font-medium text-brand-charcoal"
                  >
                    LinkedIn Profile
                  </label>
                  <input
                    type="url"
                    id="linkedin"
                    name="linkedin"
                    value={form.linkedin}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="https://linkedin.com/in/yourprofile"
                  />
                </div>
              </div>

              {status === "error" && (
                <div className="mt-6 flex items-center gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-600">
                  <AlertCircle size={18} />
                  {errorMessage}
                </div>
              )}

              <Button
                type="submit"
                className="mt-8 w-full"
                disabled={status === "loading"}
              >
                {status === "loading" ? (
                  <>
                    <Loader2 size={18} className="mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Application"
                )}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
