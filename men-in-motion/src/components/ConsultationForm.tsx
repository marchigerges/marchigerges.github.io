"use client";

import { useId, useRef, useState } from "react";
import { ArrowRight, Check, AlertCircle, Loader2 } from "lucide-react";
import { contact } from "@/content/site";
import { cn } from "@/lib/utils";

const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "";

const goals = [
  "Lose weight and keep it off",
  "Get stronger",
  "Improve my overall fitness",
  "Build a consistent routine",
  "Something else",
];

const availability = ["Weekday mornings", "Weekday daytime", "Weekday evenings", "Weekends"];

type Values = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  goal: string;
  availability: string[];
};
type Errors = Partial<Record<keyof Values, string>>;
type Status = "idle" | "submitting" | "success" | "error" | "unconfigured";

const empty: Values = { firstName: "", lastName: "", email: "", phone: "", goal: "", availability: [] };

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.firstName.trim()) e.firstName = "Please enter your first name.";
  if (!v.lastName.trim()) e.lastName = "Please enter your last name.";
  if (!v.email.trim()) e.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "That email address doesn't look right.";
  const digits = v.phone.replace(/\D/g, "");
  if (!v.phone.trim()) e.phone = "Please enter a phone number.";
  else if (!/^[\d\s()+-]+$/.test(v.phone) || digits.length < 8 || digits.length > 15)
    e.phone = "Please enter a valid phone number, e.g. 0412 345 678.";
  if (!v.goal) e.goal = "Choose the goal that fits best.";
  if (!v.availability.length) e.availability = "Choose at least one time that suits you.";
  return e;
}

