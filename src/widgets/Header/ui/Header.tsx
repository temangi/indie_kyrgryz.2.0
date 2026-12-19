"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Navigation from "./nav";
import styles from "../Header.module.scss";
import {
  useModalStore,
  useOpenBurgerStore,
} from "@/src/shared/model/useModalStore";
import { usePathname } from "next/navigation";
import { WhatsappLogo } from "@phosphor-icons/react/WhatsappLogo";
import logoS from "@/public/images/logo.png";
import { navSocialLinks } from "./nav";
import { sendGAEvent } from "@next/third-parties/google";

const WHATSAPP_URL =
  "https://wa.me/996555203101?text=Hi%20Indie%20Kyrgyz%20Travel";

const trackWhatsApp = () => sendGAEvent("event", "whatsapp_click");

const Header = () => {
  const pathname = usePathname();
  const openModal = useModalStore((state) => state.openModal);
  const isOpenBurger = useOpenBurgerStore((state) => state.isOpen);
  const closeBurger = useOpenBurgerStore((state) => state.closeModal);
  const openBurger = useOpenBurgerStore((state) => state.openModal);
  /** Generic CTA when there is no single packaged tour on the page */
  const useSignUpLabel = !pathname?.startsWith("/tour/");
  const buttonText = useSignUpLabel ? "Sign up for a tour" : "Book this tour";
  /** Desktop bar is tight, so the booking button gets a shorter label there. */
  const desktopButtonText = useSignUpLabel ? "Book a tour" : "Book this tour";

  useEffect(() => {
    if (isOpenBurger) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpenBurger]);

  return (
    <>
      <header
        className={`${styles.header} ${isOpenBurger ? styles["is-active"] : ""}`}
      >
        <div className={styles.headerBlock}>
          <div className={styles.headerInner}>
            <Link
              href="/"
              className={styles.mainLogo}
              aria-label="Indie Kyrgyz Travel"
              onClick={closeBurger}
            >
              <Image
                src={logoS}
                alt="Indie Kyrgyz Travel logo"
                className={styles.logo}
                sizes="112px"
                quality={75}
              />
            </Link>
            <div className={`${styles.headerControllers}`}>
              <div className={styles.headerControllersWrapper}>
                <Navigation />
                <div className={styles.headerActions}>
                  <Link
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${styles.headerButton} ${styles.whatsAppButton}`}
                    aria-label="WhatsApp"
                    onClick={trackWhatsApp}
                  >
                    <WhatsappLogo size={22} weight="fill" aria-hidden="true" />
                    <span className={styles.whatsAppLabel}>WhatsApp</span>
                  </Link>
                  <button
                    type="button"
                    className={styles.headerButton}
                    onClick={() => openModal()}
                  >
                    <span className={styles.headerButtonLink}>
                      {desktopButtonText}
                    </span>
                  </button>
                </div>
              </div>
            </div>
            <div className={styles.mobileBar}>
              {/* Always visible on phones, next to the menu button. */}
              <Link
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mobileWhatsApp}
                aria-label="Message us on WhatsApp"
                onClick={trackWhatsApp}
              >
                <WhatsappLogo size={26} weight="fill" aria-hidden="true" />
              </Link>
              <button
                type="button"
                className={`${styles.hamburger} ${styles["hamburger--slider"]} ${isOpenBurger ? styles["is-active"] : ""}`}
                onClick={() => (isOpenBurger ? closeBurger() : openBurger())}
                aria-label="Toggle navigation"
                aria-expanded={isOpenBurger}
              >
                <span className={styles["hamburger-box"]}>
                  <span className={styles["hamburger-inner"]}></span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>
      <div
        className={`${styles.headerControllersMobile} ${isOpenBurger ? styles["is-active"] : ""}`}
        onClick={closeBurger}
      >
        <div
          className={styles.headerControllersWrapper}
          onClick={(e) => e.stopPropagation()}
        >
          <div className={styles.burgerBar}>
            <Link
              href="/"
              className={`${styles.mainLogo} ${styles.mainLogoBurger}`}
              aria-label="Indie Kyrgyz Travel"
              onClick={closeBurger}
            >
              <Image
                src={logoS}
                alt="Indie Kyrgyz Travel logo"
                className={styles.logo}
                sizes="112px"
                quality={75}
              />
            </Link>
            <button
              type="button"
              className={`${styles.hamburger} ${styles.closeIconf} ${styles["hamburger--slider"]} ${isOpenBurger ? styles["is-active"] : ""}`}
              onClick={closeBurger}
              aria-label="Close menu"
              aria-expanded={isOpenBurger}
            >
              <span className={styles["hamburger-box"]}>
                <span className={styles["hamburger-inner"]}></span>
              </span>
            </button>
          </div>
          <Navigation />
          <footer className={styles.mainFooter}>
            <nav className={styles.mainSocialLinks}>
              {navSocialLinks.map(({ href, icon, label }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image height={30} width={30} src={icon} alt={label} />
                </Link>
              ))}
            </nav>
            <Link
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.headerButton} ${styles.whatsAppButton}`}
              aria-label="WhatsApp"
              onClick={trackWhatsApp}
            >
              <WhatsappLogo size={22} weight="fill" aria-hidden="true" />
              <span className={styles.whatsAppLabel}>WhatsApp</span>
            </Link>
            <button
              type="button"
              className={styles.headerButton}
              onClick={() => openModal()}
            >
              <span className={styles.headerButtonLink}>
                {buttonText}
              </span>
            </button>
          </footer>
        </div>
      </div>
    </>
  );
};

export default Header;
