import { getImageProps } from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { portal } from "@/content/portal";
import { pageMetadata } from "@/lib/metadata";
import styles from "./ClientLogin.module.css";

const { login } = portal;
const inputClass =
  "mt-2 block min-h-12 w-full rounded-xl border border-white/40 bg-white/8 px-4 text-base text-white focus-visible:border-gold focus-visible:outline-gold";

export const metadata = pageMetadata({
  ...login,
  path: "/client",
  noindex: true,
});

export default function ClientPage() {
  const imageOptions = {
    alt: "",
    fill: true,
    quality: 90,
    loading: "eager",
    fetchPriority: "high",
    className: styles.photo,
  } as const;
  const { props: desktopPhoto } = getImageProps({
    ...imageOptions,
    src: `/images/${login.image}.webp`,
    sizes: "(min-width: 1760px) 1664px, 94vw",
  });
  const { props: mobilePhoto } = getImageProps({
    ...imageOptions,
    src: `/images/${login.image}-mobile.webp`,
    sizes: "94vw",
  });
  const photo = (
    <picture>
      <source
        media="(width < 48rem)"
        srcSet={mobilePhoto.srcSet}
        sizes={mobilePhoto.sizes}
      />
      <img {...desktopPhoto} alt="" />
    </picture>
  );

  return (
    <section className={styles.section} aria-labelledby="client-login-title">
      <div className={styles.composition}>
        <div className={styles.scene}>
          {photo}
          <div className={styles.defocus} aria-hidden="true">
            {photo}
          </div>
        </div>
        <div className={styles.panel}>
          <p className="mb-5 flex items-center gap-2 text-sm font-medium text-gold-light">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-gold"
            />
            {portal.badge}
          </p>
          <h1 id="client-login-title" className={styles.title}>
            {login.headline}
          </h1>
          <p className="mt-3 max-w-[32ch] text-pretty text-white/90">
            {login.intro}
          </p>
          <div className="mt-7 grid gap-4">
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
              variant="gold"
              arrow
              className={styles.submit}
            >
              {login.submit}
            </ButtonLink>
            <button
              type="button"
              disabled
              className="min-h-11 w-fit cursor-not-allowed text-sm font-medium text-white/55"
            >
              {login.forgot}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