export function ConsultationForm({ intro }: { intro?: string }) {
  const id = useId();
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const set = <K extends keyof Values>(k: K, val: Values[K]) => {
    const next = { ...values, [k]: val };
    setValues(next);
    if (touched[k]) setErrors((prev) => ({ ...prev, [k]: validate(next)[k] }));
  };
  const blur = (k: keyof Values) => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors((prev) => ({ ...prev, [k]: validate(values)[k] }));
  };

  const toggleSlot = (slot: string) =>
    set(
      "availability",
      values.availability.includes(slot) ? values.availability.filter((s) => s !== slot) : [...values.availability, slot],
    );

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    setTouched({ firstName: true, lastName: true, email: true, phone: true, goal: true, availability: true });
    const first = Object.keys(errs)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
      return;
    }
    const honeypot = (e.currentTarget.elements.namedItem("_gotcha") as HTMLInputElement | null)?.value;
    if (honeypot) return;

    if (!ENDPOINT) {
      setStatus("unconfigured");
      requestAnimationFrame(() => statusRef.current?.focus());
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...values,
          availability: values.availability.join(", "),
          _subject: `Consultation request: ${values.firstName} ${values.lastName}`,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
    } catch {
      setStatus("error");
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  if (status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="border border-line bg-ink-2 p-8 outline-none sm:p-10">
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-lime text-ink">
          <Check aria-hidden className="size-6" />
        </span>
        <h3 className="display-md mt-6">Thanks, {values.firstName}. Your request is in.</h3>
        <p className="mt-4 leading-relaxed text-mute">
          We&rsquo;ve received your details and will be in touch at <span className="text-bone">{values.email}</span> or{" "}
          <span className="text-bone">{values.phone}</span> to confirm a time for your free consultation. Your
          consultation isn&rsquo;t booked until we&rsquo;ve confirmed it with you.
        </p>
      </div>
    );
  }

  const fieldCls = (k: keyof Values) =>
    cn(
      "w-full rounded-[2px] border bg-ink px-4 py-3.5 text-bone placeholder:text-mute-2 transition-colors focus:border-lime focus:outline-none",
      errors[k] ? "border-danger" : "border-line-2 hover:border-mute-2",
    );

  const Err = ({ k }: { k: keyof Values }) =>
    errors[k] ? (
      <p id={`${id}-${k}-err`} className="mt-2 flex items-center gap-1.5 text-sm text-danger">
        <AlertCircle aria-hidden className="size-4 shrink-0" />
        {errors[k]}
      </p>
    ) : null;

  const describedBy = (k: keyof Values) => (errors[k] ? `${id}-${k}-err` : undefined);

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="space-y-6" aria-describedby={intro ? `${id}-intro` : undefined}>
      {intro && (
        <p id={`${id}-intro`} className="text-mute">
          {intro}
        </p>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        {(["firstName", "lastName"] as const).map((k) => (
          <div key={k}>
            <label htmlFor={`${id}-${k}`} className="mb-2 block text-sm font-medium">
              {k === "firstName" ? "First name" : "Last name"}
            </label>
            <input
              id={`${id}-${k}`}
              data-field={k}
              name={k}
              autoComplete={k === "firstName" ? "given-name" : "family-name"}
              value={values[k]}
              onChange={(e) => set(k, e.target.value)}
              onBlur={() => blur(k)}
              aria-invalid={!!errors[k]}
              aria-describedby={describedBy(k)}
              className={fieldCls(k)}
            />
            <Err k={k} />
          </div>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-email`} className="mb-2 block text-sm font-medium">
            Email
          </label>
          <input
            id={`${id}-email`}
            data-field="email"
            type="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            onBlur={() => blur("email")}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy("email")}
            className={fieldCls("email")}
          />
          <Err k="email" />
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className="mb-2 block text-sm font-medium">
            Phone
          </label>
          <input
            id={`${id}-phone`}
            data-field="phone"
            type="tel"
            name="phone"
            autoComplete="tel"
            inputMode="tel"
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
            onBlur={() => blur("phone")}
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy("phone")}
            className={fieldCls("phone")}
          />
          <Err k="phone" />
        </div>
      </div>

      <div>
        <label htmlFor={`${id}-goal`} className="mb-2 block text-sm font-medium">
          Main fitness goal
        </label>
        <select
          id={`${id}-goal`}
          data-field="goal"
          name="goal"
          value={values.goal}
          onChange={(e) => set("goal", e.target.value)}
          onBlur={() => blur("goal")}
          aria-invalid={!!errors.goal}
          aria-describedby={describedBy("goal")}
          className={cn(fieldCls("goal"), "appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10", !values.goal && "text-mute-2")}
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23a09f97' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
          }}
        >
          <option value="" disabled>
            Select your main goal
          </option>
          {goals.map((g) => (
            <option key={g} value={g} className="text-bone">
              {g}
            </option>
          ))}
        </select>
        <Err k="goal" />
      </div>

      <fieldset aria-describedby={describedBy("availability")}>
        <legend className="mb-3 text-sm font-medium">When suits you for a consultation?</legend>
        <div className="grid grid-cols-2 gap-3">
          {availability.map((slot, i) => {
            const on = values.availability.includes(slot);
            return (
              <label
                key={slot}
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-[2px] border px-4 py-3.5 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-lime",
                  on ? "border-lime bg-lime/10 text-bone" : "border-line-2 text-mute hover:border-mute-2",
                  errors.availability && !on && "border-danger/70",
                )}
              >
                <input
                  type="checkbox"
                  className="sr-only"
                  data-field={i === 0 ? "availability" : undefined}
                  checked={on}
                  onChange={() => {
                    toggleSlot(slot);
                    setTouched((t) => ({ ...t, availability: true }));
                  }}
                />
                <span
                  aria-hidden
                  className={cn(
                    "flex size-4 shrink-0 items-center justify-center rounded-[2px] border",
                    on ? "border-lime bg-lime text-ink" : "border-mute-2",
                  )}
                >
                  {on && <Check className="size-3" strokeWidth={3} />}
                </span>
                {slot}
              </label>
            );
          })}
        </div>
        <Err k="availability" />
      </fieldset>

      {/* Spam honeypot */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Leave this empty
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div ref={statusRef} tabIndex={-1} className="outline-none" aria-live="polite">
        {status === "error" && (
          <p role="alert" className="flex gap-3 border border-danger/50 bg-danger/10 p-4 text-sm leading-relaxed">
            <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0 text-danger" />
            <span>
              Something went wrong sending your request. Please try again
              {contact.phone || contact.email ? (
                <>
                  , or contact us directly{contact.phone && <> on {contact.phone}</>}
                  {contact.email && <> at {contact.email}</>}
                </>
              ) : null}
              .
            </span>
          </p>
        )}
        {status === "unconfigured" && (
          <p role="alert" className="flex gap-3 border border-line-2 bg-ink-2 p-4 text-sm leading-relaxed text-mute">
            <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0 text-lime" />
            <span>
              Online requests aren&rsquo;t connected yet, so your details have not been sent.
              {contact.phone || contact.email ? (
                <>
                  {" "}
                  Please contact us directly{contact.phone && <> on {contact.phone}</>}
                  {contact.email && <> at {contact.email}</>}.
                </>
              ) : null}
              {process.env.NODE_ENV !== "production" && (
                <span className="mt-2 block text-xs text-mute-2">Developer: set NEXT_PUBLIC_FORM_ENDPOINT to enable submissions.</span>
              )}
            </span>
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="group inline-flex w-full items-center justify-center gap-3 rounded-[2px] bg-lime px-7 py-4 font-display font-semibold text-ink transition-colors hover:bg-lime-2 disabled:cursor-wait disabled:opacity-70"
      >
        {status === "submitting" ? (
          <>
            <Loader2 aria-hidden className="size-4 animate-spin" />
            Sending your request
          </>
        ) : (
          <>
            Request my free consultation
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
          </>
        )}
      </button>
      <p className="text-center text-xs leading-relaxed text-mute-2">
        Your details are only used to arrange your consultation.
      </p>
    </form>
  );
}
