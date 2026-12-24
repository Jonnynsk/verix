import type { Metadata } from "next";
import Link from "next/link";

import { SERVICES_HUB_PATH } from "@/constants/services-nav";

import styles from "./not-found.module.scss";

export const metadata: Metadata = {
  title: "Страница не найдена",
  description:
    "Запрошенная страница не существует. Вернитесь на главную или выберите услугу сертификационного центра ВЕРИКС.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <section className={styles.notFound} aria-labelledby="not-found-title">
      <div className={styles.notFound__inner}>
        <p className={styles.notFound__code} aria-hidden>
          404
        </p>
        <h1 id="not-found-title" className={styles.notFound__title}>
          Страница не найдена
        </h1>
        <p className={styles.notFound__lead}>
          Такой страницы нет или ссылка устарела. Вернитесь на главную или
          выберите нужную услугу — поможем с документами для маркетплейсов.
        </p>
        <div className={styles.notFound__actions}>
          <Link href="/" className={styles.notFound__ctaPrimary}>
            На главную
          </Link>
          <Link
            href={SERVICES_HUB_PATH}
            className={styles.notFound__ctaSecondary}
          >
            Все услуги
          </Link>
        </div>
      </div>
    </section>
  );
}
