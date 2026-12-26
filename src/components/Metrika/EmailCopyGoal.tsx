"use client";

import { useEffect } from "react";

import { ETargets, SITE_EMAIL } from "@/constants/site";
import { ymFunc } from "@/helpers";

const COPY_DEDUPE_MS = 800;

function containsSiteEmail(text: string) {
  return text.replace(/\s+/g, "").toLowerCase().includes(SITE_EMAIL.toLowerCase());
}

function readClipboardText(event: ClipboardEvent) {
  try {
    return event.clipboardData?.getData("text/plain") ?? "";
  } catch {
    return "";
  }
}

function isSiteEmailLink(link: Element) {
  const href = link.getAttribute("href") ?? "";
  const email = href.replace(/^mailto:/i, "").split("?")[0];

  return containsSiteEmail(email);
}

export function EmailCopyGoal() {
  useEffect(() => {
    let lastTrackedAt = 0;

    const trackEmailCopy = () => {
      const now = Date.now();
      if (now - lastTrackedAt < COPY_DEDUPE_MS) {
        return;
      }

      lastTrackedAt = now;
      ymFunc(ETargets.Email);
    };

    const onCopy = (event: ClipboardEvent) => {
      const clipboardText = readClipboardText(event);
      const selectedText = window.getSelection()?.toString() ?? "";

      if (containsSiteEmail(clipboardText) || containsSiteEmail(selectedText)) {
        trackEmailCopy();
      }
    };

    // Пункт «Копировать адрес электронной почты» не вызывает copy.
    // Перед меню снимаем mailto и выделяем текст, чтобы «Копировать» шло через copy.
    const onContextMenu = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }

      const link = target.closest("a[href^='mailto:']");
      if (!link || !isSiteEmailLink(link)) {
        return;
      }

      const href = link.getAttribute("href");
      if (!href) {
        return;
      }

      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(link);
      selection?.removeAllRanges();
      selection?.addRange(range);
      link.removeAttribute("href");

      const restore = () => {
        if (!link.getAttribute("href")) {
          link.setAttribute("href", href);
        }

        document.removeEventListener("pointerdown", restore, true);
        document.removeEventListener("keydown", restore, true);
        window.removeEventListener("blur", restore);
      };

      document.addEventListener("pointerdown", restore, true);
      document.addEventListener("keydown", restore, true);
      window.addEventListener("blur", restore);
    };

    document.addEventListener("copy", onCopy);
    document.addEventListener("contextmenu", onContextMenu);

    return () => {
      document.removeEventListener("copy", onCopy);
      document.removeEventListener("contextmenu", onContextMenu);
    };
  }, []);

  return null;
}
