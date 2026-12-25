"use client";

import { useEffect } from "react";

import { ETargets, SITE_EMAIL } from "@/constants/site";
import { ymFunc } from "@/helpers";

function copiedTextContainsEmail(text: string) {
  return text.replace(/\s+/g, "").toLowerCase().includes(SITE_EMAIL.toLowerCase());
}

export function EmailCopyGoal() {
  useEffect(() => {
    const onCopy = (event: ClipboardEvent) => {
      const clipboardText = event.clipboardData?.getData("text/plain") ?? "";
      const selectedText = window.getSelection()?.toString() ?? "";

      if (
        copiedTextContainsEmail(clipboardText) ||
        copiedTextContainsEmail(selectedText)
      ) {
        ymFunc(ETargets.Email);
      }
    };

    document.addEventListener("copy", onCopy);

    return () => {
      document.removeEventListener("copy", onCopy);
    };
  }, []);

  return null;
}
