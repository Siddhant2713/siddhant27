"use client";

import { useEffect } from "react";

// Entrances are scale-unblur: elements marked [data-reveal] burn off a blur as
// they scroll in. One observer covers the whole page, including content added
// after mount (filtered lists, route changes).
//
// Two things matter for this not to feel slow:
//
//  * Anything already inside the viewport is revealed **synchronously**, in the
//    same tick it is discovered. Waiting for the IntersectionObserver callback
//    costs an extra frame or two, which on a route change reads as the whole
//    page hanging blank before it paints.
//  * The mutation scan is batched into one rAF and only walks nodes that were
//    actually added. Re-querying the document on every mutation is expensive
//    here, because the shader canvases and hover states mutate constantly.
export function RevealObserver() {
  useEffect(() => {
    const revealNow = (el: Element) => el.setAttribute("data-revealed", "");

    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll("[data-reveal]").forEach(revealNow);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          revealNow(entry.target);
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    const vh = () => window.innerHeight || document.documentElement.clientHeight;

    const process = (el: Element) => {
      if (el.hasAttribute("data-revealed")) return;
      const r = el.getBoundingClientRect();
      // already on screen (or above it) — show it without an observer round-trip
      if (r.top < vh() * 0.92) {
        revealNow(el);
        return;
      }
      io.observe(el);
    };

    const scan = (root: ParentNode) => {
      if (root instanceof Element && root.matches("[data-reveal]")) process(root);
      root.querySelectorAll("[data-reveal]:not([data-revealed])").forEach(process);
    };

    scan(document);

    // Batch mutations into a single frame and only walk what was added.
    let queued: Node[] = [];
    let raf = 0;
    const flush = () => {
      raf = 0;
      const nodes = queued;
      queued = [];
      for (const node of nodes) {
        if (node.nodeType === 1) scan(node as Element);
      }
    };

    const mo = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node.nodeType === 1) queued.push(node);
        }
      }
      if (queued.length && !raf) raf = requestAnimationFrame(flush);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
