"use client";

import { ETargets, PHONE_DISPLAY, PHONE_TEL } from "@/constants/site";
import { ymFunc } from "@/helpers";

import styles from "./privacy.module.scss";

export function PrivacyPhoneLink() {
  return (
    <a
      className={styles.privacy__link}
      href={`tel:${PHONE_TEL}`}
      onClick={() => ymFunc(ETargets.Phone)}
    >
      {PHONE_DISPLAY}
    </a>
  );
}
