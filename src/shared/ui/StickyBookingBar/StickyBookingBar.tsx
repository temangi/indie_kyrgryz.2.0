"use client";

import { useEffect, useState } from "react";
import { WhatsappLogo } from "@phosphor-icons/react/WhatsappLogo";
import { useModalStore, useOpenBurgerStore } from "@/src/shared/model/useModalStore";
import { trackWhatsAppClick, whatsappUrlForTour } from "@/src/shared/lib/whatsapp";
import styles from "./StickyBookingBar.module.scss";

type Props = {
  tourName: string;
  price?: string;
  duration: string;
};

/** Phones only: price and contact buttons pinned to the bottom once the hero is scrolled past. */
export function StickyBookingBar({ tourName, price, duration }: Props) {
  const openModal = useModalStore((state) => state.openModal);
  const isModalOpen = useModalStore((state) => state.isOpen);
  const isBurgerOpen = useOpenBurgerStore((state) => state.isOpen);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const pastHero = window.scrollY > window.innerHeight * 0.6;
      // Hide at the very bottom so the bar never covers the footer.
      const atFooter =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 160;
      setVisible(pastHero && !atFooter);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const shown = visible && !isModalOpen && !isBurgerOpen;

  return (
    <div
      className={`${styles.bar} ${shown ? styles.visible : ""}`}
      aria-hidden={!shown}
    >
      <div className={styles.info}>
        {price ? <span className={styles.price}>{price}</span> : null}
        <span className={styles.duration}>{duration}</span>
      </div>
      <a
        className={styles.whatsapp}
        href={whatsappUrlForTour(tourName)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={trackWhatsAppClick}
        aria-label={`Ask about ${tourName} on WhatsApp`}
        tabIndex={shown ? 0 : -1}
      >
        <WhatsappLogo size={24} weight="fill" aria-hidden="true" />
      </a>
      <button
        type="button"
        className={styles.book}
        onClick={() => openModal()}
        tabIndex={shown ? 0 : -1}
      >
        Book
      </button>
    </div>
  );
}
