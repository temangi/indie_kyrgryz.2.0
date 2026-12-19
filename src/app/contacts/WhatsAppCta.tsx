"use client";

import { WhatsappLogo } from "@phosphor-icons/react/WhatsappLogo";
import { sendGAEvent } from "@next/third-parties/google";
import styles from "./contacts.module.scss";

type Props = { href: string; phoneDisplay: string };

/** Main call to action on the contacts page. Same GA event as the footer button. */
export function WhatsAppCta({ href, phoneDisplay }: Props) {
  return (
    <div className={styles.whatsapp}>
      <a
        className={styles.whatsappButton}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => sendGAEvent("event", "whatsapp_click")}
      >
        <WhatsappLogo size={26} weight="fill" aria-hidden="true" />
        Message us on WhatsApp
      </a>
      <p className={styles.whatsappHint}>
        {phoneDisplay} · we usually reply the same day
      </p>
    </div>
  );
}
