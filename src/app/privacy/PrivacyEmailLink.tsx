"use client";

import { ETargets, SITE_EMAIL } from "@/constants/site";
import { ymFunc } from "@/helpers";

import styles from "./privacy.module.scss";

export function PrivacyEmailLink() {
  return (
    <a
      className={styles.privacy__link}
      href={`mailto:${SITE_EMAIL}`}
      onClick={() => ymFunc(ETargets.Email)}
    >
      {SITE_EMAIL}
    </a>
  );
}
