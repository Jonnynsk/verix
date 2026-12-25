"use client";

import { ETargets, SITE_EMAIL } from "@/constants/site";
import { ymFunc } from "@/helpers";

import styles from "./Footer.module.scss";

export function FooterEmailLink() {
  return (
    <a
      className={styles.footer__contactValue}
      href={`mailto:${SITE_EMAIL}`}
      onClick={() => ymFunc(ETargets.Email)}
    >
      {SITE_EMAIL}
    </a>
  );
}
