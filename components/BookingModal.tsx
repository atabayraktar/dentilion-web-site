"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import ContactForm from "./ContactForm";

/** Every a[data-book] ("Randevu Al") opens the contact form in a native <dialog> (focus trap, Esc, scroll lock);
 * without JS the link still goes to the contact section. */
export default function BookingModal({ locale, title, close: closeLabel }: { locale: Locale; title: string; close: string }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const [shown, setShown] = useState(false);
  const [key, setKey] = useState(0);
  const closing = useRef(false);

  const close = () => {
    const d = dlg.current;
    if (!d?.open) return;
    closing.current = true;
    setShown(false);
    const finish = () => {
      d.removeEventListener("transitionend", onEnd);
      clearTimeout(t);
      if (closing.current) d.close();
    };
    const onEnd = (e: TransitionEvent) => e.target === d && e.propertyName === "opacity" && finish();
    d.addEventListener("transitionend", onEnd);
    const t = setTimeout(finish, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 500);
  };
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (!(e.target as Element).closest?.("a[data-book]")) return;
      e.preventDefault();
      e.stopPropagation();
      document.querySelectorAll<HTMLDialogElement>("dialog[open]").forEach((d) => d.close());
      closing.current = false;
      setKey((k) => k + 1);
      dlg.current?.showModal();
      requestAnimationFrame(() => setShown(true));
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <dialog
      ref={dlg}
      aria-label={title}
      onCancel={(e) => { e.preventDefault(); close(); }}
      onClick={(e) => e.target === dlg.current && close()}
      onClose={() => setShown(false)}
      className={`m-auto max-h-[calc(100dvh-1.5rem)] w-[min(94vw,36rem)] max-w-none overflow-visible overscroll-contain bg-transparent p-0 text-text backdrop:bg-black/50 backdrop:backdrop-blur-[6px] backdrop:transition-opacity backdrop:duration-300 ${shown ? "backdrop:opacity-100" : "backdrop:opacity-0"} transition-[opacity,transform] duration-300 motion-reduce:transition-none ${shown ? "translate-y-0 scale-100 opacity-100" : "translate-y-4 opacity-0 md:scale-95 max-md:scale-100"}`}
    >
      <div className="relative flex max-h-[calc(100dvh-1.5rem)] flex-col">
        <ContactForm key={key} locale={locale} compact />
        <button type="button" onClick={close} aria-label={closeLabel} className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-ui border border-text/20 bg-bg text-xl leading-none transition hover:border-accent hover:text-accent">×</button>
      </div>
    </dialog>
  );
}
