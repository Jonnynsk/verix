"use client";

import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { ymFunc } from "@/helpers";
import { ETargets } from "@/constants/site";

import styles from "./OrderModal.module.scss";

type OrderModalVariant = "order" | "consult";

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName?: string | null;
  variant?: OrderModalVariant;
}

export function OrderModal({
  isOpen,
  onClose,
  productName = null,
  variant = "order",
}: OrderModalProps) {
  const titleId = useId();
  const descriptionId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusable = dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || active === dialog)) {
        event.preventDefault();
        last.focus();
        return;
      }

      if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocusedRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isConsult = variant === "consult";
  const message = isConsult
    ? "Здравствуйте! Нужна консультация по оформлению документов. Подскажите стоимость и сроки?"
    : productName
      ? `Здравствуйте! Меня интересует оформление документов на товар: ${productName}. Подскажите стоимость и сроки?`
      : "Здравствуйте! Моего товара нет в списке. Подскажите, какой документ нужен, стоимость и сроки?";
  const encodedMessage = encodeURIComponent(message);

  return createPortal(
    <div className={styles.modal}>
      <div className={styles.modal__overlay} onClick={onClose} />
      <div
        ref={dialogRef}
        className={styles.modal__content}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        tabIndex={-1}
      >
        <button
          type="button"
          onClick={onClose}
          className={styles.modal__close}
          aria-label="Закрыть"
        >
          ×
        </button>

        <header className={styles.modal__header}>
          <h2 id={titleId} className={styles.modal__title}>
            {isConsult ? "Консультация" : "Оставить заявку"}
          </h2>
          <p id={descriptionId} className={styles.modal__product}>
            {isConsult ? (
              "Выберите удобный способ связи — подскажем документ, стоимость и сроки"
            ) : productName ? (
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
    </div>,
    document.body,
  );
}
