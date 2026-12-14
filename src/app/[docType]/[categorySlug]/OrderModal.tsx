"use client";

import { useState, useEffect } from "react";
import { ymFunc } from "@/helpers";
import { ETargets } from "@/constants/site";

import styles from "./OrderModal.module.scss";

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string | null;
}

export function OrderModal({ isOpen, onClose, productName }: OrderModalProps) {
  const [copied, setCopied] = useState(false);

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

  if (!isOpen || !productName) return null;

  const message = `Здравствуйте! Меня интересует оформление документов на товар: ${productName}. Подскажите стоимость и сроки?`;
  const encodedMessage = encodeURIComponent(message);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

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
            Товар: <strong style={{ fontWeight: 600 }}>{productName}</strong>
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
            href={`https://t.me/verix_order_bot?text=${encodedMessage}`}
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

        <div className={styles.modal__clipboard}>
          <p className={styles.modal__clipboardText}>{message}</p>
          <button onClick={handleCopy} className={styles.modal__copyBtn}>
            {copied ? "Скопировано ✓" : "Скопировать текст"}
          </button>
        </div>
      </div>
    </div>
  );
}
