"use client";

import { useState } from "react";
import styles from "../Reviews.module.scss";

/** Texts longer than this get clamped with a Read more toggle. */
const LONG_REVIEW = 260;

export function ReviewText({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  const isLong = text.length > LONG_REVIEW;

  return (
    <>
      <p className={`${styles.text} ${isLong && !open ? styles.textClamped : ""}`}>
        {text}
      </p>
      {isLong && (
        <button
          type="button"
          className={styles.readMore}
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
        >
          {open ? "Show less" : "Read more"}
        </button>
      )}
    </>
  );
}
