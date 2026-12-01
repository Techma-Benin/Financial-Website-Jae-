import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { serviceFees } from "@/content/services";
import styles from "./ServiceFees.module.css";

export function ServiceFees() {
  return (
    <section
      id="fees"
      aria-labelledby="services-fees-title"
      className={styles.section}
    >
      <Container>
        <div className={styles.intro}>
          <div className={styles.title}>
            <Eyebrow className={styles.eyebrow}>{serviceFees.eyebrow}</Eyebrow>
            <h2 className="heading" id="services-fees-title">
              {serviceFees.heading}
            </h2>
          </div>
          <p className={styles.summary}>{serviceFees.text}</p>
        </div>
        <ul role="list" className={styles.models}>
          {serviceFees.models.map(({ figure, label, text }) => (
            <li key={label} className={styles.model}>
              <div className={styles.key}>
                <h3>{label}</h3>
                <p className={styles.figure}>{figure}</p>
              </div>
              <p className={styles.description}>{text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
