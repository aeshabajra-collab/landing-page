"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type FormValues = {
  fullName: string;
  email: string;
  whatsapp: string;
  businessName: string;
  website: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  fullName: "",
  email: "",
  whatsapp: "",
  businessName: "",
  website: "",
  message: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function CTAForm({ ctaText }: { ctaText: string }) {
  const router = useRouter();
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (currentValues: FormValues) => {
    const nextErrors: FormErrors = {};

    if (!currentValues.fullName.trim()) {
      nextErrors.fullName = "Please enter your full name.";
    }

    if (!currentValues.email.trim()) {
      nextErrors.email = "Please enter your active email.";
    } else if (!emailPattern.test(currentValues.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!currentValues.whatsapp.trim()) {
      nextErrors.whatsapp = "Please enter your WhatsApp number.";
    }

    if (!currentValues.businessName.trim()) {
      nextErrors.businessName = "Please enter your business name.";
    }

    return nextErrors;
  };

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;

    setValues((current) => ({
      ...current,
      [name]: value,
    }));

    setErrors((current) => ({
      ...current,
      [name]: undefined,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 700));
    router.push("/thank-you");
  };

  return (
    <div className="glass-panel rounded-[2rem] p-6 sm:p-8">
      <form className="space-y-5" noValidate onSubmit={handleSubmit}>
        <Field
          label="Full Name"
          name="fullName"
          placeholder="Your full name"
          value={values.fullName}
          error={errors.fullName}
          onChange={handleChange}
          required
        />

        <Field
          label="Active Email"
          name="email"
          type="email"
          placeholder="you@example.com"
          value={values.email}
          error={errors.email}
          onChange={handleChange}
          required
        />

        <Field
          label="WhatsApp Number"
          name="whatsapp"
          placeholder="+977..."
          value={values.whatsapp}
          error={errors.whatsapp}
          onChange={handleChange}
          required
        />

        <Field
          label="Business Name"
          name="businessName"
          placeholder="Your business name"
          value={values.businessName}
          error={errors.businessName}
          onChange={handleChange}
          required
        />

        <Field
          label="Website / Facebook URL"
          name="website"
          placeholder="https://"
          value={values.website}
          error={errors.website}
          onChange={handleChange}
        />

        <Field
          label="Anything you want to say"
          name="message"
          placeholder="Tell us a little about your business or current challenge"
          value={values.message}
          error={errors.message}
          onChange={handleChange}
          multiline
        />

        <div className="space-y-3 pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-full bg-[var(--accent)] px-6 py-4 font-sans text-sm font-semibold text-white transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? "Submitting..." : ctaText}
          </button>
          <p className="text-center font-sans text-sm text-[var(--muted)]">
            We respect your privacy. No spam.
          </p>
        </div>
      </form>
    </div>
  );
}

type FieldProps = {
  label: string;
  name: keyof FormValues;
  placeholder: string;
  value: string;
  onChange: (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  error?: string;
  type?: string;
  required?: boolean;
  multiline?: boolean;
};

function Field({
  label,
  name,
  placeholder,
  value,
  onChange,
  error,
  type = "text",
  required = false,
  multiline = false,
}: FieldProps) {
  const sharedClasses =
    "mt-2 w-full rounded-[1.1rem] border bg-white px-4 py-3 font-sans text-sm text-[var(--foreground)] outline-none transition placeholder:text-[var(--muted)]/70 focus:border-[var(--accent)]";

  return (
    <label className="block font-sans text-sm font-medium text-[var(--foreground)]">
      {label} {required ? <span className="text-[var(--muted)]">*</span> : null}
      {multiline ? (
        <textarea
          name={name}
          rows={5}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`${sharedClasses} resize-none ${error ? "border-red-400" : "border-[var(--line)]"}`}
        />
      ) : (
        <input
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`${sharedClasses} ${error ? "border-red-400" : "border-[var(--line)]"}`}
        />
      )}
      {error ? (
        <span className="mt-2 block text-xs text-red-600">{error}</span>
      ) : null}
    </label>
  );
}
