"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { useActionState, useEffect, useRef, type MouseEvent } from "react";
import {
  initialContactState,
  type ContactAction,
  type ContactMode,
} from "@/app/say-hello/form-state";
import { Button } from "@/components/ui/Button";
import { contact } from "@/content/contact";
import { gh2Edge } from "@/content/gh2-edge";

const { fields } = contact;
const fieldBackground = "bg-white/30";
const fieldClass = `mt-2 w-full min-w-0 rounded-lg border-0 ${fieldBackground} px-3.5 py-3 text-ink aria-invalid:bg-red-100/55`;
const chipClass = `flex min-h-11 cursor-pointer items-center rounded-full border border-ink/20 ${fieldBackground} px-3.5 py-2 text-sm font-semibold leading-tight text-ink transition-colors peer-checked:border-gold-ink peer-checked:bg-gold peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold-ink`;

const textFields = [
  {
    name: "name",
    type: "text",
    autocomplete: "name",
    required: true,
    maxLength: 160,
  },
  {
    name: "email",
    type: "email",
    autocomplete: "email",
    required: true,
    maxLength: 254,
  },
  {
    name: "phone",
    type: "tel",
    autocomplete: "tel",
    required: false,
    maxLength: 80,
  },
] as const;

const fieldIds = {
  name: "contact-name",
  email: "contact-email",
  phone: "contact-phone",
  topics: "contact-topics",
  message: "contact-message",
  consent: "contact-consent",
} satisfies Record<keyof typeof fields, string>;

function focusField(event: MouseEvent<HTMLAnchorElement>) {
  const field = document.getElementById(event.currentTarget.hash.slice(1));
  if (!field) return;
  event.preventDefault();
  field.focus({ preventScroll: true });
  field.scrollIntoView({ block: "center" });
}

