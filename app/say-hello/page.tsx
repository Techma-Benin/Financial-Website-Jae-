import { Check, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ContactForm } from "@/components/sections/ContactForm";
import { HazeSurface } from "@/components/ui/HazeSurface";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Headline } from "@/components/ui/Headline";
import { contact } from "@/content/contact";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { submitContact } from "./actions";

const hero = contact.hero;

export const metadata = pageMetadata({ ...hero, path: "/say-hello" });

export default function SayHelloPage() {
  return (
    <HazeSurface as="section" className="min-h-screen" >
      <Container className="grid gap-9 pb-20 pt-40 md:grid-cols-12 md:gap-x-8 lg:gap-x-12">
        <div className="min-w-0 md:col-span-5">
          <Eyebrow className="mb-6 text-white/70">{hero.eyebrow}</Eyebrow>
          <Headline
            as="h1"
            id="say-hello-title"
            text={hero.headline}
            className="display"
          />
          <ul className="mt-8 grid gap-4 border-t border-white/20 pt-6" role="list">
            {contact.reassurance.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Check
                  size={20}
                  className="mt-0.5 shrink-0 text-white"
                  aria-hidden
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 md:col-span-7">
          <div className="rounded-[2rem] bg-white p-2 text-ink shadow-2xl">
            <ContactForm submitAction={submitContact.bind(null, "contact")} />
          </div>
          <address className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm not-italic text-white/75">
            {(
              [
                [Mail, site.contact.email],
                [Phone, site.contact.phone],
                [MapPin, site.contact.location],
              ] as const
            ).map(([Icon, value]) => (
              <span className="flex min-w-0 items-center gap-2" key={value}>
                <Icon size={16} className="shrink-0 text-white" aria-hidden />
                <span className="break-all">{value}</span>
              </span>
            ))}
          </address>
        </div>
      </Container>
    </HazeSurface>
  );
}
