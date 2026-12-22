"use client";

import { ETargets, PHONE_DISPLAY, PHONE_TEL } from "@/constants/site";
import { ymFunc } from "@/helpers";

import styles from "./Footer.module.scss";

export function FooterPhoneLink() {
  return (
    <a
      className={styles.footer__contactValue}
      href={`tel:${PHONE_TEL}`}
      onClick={() => ymFunc(ETargets.Phone)}
    >
      {PHONE_DISPLAY}
    </a>
  );
}
