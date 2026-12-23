"use client";

import { useEffect } from "react";
import { ymFunc } from "@/helpers";
import { ETargets } from "@/constants/site";

import styles from "./OrderModal.module.scss";

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string | null;
}

export function OrderModal({ isOpen, onClose, productName }: OrderModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleKeyDown);
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const message = productName
    ? `Здравствуйте! Меня интересует оформление документов на товар: ${productName}. Подскажите стоимость и сроки?`
    : "Здравствуйте! Не нашёл свой товар в списке. Подскажите, какой документ нужен, стоимость и сроки?";
  const encodedMessage = encodeURIComponent(message);

  return (
    <div className={styles.modal}>
      <div className={styles.modal__overlay} onClick={onClose} />
      <div className={styles.modal__content}>
        <button
          onClick={onClose}
          className={styles.modal__close}
          aria-label="Закрыть"
        >
          ×
        </button>

        <header className={styles.modal__header}>
          <h2 className={styles.modal__title}>Оставить заявку</h2>
          <p className={styles.modal__product}>
            {productName ? (
              <>
                Товар:{" "}
                <strong className={styles.modal__productName}>
                  {productName}
                </strong>
              </>
            ) : (
              "Напишите название товара — подскажем, какой документ нужен"
            )}
          </p>
        </header>

        <div className={styles.modal__actions}>
          <a
            href={`https://wa.me/79529037859?text=${encodedMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => ymFunc(ETargets.Whatsapp)}
            className={`${styles.modal__btn} ${styles["modal__btn--wa"]}`}
          >
            WhatsApp
          </a>
          <a
            href={`https://t.me/Jonnynsk7?text=${encodedMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => ymFunc(ETargets.Telegram)}
            className={`${styles.modal__btn} ${styles["modal__btn--tg"]}`}
          >
            Telegram
          </a>
          <a
            href="https://vk.me/verix_certificate"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => ymFunc(ETargets.Vkontakte)}
            className={`${styles.modal__btn} ${styles["modal__btn--vk"]}`}
          >
            ВКонтакте
          </a>
        </div>
      </div>
    </div>
  );
}
