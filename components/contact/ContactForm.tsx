"use client";

import { FormEvent, useMemo, useState } from "react";
import { countries } from "@/lib/site";

type FormState = {
  name: string;
  email: string;
  company: string;
  country: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  name: "",
  email: "",
  company: "",
  country: "",
  subject: "",
  message: "",
};

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (values.company.trim().length < 2) {
    errors.company = "Please enter your company name.";
  }

  if (!values.country) {
    errors.country = "Please select your country.";
  }

  if (values.subject.trim().length < 3) {
    errors.subject = "Please enter a subject.";
  }

  if (values.message.trim().length < 12) {
    errors.message = "Please enter a message of at least 12 characters.";
  }

  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const fieldClass = useMemo(
    () => (name: keyof FormState) =>
      `field ${errors[name] ? "border-[#9b3a3a]" : ""}`,
    [errors],
  );

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setSubmitted(false);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    setSubmitted(true);
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <Field
          id="name"
          label="Name"
          error={errors.name}
          value={values.name}
          onChange={(value) => update("name", value)}
          className={fieldClass("name")}
        />
        <Field
          id="email"
          label="Email"
          type="email"
          error={errors.email}
          value={values.email}
          onChange={(value) => update("email", value)}
          className={fieldClass("email")}
        />
        <Field
          id="company"
          label="Company Name"
          error={errors.company}
          value={values.company}
          onChange={(value) => update("company", value)}
          className={fieldClass("company")}
        />
        <div>
          <label htmlFor="country" className="mb-2 block text-sm font-semibold text-navy">
            Country
          </label>
          <select
            id="country"
            name="country"
            value={values.country}
            aria-invalid={Boolean(errors.country)}
            onChange={(event) => update("country", event.target.value)}
            className={fieldClass("country")}
          >
            <option value="">Select country</option>
            {countries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
          {errors.country ? <p className="mt-1.5 text-sm text-[#9b3a3a]">{errors.country}</p> : null}
        </div>
      </div>

      <Field
        id="subject"
        label="Subject"
        error={errors.subject}
        value={values.subject}
        onChange={(value) => update("subject", value)}
        className={fieldClass("subject")}
      />

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-semibold text-navy">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          value={values.message}
          aria-invalid={Boolean(errors.message)}
          onChange={(event) => update("message", event.target.value)}
          className={`${fieldClass("message")} min-h-36 resize-y`}
        />
        {errors.message ? <p className="mt-1.5 text-sm text-[#9b3a3a]">{errors.message}</p> : null}
      </div>

      <button type="submit" className="btn btn-primary w-full sm:w-auto">
        Send Enquiry
      </button>

      {submitted ? (
        <p className="rounded-xl border border-line bg-ice px-4 py-3 text-sm text-navy" role="status">
          Your enquiry details passed validation. Email delivery is not connected yet, so
          this message has not been sent.
        </p>
      ) : null}
    </form>
  );
}

type FieldProps = {
  id: keyof FormState;
  label: string;
  value: string;
  error?: string;
  className: string;
  type?: string;
  onChange: (value: string) => void;
};

function Field({
  id,
  label,
  value,
  error,
  className,
  type = "text",
  onChange,
}: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-navy">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        aria-invalid={Boolean(error)}
        onChange={(event) => onChange(event.target.value)}
        className={className}
      />
      {error ? <p className="mt-1.5 text-sm text-[#9b3a3a]">{error}</p> : null}
    </div>
  );
}
