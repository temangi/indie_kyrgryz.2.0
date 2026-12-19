"use client";

import Link from "next/link";
import { WhatsappLogo } from "@phosphor-icons/react/WhatsappLogo";
import { useModalStore } from "@/src/shared/model/useModalStore";
import { WHATSAPP_URL, trackWhatsAppClick } from "@/src/shared/lib/whatsapp";
import styles from "./HeroActions.module.scss";

type Primary =
  | { label: string; href: string }
  | { label: string; book: true };

type Props = {
  primary: Primary;
  whatsappHref?: string;
};

/** WhatsApp first, then the booking or browsing action. */
export function HeroActions({ primary, whatsappHref = WHATSAPP_URL }: Props) {
  const openModal = useModalStore((state) => state.openModal);

  return (
    <div className={styles.actions}>
      <a
        className={`${styles.button} ${styles.whatsapp}`}
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={trackWhatsAppClick}
      >
        <WhatsappLogo size={22} weight="fill" aria-hidden="true" />
        WhatsApp us
      </a>
      {"href" in primary ? (
        <Link className={`${styles.button} ${styles.primary}`} href={primary.href}>
          {primary.label}
        </Link>
      ) : (
        <button
          type="button"
          className={`${styles.button} ${styles.primary}`}
          onClick={() => openModal()}
        >
          {primary.label}
        </button>
      )}
    </div>
  );
}
