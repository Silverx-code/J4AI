"use client";

import { useEffect } from "react";

const TARGET_SELECTOR = "main > section, main > div, main .card";

export default function ScrollMotion({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const targets = new WeakSet<Element>();
    const pages = new WeakSet<Element>();
    const children = new WeakSet<Element>();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let revealObserver: IntersectionObserver | null = null;
    let frame = 0;
    let scrollStopTimer: number | undefined;
    if (!reduceMotion && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.scrollVisible = "true";
            observer.unobserve(entry.target);
          }
        }
      }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
      revealObserver = observer;
    }

    const initPage = (main: Element) => {
      if (pages.has(main)) return;
      pages.add(main);
      main.classList.add("motion-page-enter");
    };

    const initTarget = (element: Element) => {
      if (targets.has(element)) return;
      targets.add(element);
      const item = element as HTMLElement;
      item.classList.add("scroll-motion-item");

      const siblings = Array.from(item.parentElement?.children ?? []).filter((child) => child.matches(TARGET_SELECTOR));
      const position = Math.max(0, siblings.indexOf(element));
      item.style.setProperty("--scroll-delay", `${Math.min(position * 65, 260)}ms`);
      item.classList.add(`scroll-motion-variant-${position % 6}`);

      Array.from(item.children).forEach((child, childIndex) => {
        if (children.has(child)) return;
        children.add(child);
        const childItem = child as HTMLElement;
        childItem.classList.add("scroll-motion-child");
        childItem.style.setProperty("--child-delay", `${Math.min(childIndex * 75, 360)}ms`);
      });

      const rect = item.getBoundingClientRect();
      if (!revealObserver || (rect.top < window.innerHeight * 0.9 && rect.bottom > 0)) {
        item.dataset.scrollVisible = "true";
      } else {
        revealObserver.observe(element);
      }
    };

    const updateCinematicHeroes = () => {
      frame = 0;
      if (reduceMotion) return;
      document.querySelectorAll<HTMLElement>(".cinematic-hero").forEach((hero) => {
        const rect = hero.getBoundingClientRect();
        const range = Math.max(window.innerHeight + rect.height, 1);
        const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / range));
        hero.style.setProperty("--hero-progress", progress.toFixed(3));
        hero.style.setProperty("--hero-image-shift", `${Math.round(progress * -34)}px`);
        hero.style.setProperty("--hero-image-scale", (1.08 - progress * 0.04).toFixed(3));
        hero.style.setProperty("--hero-content-shift", `${Math.round(progress * -12)}px`);
      });
    };

    const requestCinematicUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateCinematicHeroes);
      if (!reduceMotion) {
        document.documentElement.classList.add("is-scrolling");
        window.clearTimeout(scrollStopTimer);
        scrollStopTimer = window.setTimeout(() => document.documentElement.classList.remove("is-scrolling"), 160);
      }
    };

    const scan = (root: ParentNode) => {
      if (root instanceof Element && root.matches("main")) initPage(root);
      root.querySelectorAll("main").forEach(initPage);
      if (root instanceof Element && root.matches(TARGET_SELECTOR)) initTarget(root);
      root.querySelectorAll(TARGET_SELECTOR).forEach(initTarget);
    };

    scan(document);
    document.documentElement.classList.add("motion-enabled");
    requestCinematicUpdate();
    window.addEventListener("scroll", requestCinematicUpdate, { passive: true });
    window.addEventListener("resize", requestCinematicUpdate);

    const mutationObserver = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (node instanceof Element) scan(node);
        });
      }
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
      revealObserver?.disconnect();
      window.removeEventListener("scroll", requestCinematicUpdate);
      window.removeEventListener("resize", requestCinematicUpdate);
      if (frame) window.cancelAnimationFrame(frame);
      window.clearTimeout(scrollStopTimer);
      document.documentElement.classList.remove("is-scrolling");
      document.documentElement.classList.remove("motion-enabled");
    };
  }, []);

  return <>{children}</>;
}