export function ContactForm({
  submitAction,
  mode = "contact",
}: {
  submitAction: ContactAction;
  mode?: ContactMode;
}) {
  const notify = mode === "gh2-edge";
  const [state, action, pending] = useActionState(
    submitAction,
    initialContactState,
    notify ? "/gh2-edge" : "/say-hello",
  );
  const feedback = useRef<HTMLDivElement>(null);
  const { status, attempt, values, errors } = state;

  useEffect(() => {
    if (status !== "idle") feedback.current?.focus();
  }, [status, attempt]);

  const invalid = status === "invalid";
  const success = status === "success";
  const failure = status === "error";

  return (
    <form
      id="contact-form"
      action={action}
      noValidate
      aria-label={notify ? gh2Edge.button : contact.hero.eyebrow}
      aria-busy={pending || undefined}
      className="rounded-card bg-paper/56 p-5 text-ink backdrop-blur-xl transition-colors duration-300 focus-within:bg-paper/72 has-[[aria-invalid=true]]:bg-paper/85 sm:p-8"
    >
      <div
        role={success ? "status" : "alert"}
        ref={feedback}
        tabIndex={-1}
      >
        {success && (
          <div className="grid justify-items-start gap-3 py-8">
            <span className="grid size-12 place-items-center rounded-full bg-turquoise text-white">
              <Check size={22} aria-hidden />
            </span>
            <p className="text-2xl font-medium tracking-tight">
              {notify ? "You're on the list." : "Thank you. Message sent."}
            </p>
            <p className="max-w-sm text-muted">
              {notify
                ? "We will email you the dates, the fee and an invitation to a short introductory call."
                : contact.success}
            </p>
          </div>
        )}
        {(invalid || failure) && (
          <div className="mb-6 rounded-lg border border-red-800 bg-paper p-4 text-red-900">
            {failure ? (
              <p>{contact.error}</p>
            ) : (
              <ul className="list-disc space-y-1 pl-5">
                {Object.entries(errors ?? {}).map(([field, messages]) => (
                  <li key={field}>
                    <Link
                      href={`#${fieldIds[field as keyof typeof fieldIds]}`}
                      prefetch={false}
                      onClick={focusField}
                      className="underline underline-offset-2"
                    >
                      {messages[0]}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
      {!success && (
        <div key={attempt} className="grid gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            {(notify ? textFields.slice(0, 2) : textFields).map(
              ({ name, type, autocomplete, required, maxLength }) => {
                const id = fieldIds[name];
                return (
                  <div
                    key={name}
                    className={
                      name === "phone" ? "min-w-0 sm:col-span-2" : "min-w-0"
                    }
                  >
                    <label htmlFor={id} className="font-semibold">
                      {fields[name]}
                      {required && <span aria-hidden="true">*</span>}
                    </label>
                    <input
                      id={id}
                      name={name}
                      type={type}
                      autoComplete={autocomplete}
                      required={required}
                      maxLength={maxLength}
                      defaultValue={values?.[name]}
                      aria-invalid={errors?.[name] ? true : undefined}
                      aria-describedby={
                        errors?.[name] ? `${id}-error` : undefined
                      }
                      className={fieldClass}
                    />
                    {errors?.[name]?.[0] && (
                      <span
                        id={`${id}-error`}
                        className="mt-1 block text-sm text-red-900"
                      >
                        {errors[name][0]}
                      </span>
                    )}
                  </div>
                );
              },
            )}
          </div>
          {!notify && (
            <>
              <fieldset
                id={fieldIds.topics}
                tabIndex={-1}
                className="min-w-0"
                aria-describedby={
                  errors?.topics ? "contact-topics-error" : undefined
                }
              >
                <legend className="mb-2 font-semibold">{fields.topics}</legend>
                <div className="flex flex-wrap gap-2">
                  {contact.topics.map((topic) => (
                    <label key={topic} className="relative">
                      <input
                        type="checkbox"
                        name="topics"
                        value={topic}
                        defaultChecked={values?.topics.includes(topic)}
                        className="peer sr-only"
                      />
                      <span className={chipClass}>{topic}</span>
                    </label>
                  ))}
                </div>
                {errors?.topics?.[0] && (
                  <p
                    id="contact-topics-error"
                    className="mt-1 text-sm text-red-900"
                  >
                    {errors.topics[0]}
                  </p>
                )}
              </fieldset>
              <div>
                <label htmlFor={fieldIds.message} className="font-semibold">
                  {fields.message}
                  <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id={fieldIds.message}
                  name="message"
                  rows={4}
                  required
                  maxLength={4000}
                  defaultValue={values?.message}
                  aria-invalid={errors?.message ? true : undefined}
                  aria-describedby={
                    errors?.message ? "contact-message-error" : undefined
                  }
                  className={`${fieldClass} block resize-y`}
                />
                {errors?.message?.[0] && (
                  <span
                    id="contact-message-error"
                    className="mt-1 block text-sm text-red-900"
                  >
                    {errors.message[0]}
                  </span>
                )}
              </div>
              <div>
                <label
                  htmlFor={fieldIds.consent}
                  className="flex min-h-11 cursor-pointer items-center gap-3"
                >
                  <input
                    id={fieldIds.consent}
                    name="consent"
                    type="checkbox"
                    value="yes"
                    required
                    defaultChecked={values?.consent}
                    aria-invalid={errors?.consent ? true : undefined}
                    aria-describedby={
                      errors?.consent ? "contact-consent-error" : undefined
                    }
                    className="size-5 shrink-0 accent-gold"
                  />
                  <span>{fields.consent}</span>
                </label>
                {errors?.consent?.[0] && (
                  <p
                    id="contact-consent-error"
                    className="text-sm text-red-900"
                  >
                    {errors.consent[0]}
                  </p>
                )}
              </div>
            </>
          )}
          <Button
            type="submit"
            disabled={pending}
            variant="gold"
            arrow
            className="justify-self-start disabled:opacity-60"
          >
            {pending ? "Sending…" : notify ? gh2Edge.button : contact.button}
          </Button>
        </div>
      )}
    </form>
  );
}
