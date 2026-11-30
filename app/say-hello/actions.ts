"use server";

import { z } from "zod";
import { contact } from "@/content/contact";
import { gh2Edge } from "@/content/gh2-edge";
import { site } from "@/content/site";
import type { ContactMode, ContactState, ContactValues } from "./form-state";

const identitySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Enter your name.")
    .max(160, "Use 160 characters or fewer for your name."),
  email: z
    .string()
    .trim()
    .min(1, "Enter your email address.")
    .max(254, "Use 254 characters or fewer for your email address.")
    .pipe(z.email("Enter a valid email address.")),
});

const gh2Topic = gh2Edge.hero.eyebrow;
const notificationSchema = identitySchema.extend({
  topics: z.array(z.literal(gh2Topic)).length(1),
});

const enquirySchema = identitySchema.extend({
  phone: z
    .string()
    .trim()
    .max(80, "Use 80 characters or fewer for your phone number."),
  topics: z.array(z.enum(contact.topics, "Choose an available topic.")),
  message: z
    .string()
    .trim()
    .min(1, "Enter a message.")
    .max(4000, "Use 4,000 characters or fewer for your message."),
  consent: z
    .boolean()
    .refine(Boolean, "Agree to be contacted about your enquiry."),
});

function readText(form: FormData, name: string) {
  const value = form.get(name);
  return typeof value === "string" ? value : "";
}

async function deliverEnquiry(
  {
    name,
    email,
    phone,
    topics,
    message,
  }: Pick<ContactValues, "name" | "email" | "topics"> &
    Partial<Pick<ContactValues, "phone" | "message">>,
  subjectLabel: string,
) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_TO?.trim();

  if (!apiKey || !to) {
    process.stdout.write(
      `[contact enquiry] ${JSON.stringify({ name, email, phone, topics, message })}\n`,
    );
    return true;
  }

  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    phone && `Phone: ${phone}`,
    topics.length && `Topics: ${topics.join(", ")}`,
    message && `Message:\n${message}`,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from:
          process.env.RESEND_FROM?.trim() ||
          `${site.name} <onboarding@resend.dev>`,
        to: [to],
        reply_to: email,
        subject: `${site.name} · ${subjectLabel}`,
        text,
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      console.error(
        "[contact enquiry] Resend rejected the email",
        response.status,
      );
    }
    return response.ok;
  } catch {
    console.error("[contact enquiry] Could not reach Resend");
    return false;
  }
}

export async function submitContact(
  mode: ContactMode,
  previous: ContactState,
  form: FormData,
): Promise<ContactState> {
  const attempt = (previous?.attempt ?? 0) + 1;
  const notify = mode === "gh2-edge";
  const values: ContactValues = {
    name: readText(form, "name"),
    email: readText(form, "email"),
    phone: readText(form, "phone"),
    topics: notify
      ? [gh2Topic]
      : Array.from(new Set(form.getAll("topics").map(String))),
    message: readText(form, "message"),
    consent: form.get("consent") === "yes",
  };

  const schema = notify ? notificationSchema : enquirySchema;
  const result = schema.safeParse(values);
  if (!result.success) {
    return {
      status: "invalid",
      attempt,
      values: {
        name: values.name.slice(0, 160),
        email: values.email.slice(0, 254),
        phone: values.phone.slice(0, 80),
        topics: values.topics.filter((topic) => contact.topics.includes(topic)),
        message: values.message.slice(0, 4000),
        consent: values.consent,
      },
      errors: z.flattenError(result.error).fieldErrors,
    };
  }

  return (await deliverEnquiry(
    result.data,
    notify ? gh2Topic : contact.hero.eyebrow,
  ))
    ? { status: "success", attempt }
    : { status: "error", attempt, values };
}
