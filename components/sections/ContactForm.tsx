"use client";

import type { FormEvent } from "react";
import { contact } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { selectContactStatus, submitContact } from "@/lib/store/slices/contactSlice";
import { quoteActions, selectQuoteItems } from "@/lib/store/slices/quoteSlice";

const inputClass =
  "h-14 w-full rounded-lg border border-hairline bg-white px-4 text-base text-ink outline-none transition-colors placeholder:text-muted focus:border-ink focus:ring-1 focus:ring-ink";

type Props = {
  t: Dictionary["form"];
  /** Heading of the styles block appended to the message. */
  includesLabel: string;
  productGroups: string[];
  locale: Locale;
};

/**
 * Quote request form — state lives in Redux (contact slice), saved to the database by a thunk.
 * Styles in the visitor's quote list are appended to the message and the list is cleared once sent.
 */
export default function ContactForm({ t, includesLabel, productGroups, locale }: Props) {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectContactStatus);
  const quoteItems = useAppSelector(selectQuoteItems);

  useEffect(() => {
    if (status === "succeeded") dispatch(quoteActions.clear());
  }, [status, dispatch]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fields = Object.fromEntries(
      [...new FormData(e.currentTarget).entries()].map(([k, v]) => [k, String(v)]),
    );
    if (quoteItems.length) {
      const lines = quoteItems.map((i) => `- ${i.code} — ${i.name}${i.colour ? ` (${i.colour})` : ""}`);
      fields.message = `${fields.message ?? ""}\n\n${includesLabel}:\n${lines.join("\n")}`.trim();
      if (!fields.product) fields.product = quoteItems.map((i) => i.code).join(", ").slice(0, 160);
    }
    dispatch(submitContact({ ...fields, locale }));
  };

  if (status === "succeeded") {
    return (
      <div role="status" className="bg-stone p-8">
        <h2 className="text-2xl font-medium leading-tight">{t.title}</h2>
        <p className="mt-4 text-base font-medium leading-relaxed text-success">{t.sent}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit}>
      <h2 className="text-2xl font-medium leading-tight lg:text-[2rem]">{t.title}</h2>
      <p className="mt-3 text-base text-muted">{t.text}</p>

      {/* Honeypot: hidden from people, filled by bots */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Field label={t.name} name="name" required />
        <Field label={t.company} name="company" />
        <Field label={t.email} name="email" type="email" required />
        <Field label={t.phone} name="phone" type="tel" />
        <Field label={t.country} name="country" />
        <label>
          <span className="mb-2 block text-sm font-medium">{t.quantity}</span>
          <select name="quantity" className={inputClass} defaultValue="">
            <option value="" disabled>
              {t.quantityPlaceholder}
            </option>
            {t.quantities.map((q) => (
              <option key={q}>{q}</option>
            ))}
          </select>
        </label>
        <label className="sm:col-span-2">
          <span className="mb-2 block text-sm font-medium">{t.product}</span>
          <select name="product" className={inputClass} defaultValue="">
            <option value="" disabled>
              {t.productPlaceholder}
            </option>
            {productGroups.map((p) => (
              <option key={p}>{p}</option>
            ))}
            <option>{t.other}</option>
          </select>
        </label>
        <label className="sm:col-span-2">
          <span className="mb-2 block text-sm font-medium">{t.message} *</span>
          <textarea
            name="message"
            rows={6}
            required
            maxLength={5000}
            className={`${inputClass} h-auto py-3`}
            placeholder={t.messagePlaceholder}
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="press mt-8 inline-flex h-12 w-full items-center justify-center rounded-full bg-ink px-8 text-base font-medium text-white hover:bg-charcoal disabled:opacity-50 sm:w-auto"
      >
        {status === "loading" ? "…" : t.submit}
      </button>

      {status === "failed" && (
        <p className="mt-4 text-sm font-medium text-sale" role="alert">
          {t.error}{" "}
          <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
            {contact.whatsapp}
          </a>
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label>
      <span className="mb-2 block text-sm font-medium">
        {label}
        {required && " *"}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        maxLength={type === "email" ? 200 : 160}
        className={inputClass}
      />
    </label>
  );
}
