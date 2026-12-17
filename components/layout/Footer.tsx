import Link from "next/link";
import { Fragment } from "react";
import { site } from "@/content/site";
import styles from "./Footer.module.css";

/**
 * Global footer, as Jae built it in his Replit project (Dec 2026): a
 * positioning line, an Explore column beside a short regulatory summary, and a
 * strip of filings. No wordmark row and no cursor grain here.
 */
export function Footer() {
  const { footer } = site;

  return (
    <div className={styles.wrap}>
      <div className={styles.positioning}>
        <div className={styles.container}>
          <p>{footer.positioning}</p>
        </div>
      </div>

      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.grid}>
            <div className={styles.cols}>
              <nav aria-label={footer.exploreTitle}>
                <h2 className={styles.colTitle}>{footer.exploreTitle}</h2>
                <ul>
                  {footer.explore.map(({ href, label }) => (
                    <li key={href}>
                      <Link prefetch={false} href={href}>
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className={styles.summary}>
              <p className={styles.lead}>{footer.lead}</p>
              {footer.summary.map(({ text, ...rest }) => (
                <p key={text}>
                  {rest.strong && <strong>{rest.strong}</strong>}
                  {text}
                </p>
              ))}
              <div className={styles.ctaRow}>
                <Link
                  prefetch={false}
                  href={footer.fullLink.href}
                  className={styles.fullLink}
                >
                  {footer.fullLink.label}
                </Link>
              </div>
              <p className={styles.copyright}>{footer.copyright}</p>
            </div>
          </div>

          <div className={styles.topbar}>
            <div className={styles.topbarLinks}>
              {footer.filings.map(({ label, href }, index) => (
                <Fragment key={label}>
                  {index > 0 && <span aria-hidden="true">|</span>}
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    {label}
                  </a>
                </Fragment>
              ))}
            </div>
            <div className={styles.topbarMeta}>
              {footer.registration.text} (
              <a
                href={footer.registration.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {footer.registration.linkLabel}
              </a>
              )
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
