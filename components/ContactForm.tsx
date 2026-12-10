"use client";

import { useEffect, useRef, useState, FormEvent } from "react";
import { iphoneSeries } from "@/data/iphoneModels";
import { company } from "@/data/company";

const allModelNames = iphoneSeries.flatMap((series) =>
  series.models.map((model) => model.name)
);

interface FormValues {
  model: string;
  name: string;
  email: string;
  phone: string;
  message: string;
}

type Status = "idle" | "sending" | "sent" | "error";

const emptyValues: FormValues = {
  model: "",
  name: "",
  email: "",
  phone: "",
  message: "",
};

export default function ContactForm({ formEnabled }: { formEnabled: boolean }) {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [errors, setErrors] = useState<Partial<FormValues>>({});
  const [status, setStatus] = useState<Status>("idle");

  // Spam protection, checked on the server (app/api/kontakt/route.ts).
  // `extra` belongs to a field that no person sees, so it stays empty.
  // `openedAt` lets the form send how long it was open: a script fills it in
  // at once, a person does not.
  const [extra, setExtra] = useState("");
  const openedAt = useRef<number | null>(null);

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  function updateField(field: keyof FormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
  }

  function validate(): Partial<FormValues> {
    const newErrors: Partial<FormValues> = {};

    if (!values.model) newErrors.model = "Välj din iPhone-modell.";
    if (!values.name.trim()) newErrors.name = "Ange ditt namn.";
    if (!values.email.trim()) {
      newErrors.email = "Ange din e-post.";
    } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
      newErrors.email = "Ange en giltig e-postadress.";
    }
    if (!values.message.trim()) newErrors.message = "Beskriv vad som är fel.";

    return newErrors;
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    setStatus("sending");

    const elapsedMs = openedAt.current === null ? 0 : Date.now() - openedAt.current;

    // Only a confirmed 2xx counts as sent. Every other outcome has to show
    // an error, so nobody is told a message went through when it did not.
    // That holds for a message the spam checks refuse too.
    try {
      const response = await fetch("/api/kontakt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, extra, elapsedMs }),
      });

      if (!response.ok) {
        setStatus("error");
        return;
      }

      setStatus("sent");
      setValues(emptyValues);
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <section id="kontakt" className="scroll-mt-24 border-t border-gray-200 px-4 py-16">
        <div className="mx-auto max-w-md text-center">
          <h2 className="text-2xl font-bold text-gray-900">Tack!</h2>
          <p className="mt-2 text-gray-600">
            Vi har tagit emot ditt meddelande och återkommer så snart vi kan.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="kontakt" className="scroll-mt-24 border-t border-gray-200 px-4 py-16">
      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Besök oss</h2>
          <div className="mt-4 flex flex-col gap-1 text-sm text-gray-600">
            <a
              href={company.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--brand)]"
            >
              {company.street}, {company.postalCode} {company.city}
            </a>
            <a href={company.phoneHref} className="hover:text-[var(--brand)]">
              {company.phoneDisplay}
            </a>
            <a href={`mailto:${company.email}`} className="hover:text-[var(--brand)]">
              {company.email}
            </a>
          </div>

          <h3 className="mt-6 text-sm font-bold text-gray-900">Öppettider</h3>
          <dl className="mt-2 flex max-w-xs flex-col gap-1 text-sm text-gray-600">
            {company.openingHours.map((entry) => (
              <div key={entry.days} className="flex justify-between gap-4">
                <dt>{entry.days}</dt>
                <dd>{entry.hours}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900">Behöver du hjälp?</h2>

        {!formEnabled && (
          <p className="mt-4 text-sm text-gray-600">
            Ring oss på{" "}
            <a href={company.phoneHref} className="font-semibold text-[var(--brand)]">
              {company.phoneDisplay}
            </a>{" "}
            eller mejla{" "}
            <a
              href={`mailto:${company.email}`}
              className="font-semibold text-[var(--brand)]"
            >
              {company.email}
            </a>
            . Berätta vilken iPhone-modell du har och vad som är fel.
          </p>
        )}

        {formEnabled && (
        <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-4">
          <div>
            <label htmlFor="model" className="block text-sm font-medium text-gray-700">
              iPhone-modell
            </label>
            <select
              id="model"
              value={values.model}
              onChange={(e) => updateField("model", e.target.value)}
              className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            >
              <option value="">Välj modell</option>
              {allModelNames.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
            {errors.model && <p className="mt-1 text-xs text-red-600">{errors.model}</p>}
          </div>

          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
              Namn
            </label>
            <input
              id="name"
              type="text"
              value={values.name}
              onChange={(e) => updateField("name", e.target.value)}
              className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
            {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              E-post
            </label>
            <input
              id="email"
              type="email"
              value={values.email}
              onChange={(e) => updateField("email", e.target.value)}
              className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
              Telefon (valfritt)
            </label>
            <input
              id="phone"
              type="tel"
              value={values.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700">
              Meddelande
            </label>
            <textarea
              id="message"
              rows={4}
              value={values.message}
              onChange={(e) => updateField("message", e.target.value)}
              className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
            {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
          </div>

          {/* Spam trap. It is off screen, out of the tab order and hidden
              from screen readers, so a person leaves it empty. The server
              refuses a message where it is filled in. */}
          <div aria-hidden="true" className="sr-only">
            <label htmlFor="kontakt-extra">Lämna det här fältet tomt</label>
            <input
              id="kontakt-extra"
              name="extra"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={extra}
              onChange={(e) => setExtra(e.target.value)}
            />
          </div>

          {status === "error" && (
            <p
              role="alert"
              className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
            >
              Meddelandet kunde inte skickas. Ring oss på{" "}
              <a href={company.phoneHref} className="font-semibold underline">
                {company.phoneDisplay}
              </a>{" "}
              eller mejla{" "}
              <a href={`mailto:${company.email}`} className="font-semibold underline">
                {company.email}
              </a>
              .
            </p>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className="mt-2 rounded-md bg-[var(--brand)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--brand-dark)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "sending" ? "Skickar…" : "Skicka"}
          </button>
        </form>
        )}
        </div>
      </div>
    </section>
  );
}
