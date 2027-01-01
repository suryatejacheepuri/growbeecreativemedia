"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";

type FormState = "idle" | "submitting" | "success" | "error";

type FieldErrors = Partial<
  Record<"name" | "email" | "phone" | "message" | "form", string>
>;

export function ProjectForm() {
  const [state, setState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    setErrors({});

    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      company: String(data.get("company") ?? ""),
      message: String(data.get("message") ?? ""),
      website: String(data.get("website") ?? ""),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: FieldErrors;
      };

      if (!res.ok) {
        setState("error");
        const fieldErrors = json.fieldErrors ?? {};
        const hasFieldErrors = Object.keys(fieldErrors).length > 0;
        setErrors({
          ...fieldErrors,
          ...(hasFieldErrors
            ? {}
            : {
                form:
                  json.error ??
                  "Could not send your message. Try WhatsApp or email.",
              }),
        });
        return;
      }

      setState("success");
      form.reset();
    } catch {
      setState("error");
      setErrors({
        form: "Network error. Please use WhatsApp or email directly.",
      });
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="hidden" aria-hidden>
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor="name" className="block text-sm font-medium text-stone-800">
          Name <span className="text-red-600">*</span>
        </label>
        <input
          id="name"
          name="name"
          required
          autoComplete="name"
          className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-stone-900 shadow-sm focus:border-amber-500 focus:outline focus:outline-2 focus:outline-amber-200"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        {errors.name ? (
          <p id="name-error" className="mt-1 text-sm text-red-700">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-stone-800"
          >
            Email <span className="text-red-600">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-4 py-3 shadow-sm focus:border-amber-500 focus:outline focus:outline-2 focus:outline-amber-200"
            aria-invalid={!!errors.email}
          />
          {errors.email ? (
            <p className="mt-1 text-sm text-red-700">{errors.email}</p>
          ) : null}
        </div>
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-stone-800"
          >
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 …"
            className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-4 py-3 shadow-sm focus:border-amber-500 focus:outline focus:outline-2 focus:outline-amber-200"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="company"
          className="block text-sm font-medium text-stone-800"
        >
          Brand / venue
        </label>
        <input
          id="company"
          name="company"
          autoComplete="organization"
          className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-4 py-3 shadow-sm focus:border-amber-500 focus:outline focus:outline-2 focus:outline-amber-200"
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-stone-800"
        >
          Project details <span className="text-red-600">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-4 py-3 shadow-sm focus:border-amber-500 focus:outline focus:outline-2 focus:outline-amber-200"
          placeholder="What are you launching, and when do you need content live?"
          aria-invalid={!!errors.message}
        />
        {errors.message ? (
          <p className="mt-1 text-sm text-red-700">{errors.message}</p>
        ) : null}
      </div>

      {state === "success" ? (
        <p
          className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-900"
          role="status"
        >
          Message sent—we will reply to your email soon.
        </p>
      ) : null}

      {errors.form ? (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900" role="alert">
          {errors.form}{" "}
          <a
            href={siteConfig.contacts.whatsapp}
            className="font-semibold underline"
          >
            WhatsApp
          </a>{" "}
          ·{" "}
          <a
            href={`mailto:${siteConfig.contacts.email}`}
            className="font-semibold underline"
          >
            Email
          </a>
        </p>
      ) : null}

      <button
        type="submit"
        disabled={state === "submitting"}
        className="w-full rounded-full bg-stone-900 py-3.5 text-sm font-semibold text-white transition hover:bg-stone-800 disabled:opacity-60 sm:w-auto sm:px-10"
      >
        {state === "submitting" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}