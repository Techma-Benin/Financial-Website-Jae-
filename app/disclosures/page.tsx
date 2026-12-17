import { redirect } from "next/navigation";

/** Jae's site also answers on /disclosures; the document lives at /legal/disclosures. */
export default function DisclosuresRedirect() {
  redirect("/legal/disclosures");
}
