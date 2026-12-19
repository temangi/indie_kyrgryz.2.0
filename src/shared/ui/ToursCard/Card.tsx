import styles from "@/src/widgets/Tours/Tours.module.scss";
import Link from "next/link";
import { ITour } from "@/src/widgets/Tours/constants/constants";
import Image from "next/image";
import { formatTourPrice } from "@/src/shared/lib/tourPrice";

type ToursCardProps = ITour & {
  showPrice?: boolean;
  /** When set, shows a Private / Group pill (e.g. on the all-tours page). */
  listingFormat?: "private" | "group";
};

export const ToursCard = ({
  slug,
  title,
  day,
  price,
  tag,
  img,
  href,
  showPrice = true,
  listingFormat,
}: ToursCardProps) => {
  const isTour = href === "tour";
  const priceLabel =
    showPrice && price ? formatTourPrice(price) ?? "Price on request" : undefined;
  const meta = [day, priceLabel].filter(Boolean).join(" · ");

  return (
    <div className={styles.cardMain}>
      <Link href={`/${href}/${slug}`} className={styles.card}>
        <Image
          src={img}
          alt={title}
          sizes="(max-width: 768px) 100vw, 50vw"
          className={styles.cardImage}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
        {listingFormat && (
          <div
            className={`${styles.cardFormat} ${
              listingFormat === "group"
                ? styles.cardFormat_group
                : styles.cardFormat_private
            }`}
          >
            {listingFormat === "group" ? "Group" : "Private"}
          </div>
        )}
        {tag && <div className={styles.cardTag}>{tag}</div>}

        <div className={styles.cardContent}>
          <h3 className={styles.cardTitle}>{title}</h3>
          {meta && <p className={styles.cardMeta}>{meta}</p>}
          <span className={styles.cardCta} aria-hidden="true">
            {isTour ? "View tour" : "Read the guide"} →
          </span>
        </div>
      </Link>
    </div>
  );
};
