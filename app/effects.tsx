"use client";

import { useEffect } from "react";

const easeOut = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

// "−2.5 MB" -> counts 0 → 2.5 keeping the sign and unit
function countUp(el: HTMLElement) {
  const raw = el.dataset.count ?? "";
  const m = raw.match(/^(\D*?)(\d+(?:\.\d+)?)(.*)$/);
  if (!m) return;
  const [, pre, num, post] = m;
  const target = parseFloat(num);
  const decimals = num.includes(".") ? num.split(".")[1].length : 0;
  const start = performance.now();
  const dur = 1100;
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / dur);
    el.textContent = `${pre}${(target * easeOut(t)).toFixed(decimals)}${post}`;
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export default function Effects() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const name = document.querySelector<HTMLElement>("[data-name]");
    const now = document.querySelector<HTMLElement>(".rail-now");
    const sections = [...document.querySelectorAll<HTMLElement>("main section[id]")].filter(
      (s) => document.querySelector(`[data-rail="${s.id}"]`),
    );

    // Rail: active tab + running "now" marker. Runs with or without reduced motion.
    let active = "";
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const mid = window.innerHeight * 0.4;
        let current = sections[0];
        for (const s of sections) if (s.getBoundingClientRect().top <= mid) current = s;
        if (current && current.id !== active) {
          document.querySelector(`[data-rail="${active}"]`)?.removeAttribute("aria-current");
          document.querySelector(`[data-rail="${current.id}"]`)?.setAttribute("aria-current", "true");
          active = current.id;
        }
        if (current && now) {
          const r = current.getBoundingClientRect();
          const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
          const tab = document.querySelector<HTMLElement>(`[data-rail="${current.id}"]`)!.parentElement!;
          const rail = now.parentElement!.getBoundingClientRect();
          const t = tab.getBoundingClientRect();
          now.style.transform = `translateY(${t.top - rail.top + p * t.height}px)`;
        }
        if (name) {
          const bar = parseFloat(getComputedStyle(root).getPropertyValue("--bar")) || 56;
          // Once the hero name passes under the bar, the bar takes over the title.
          root.classList.toggle("docked", name.getBoundingClientRect().bottom < bar);
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    if (reduce) {
      return () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      };
    }

    // Releases "apply" like a diff when they enter: gutters fill, numbers run.
    root.classList.add("fx");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("applied");
          e.target.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp);
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    document.querySelectorAll("[data-release]").forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return null;
}
