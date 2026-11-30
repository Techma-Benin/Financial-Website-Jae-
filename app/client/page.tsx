import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { portal } from "@/content/portal";
import { pageMetadata } from "@/lib/metadata";

const { login } = portal;
const inputClass =
  "mt-2 block min-h-12 w-full rounded-xl border border-muted/80 bg-white px-4 text-base text-ink";

export const metadata = pageMetadata({
  ...login,
  path: "/client",
  noindex: true,
});

export default function ClientPage() {
  return (
    <section className="page-hero" aria-labelledby="client-login-title">
      <Container className="grid items-center gap-12 md:grid-cols-12 lg:gap-16">
        <div className="min-w-0 md:col-span-5">
          <p className="mb-6 inline-flex rounded-full border border-line bg-mist px-3 py-1.5 text-sm font-semibold text-cobalt">
            {portal.badge}
          </p>
          <h1 id="client-login-title" className="heading">
            {login.headline}
          </h1>
          <p className="mt-4 max-w-md text-pretty text-lg text-muted">
            {login.intro}
          </p>
          <div className="mt-8 grid max-w-md gap-5">
            <div>
              <label htmlFor="preview-email" className="text-sm font-semibold">
                {login.email}
              </label>
              <input
                id="preview-email"
                type="email"
                autoComplete="off"
                spellCheck={false}
                className={inputClass}
              />
            </div>
            <div>
              <label
                htmlFor="preview-password"
                className="text-sm font-semibold"
              >
                {login.password}
              </label>
              <input
                id="preview-password"
                type="password"
                autoComplete="off"
                className={inputClass}
              />
            </div>
            <ButtonLink
              href="/client/dashboard"
              prefetch={false}
              className="w-full justify-between"
            >
              {login.submit}
            </ButtonLink>
            <button
              type="button"
              disabled
              className="min-h-11 w-fit cursor-not-allowed text-sm font-semibold text-muted opacity-70"
            >
              {login.forgot}
            </button>
          </div>
        </div>
        <figure className="overflow-hidden rounded-card border border-line bg-mist md:col-span-7">
          <Image
            src={`/images/${login.image}.webp`}
            alt="Three people meeting around a work table."
            width={1125}
            height={750}
            sizes="(max-width: 767px) 92vw, (max-width: 1376px) 53vw, 710px"
            className="h-auto w-full"
          />
          <figcaption className="subheading max-w-xl p-6 md:p-8">
            {login.imageText}
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
