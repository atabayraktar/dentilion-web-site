"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

const norm = (p: string) => p.replace(/\/$/, "") || "/";
const GAP = 24;
let logoNav = false; // hash-less link to another page clicked: land at the very top of the new page
let smoothNav = ""; // hash of a link to another page, pending until that page is shown
const CONTENT = "h1, h2, h3, p, li, form, img, details, summary";

/** Same-page #anchors: the highest visible content of the section lands GAP below the header. Any user input (wheel, touch,
 * key, pointer) cancels our pending corrections for good, and once the user scrolls the target away the hash is dropped
 * (replaceState, no history entry), so nothing can pull the page back. Repeat clicks still scroll. */
export default function HashScroll() {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (logoNav) {
      logoNav = false;
      const top0 = () => scrollTo({ top: 0, behavior: "instant" });
      top0();
      requestAnimationFrame(top0);
      setTimeout(top0, 150);
    }
    const target = (id: string) => document.getElementById(decodeURIComponent(id));
    const headerBottom = () => document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
    const top = (el: HTMLElement) => {
      const sel = matchMedia("(max-width: 767px)").matches ? `${CONTENT}, [data-hash-top]` : CONTENT; // marker only where it stacks above the heading
      const tops = [...el.querySelectorAll(sel)]
        .filter((e) => !e.closest("[aria-hidden='true']")) // decorative layers (map tiles) can overflow above the heading
        .map((e) => e.getBoundingClientRect())
        .filter((r) => r.width > 0 && r.height > 0)
        .map((r) => r.top);
      return (tops.length ? Math.min(...tops) : el.getBoundingClientRect().top) + scrollY - headerBottom() - (el.id === "hakkimizda" ? GAP + 48 : GAP); // About opens a bit higher so the logo box has air above it
    };

    let id = "";
    let auto = false; // our own scroll is in flight
    let timer: ReturnType<typeof setTimeout> | undefined;
    const cancel = () => {
      auto = false;
      clearTimeout(timer);
    };
    const go = (smooth: boolean) => {
      const el = target(id);
      if (!el) return false;
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      auto = true;
      scrollTo({ top: top(el), behavior: smooth && !reduce ? "smooth" : "instant" });
      clearTimeout(timer);
      // One correction for late layout shifts (images, fonts), then we are done for good.
      // For smooth scrolls wait until the scroll has actually stopped (long distances take > 1s), then correct gently.
      const finish = () => {
        const t = target(id);
        if (auto && t && Math.abs(top(t) - scrollY) > 2) scrollTo({ top: top(t), behavior: smooth && !reduce ? "smooth" : "instant" });
        timer = setTimeout(() => (auto = false), smooth ? 700 : 200);
      };
      if (smooth && !reduce) {
        let last = scrollY;
        let still = 0;
        const t0 = performance.now();
        const poll = () => {
          if (!auto) return;
          still = Math.abs(scrollY - last) < 1 ? still + 1 : 0;
          last = scrollY;
          if (still >= 6 || performance.now() - t0 > 5000) finish();
          else requestAnimationFrame(poll);
        };
        requestAnimationFrame(poll);
      } else timer = setTimeout(finish, 600);
      return true;
    };
    const dropHash = () => {
      if (auto || !location.hash) return;
      const el = target(location.hash.slice(1));
      const hb = headerBottom();
      const r = el?.getBoundingClientRect();
      if (!r || r.bottom < hb || r.top > hb + GAP * 3) history.replaceState(history.state, "", location.pathname + location.search);
    };
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.("a[href]") as HTMLAnchorElement | null;
      const isLogo = !!a && !a.hash && !!a.closest("header") && !!a.querySelector(".hdr-logo") && a.origin === location.origin;
      // Any hash-less internal link to another page (logo, quiz "inspect treatment", cards...) arrives at the very top.
      if (a && !a.hash && a.origin === location.origin && a.target !== "_blank" && !a.hasAttribute("download") && norm(a.pathname) !== norm(location.pathname)) logoNav = true;
      if (isLogo && norm(a!.pathname) === norm(location.pathname)) {
        // Logo on the page it points to: scroll to top and drop any hash instead of doing nothing.
        e.preventDefault();
        cancel();
        if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
        scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
        return;
      }
      // Hash link to the home page from another page: arrive at the top, then glide to the section (no instant jump).
      // We navigate without the hash (so Next does not jump to the section), then glide there once the page is up.
      if (a && a.hash && !a.hasAttribute("data-book") && a.target !== "_blank" && a.origin === location.origin && norm(a.pathname) !== norm(location.pathname)) {
        e.preventDefault();
        smoothNav = a.hash;
        try { sessionStorage.setItem("hs-pending", `${Date.now()}|${a.hash}`); } catch {} // survives a full page load (static hosting falls back to one)
        router.push(a.pathname + a.search);
        return;
      }
      if (!a || a.hasAttribute("data-book") || a.target === "_blank" || !a.hash || a.origin !== location.origin || norm(a.pathname) !== norm(location.pathname)) return;
      id = a.hash.slice(1);
      if (!go(true)) return;
      e.preventDefault();
      if (location.hash !== a.hash) history.pushState(history.state, "", a.hash);
    };
    const input = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    document.addEventListener("click", onClick, true);
    input.forEach((t) => addEventListener(t, cancel, { passive: true, capture: true }));
    addEventListener("scroll", dropHash, { passive: true });
    let stored = "";
    try {
      const [ts, h] = (sessionStorage.getItem("hs-pending") ?? "").split("|");
      sessionStorage.removeItem("hs-pending");
      if (h && Date.now() - Number(ts) < 8000) stored = h;
    } catch {}
    const pending = smoothNav || stored;
    smoothNav = "";
    if (pending && target(pending.slice(1))) {
      const h = pending;
      id = h.slice(1);
      history.replaceState(history.state, "", location.pathname + location.search + h);
      timer = setTimeout(() => go(true), 250);
    } else if (location.hash) {
      id = location.hash.slice(1);
      timer = setTimeout(() => go(false), 300);
    }
    return () => {
      document.removeEventListener("click", onClick, true);
      input.forEach((t) => removeEventListener(t, cancel, { capture: true }));
      removeEventListener("scroll", dropHash);
      clearTimeout(timer);
    };
  }, [pathname]);
  return null;
}
