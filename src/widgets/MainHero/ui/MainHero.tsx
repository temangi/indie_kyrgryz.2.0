import styles from "../MainHero.module.scss";
import Image, { StaticImageData } from "next/image";
import type { ReactNode } from "react";

type MainHeroProps = {
  title: string;
  unTitle?: ReactNode;
  img: StaticImageData;
  /** Optional id on the main heading (e.g. skip links, in-page anchors). */
  titleId?: string;
  /** Tour detail: private vs fixed-date group departure. */
  listingFormat?: "private" | "group";
  /** Describes the photograph. Falls back to the heading. */
  imageAlt?: string;
  /** Short facts shown as chips under the title, e.g. "7 days", "From $960". */
  facts?: string[];
  /** Buttons under the text. */
  actions?: ReactNode;
};

const MainHero = ({
  title,
  unTitle,
  img,
  titleId,
  listingFormat,
  imageAlt,
  facts,
  actions,
}: MainHeroProps) => {
  return (
    <section className={styles.main}>
      <Image
        src={img}
        alt={imageAlt ?? `${title} — Kyrgyzstan travel with Indie Kyrgyz`}
        priority
        fetchPriority="high"
        quality={80}
        sizes="100vw"
        className={styles.main__bg}
      />
      <div className={styles.main__content}>
        <h1 className={styles.main__title} id={titleId}>
          {title}
        </h1>
        {listingFormat && (
          <p
            className={`${styles.main__format} ${
              listingFormat === "group"
                ? styles.main__format_group
                : styles.main__format_private
            }`}
            role="note"
            aria-label={
              listingFormat === "group"
                ? "Fixed-date group tour"
                : "Private tour"
            }
          >
            {listingFormat === "group" ? "Group tour" : "Private tour"}
          </p>
        )}
        {facts && facts.length > 0 && (
          <ul className={styles.main__facts} aria-label="Tour facts">
            {facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        )}
        {unTitle && <p className={styles.main__desc}>{unTitle}</p>}
        {actions}
      </div>
    </section>
  );
};

export default MainHero;
